import express from 'express';
import path from 'path';
import fs from 'fs';
import os from 'os';
import { createServer as createViteServer } from 'vite';
import {
  getDatabase,
  getDatabaseStats,
  createSnapshotBackup,
  generateMySqlDump,
  queryAll,
  queryOne,
  runExecute
} from './server/db';
import {
  hashPassword,
  verifyPassword,
  isScryptHash,
  constantTimeEqualString,
  createSessionToken,
  requireAdminAuth,
  sanitizeUrl,
  type AuthenticatedRequest
} from './server/auth';
import {
  INITIAL_SITE_VISIBILITY,
  INITIAL_SITE_CONTENT,
  INITIAL_COMPANY_SETTINGS
} from './src/data/initialData';

const app = express();
const PORT = 3000;

// Hostinger Shared Business Plan Specification
const HOSTINGER_SPECS = {
  plan: 'Hostinger Shared Business Plan',
  storage: '200 GB NVMe SSD Storage',
  databases: 'Unlimited MySQL / MariaDB Databases (phpMyAdmin Ready)',
  backups: 'Automated Daily & On-Demand Backups',
  cdn: 'Free Hostinger CDN, LiteSpeed Cache & Unlimited SSL',
  nodeVersion: process.version,
  platform: process.platform
};

// Middlewares (same-origin by default; no wildcard CORS on authenticated endpoints)
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ extended: true, limit: '50mb' }));

// Security headers
app.use((req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  next();
});

// Request logging for API routes
app.use('/api', (req, res, next) => {
  const start = Date.now();
  res.on('finish', () => {
    const duration = Date.now() - start;
    if (process.env.NODE_ENV !== 'production') {
      console.log(`[API] ${req.method} ${req.originalUrl} - ${res.statusCode} (${duration}ms)`);
    }
  });
  next();
});

// Helper: strip password field before sending user/admin rows to client
function stripPassword<T extends Record<string, any>>(row: T): Omit<T, 'password'> {
  const { password: _removed, ...safe } = row;
  return safe;
}

// Helper: check whether first-run setup is needed
function getAdminAuthMode() {
  const envPass = (process.env.ADMIN_PASSWORD || '').trim();
  const envUser = (process.env.ADMIN_USERNAME || 'superadmin').trim();
  if (envPass.length > 0) {
    return {
      usesEnvCredentials: true,
      requiresSetup: false,
      defaultUsernameHint: envUser
    };
  }
  const claimedRow = queryOne<{ value: string }>(
    `SELECT value FROM admin_auth_meta WHERE key = 'primary_claimed'`
  );
  const hashedAdmin = queryOne<{ id: string }>(
    `SELECT id FROM admin_accounts WHERE password LIKE 'scrypt$%' LIMIT 1`
  );
  const isClaimed = claimedRow?.value === 'true' || Boolean(hashedAdmin);
  return {
    usesEnvCredentials: false,
    requiresSetup: !isClaimed,
    defaultUsernameHint: 'superadmin'
  };
}

// ==========================================
// 1. ADMIN AUTHENTICATION APIS
// ==========================================

app.get('/api/admin/auth/status', (_req, res) => {
  try {
    const mode = getAdminAuthMode();
    res.json({ success: true, ...mode });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Atomic one-time first-run admin setup when ADMIN_PASSWORD env is unset
app.post('/api/admin/auth/setup', (req, res) => {
  try {
    const mode = getAdminAuthMode();
    if (!mode.requiresSetup) {
      return res.status(403).json({
        success: false,
        error: 'Admin credentials are already configured. Please sign in.'
      });
    }

    const userId = String(req.body?.userId || 'superadmin').trim();
    const name = String(req.body?.name || 'Richmount Super Admin').trim();
    const email = String(req.body?.email || 'admin@richmountexim.com').trim();
    const password = String(req.body?.password || '');

    if (!userId || userId.length < 3) {
      return res.status(400).json({ success: false, error: 'Username must be at least 3 characters.' });
    }
    if (!password || password.length < 6) {
      return res.status(400).json({ success: false, error: 'Password must be at least 6 characters.' });
    }

    const passwordHash = hashPassword(password);
    const now = new Date().toISOString();

    const existingPrimary = queryOne<any>(`SELECT * FROM admin_accounts WHERE id = 'adm-1'`);
    const adminId = existingPrimary ? existingPrimary.id : `adm-${Date.now()}`;

    runExecute(
      `INSERT OR REPLACE INTO admin_accounts (id, userId, name, email, password, role, title, avatar, lastLogin, active)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        adminId,
        userId,
        name || 'Richmount Super Admin',
        email || 'admin@richmountexim.com',
        passwordHash,
        'super_admin',
        existingPrimary?.title || 'Managing Director & Global Head',
        existingPrimary?.avatar || '/images/avatars/avatar-1.svg',
        now.replace('T', ' ').substring(0, 16),
        1
      ]
    );

    // Lock first-run claim permanently
    runExecute(
      `INSERT OR REPLACE INTO admin_auth_meta (key, value, updatedAt) VALUES ('primary_claimed', 'true', ?)`,
      [now]
    );

    const adminProfile = {
      id: adminId,
      userId,
      name: name || 'Richmount Super Admin',
      email: email || 'admin@richmountexim.com',
      role: 'super_admin' as const,
      title: existingPrimary?.title || 'Managing Director & Global Head',
      avatar: existingPrimary?.avatar || '/images/avatars/avatar-1.svg',
      lastLogin: now.replace('T', ' ').substring(0, 16),
      active: true
    };

    const token = createSessionToken({
      id: adminProfile.id,
      userId: adminProfile.userId,
      name: adminProfile.name,
      email: adminProfile.email,
      role: adminProfile.role,
      title: adminProfile.title,
      avatar: adminProfile.avatar
    });

    res.json({ success: true, token, admin: adminProfile });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

app.post('/api/admin/auth/login', (req, res) => {
  try {
    const identifier = String(req.body?.userId || req.body?.email || '').trim();
    const password = String(req.body?.password || '');

    if (!identifier || !password) {
      return res.status(400).json({ success: false, error: 'Username/Email and password are required.' });
    }

    const envPass = (process.env.ADMIN_PASSWORD || '').trim();
    const envUser = (process.env.ADMIN_USERNAME || 'superadmin').trim();
    const nowDisplay = new Date().toISOString().replace('T', ' ').substring(0, 16);

    // 1. Check environment-configured credentials first when present
    if (envPass.length > 0) {
      const idMatchesEnv =
        identifier.toLowerCase() === envUser.toLowerCase() ||
        identifier.toLowerCase() === 'admin@richmountexim.com';
      if (idMatchesEnv && constantTimeEqualString(password, envPass)) {
        const primaryRow = queryOne<any>(`SELECT * FROM admin_accounts WHERE id = 'adm-1'`) || {
          id: 'adm-1',
          userId: envUser,
          name: 'Richmount Super Admin',
          email: 'admin@richmountexim.com',
          role: 'super_admin',
          title: 'Managing Director & Global Head',
          avatar: '/images/avatars/avatar-1.svg'
        };
        if (primaryRow.id) {
          runExecute(`UPDATE admin_accounts SET lastLogin = ? WHERE id = ?`, [nowDisplay, primaryRow.id]);
        }
        const adminProfile = {
          id: primaryRow.id,
          userId: primaryRow.userId || envUser,
          name: primaryRow.name,
          email: primaryRow.email,
          role: (primaryRow.role || 'super_admin') as 'super_admin' | 'export_manager' | 'blog_contributor',
          title: primaryRow.title || 'Administrator',
          avatar: primaryRow.avatar || '/images/avatars/avatar-1.svg',
          lastLogin: nowDisplay,
          active: true
        };
        const token = createSessionToken({
          id: adminProfile.id,
          userId: adminProfile.userId,
          name: adminProfile.name,
          email: adminProfile.email,
          role: adminProfile.role,
          title: adminProfile.title,
          avatar: adminProfile.avatar
        });
        return res.json({ success: true, token, admin: adminProfile });
      }
    }

    // 2. Check SQL admin_accounts using scrypt hashes
    const row = queryOne<any>(
      `SELECT * FROM admin_accounts WHERE LOWER(userId) = LOWER(?) OR LOWER(email) = LOWER(?) LIMIT 1`,
      [identifier, identifier]
    );

    if (!row || !row.active) {
      return res.status(401).json({ success: false, error: 'Invalid admin credentials.' });
    }

    if (!isScryptHash(row.password) || !verifyPassword(password, row.password)) {
      return res.status(401).json({ success: false, error: 'Invalid admin credentials.' });
    }

    runExecute(`UPDATE admin_accounts SET lastLogin = ? WHERE id = ?`, [nowDisplay, row.id]);

    const adminProfile = {
      id: row.id,
      userId: row.userId,
      name: row.name,
      email: row.email,
      role: row.role as 'super_admin' | 'export_manager' | 'blog_contributor',
      title: row.title,
      avatar: row.avatar || '/images/avatars/avatar-1.svg',
      lastLogin: nowDisplay,
      active: Boolean(row.active)
    };

    const token = createSessionToken({
      id: adminProfile.id,
      userId: adminProfile.userId,
      name: adminProfile.name,
      email: adminProfile.email,
      role: adminProfile.role,
      title: adminProfile.title,
      avatar: adminProfile.avatar
    });

    res.json({ success: true, token, admin: adminProfile });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

app.get('/api/admin/auth/me', requireAdminAuth, (req: AuthenticatedRequest, res) => {
  res.json({ success: true, admin: req.adminUser });
});

app.post('/api/admin/auth/change-password', requireAdminAuth, (req: AuthenticatedRequest, res) => {
  try {
    const oldPassword = String(req.body?.oldPassword || '');
    const newPassword = String(req.body?.newPassword || '');
    if (!newPassword || newPassword.length < 6) {
      return res.status(400).json({ success: false, error: 'New password must be at least 6 characters.' });
    }
    const adminId = req.adminUser?.id;
    const row = queryOne<any>(`SELECT * FROM admin_accounts WHERE id = ?`, [adminId]);
    if (!row) {
      return res.status(404).json({ success: false, error: 'Admin account not found.' });
    }

    const envPass = (process.env.ADMIN_PASSWORD || '').trim();
    const matchesEnv = envPass.length > 0 && constantTimeEqualString(oldPassword, envPass);
    const matchesHash = isScryptHash(row.password) && verifyPassword(oldPassword, row.password);

    if (!matchesEnv && !matchesHash) {
      return res.status(401).json({ success: false, error: 'Current password is incorrect.' });
    }

    const nextHash = hashPassword(newPassword);
    runExecute(`UPDATE admin_accounts SET password = ? WHERE id = ?`, [nextHash, row.id]);
    res.json({ success: true, message: 'Admin password updated securely.' });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

app.post('/api/admin/auth/logout', (_req, res) => {
  res.json({ success: true });
});

// ==========================================
// 2. INFRASTRUCTURE & HOSTINGER SQL APIS
// ==========================================

app.get('/api/health', (_req, res) => {
  const totalMem = os.totalmem();
  const freeMem = os.freemem();
  const usedMem = totalMem - freeMem;
  const memoryUsage = process.memoryUsage();

  res.json({
    status: 'online',
    timestamp: new Date().toISOString(),
    uptimeSeconds: Math.floor(process.uptime()),
    hostinger: HOSTINGER_SPECS,
    system: {
      totalRamMb: Math.round(totalMem / (1024 * 1024)),
      usedRamMb: Math.round(usedMem / (1024 * 1024)),
      freeRamMb: Math.round(freeMem / (1024 * 1024)),
      processRssMb: Math.round(memoryUsage.rss / (1024 * 1024)),
      heapUsedMb: Math.round(memoryUsage.heapUsed / (1024 * 1024)),
      cpuCores: os.cpus().length,
      loadAverage: os.loadavg()
    }
  });
});

app.get('/api/database/stats', requireAdminAuth, (_req, res) => {
  try {
    const stats = getDatabaseStats();
    res.json({ success: true, stats });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

app.post('/api/database/backup/create', requireAdminAuth, (req, res) => {
  try {
    const note = String(req.body?.notes || 'Manual backup from Hostinger Admin Console').slice(0, 240);
    const snapshot = createSnapshotBackup(note);
    res.json({ success: true, message: 'Snapshot backup created successfully', snapshot });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

app.get('/api/database/download', requireAdminAuth, (_req, res) => {
  try {
    const dbPath = path.join(process.cwd(), 'data', 'richmount.sqlite');
    if (!fs.existsSync(dbPath)) {
      return res.status(404).json({ error: 'Database file not found on disk' });
    }
    res.download(dbPath, 'richmount-hostinger-backup.sqlite');
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/api/database/export-mysql', requireAdminAuth, (_req, res) => {
  try {
    const dump = generateMySqlDump();
    const dateStamp = new Date().toISOString().split('T')[0];
    res.setHeader('Content-Type', 'application/sql; charset=utf-8');
    res.setHeader(
      'Content-Disposition',
      `attachment; filename="richmount-hostinger-mysql-${dateStamp}.sql"`
    );
    res.send(dump);
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Read-only SELECT SQL inspector (strictly admin authenticated)
app.post('/api/database/query', requireAdminAuth, (req, res) => {
  try {
    const { sql } = req.body;
    if (!sql || typeof sql !== 'string') {
      return res.status(400).json({ success: false, error: 'SQL query string required' });
    }
    const trimmed = sql.trim().replace(/;+\s*$/, '');
    if (!/^SELECT\b/i.test(trimmed)) {
      return res.status(403).json({
        success: false,
        error: 'Only read-only SELECT queries are permitted in the SQL Console.'
      });
    }
    if (trimmed.includes(';')) {
      return res.status(400).json({
        success: false,
        error: 'Multiple chained SQL statements are not allowed.'
      });
    }
    if (/\b(admin_auth_meta)\b/i.test(trimmed)) {
      return res.status(403).json({ success: false, error: 'Access to internal auth metadata is restricted.' });
    }
    const rows = queryAll(trimmed).map(r => stripPassword(r));
    res.json({ success: true, rows, rowCount: rows.length });
  } catch (error: any) {
    res.status(400).json({ success: false, error: error.message });
  }
});

// ==========================================
// 3. BULK DATA API FOR LIVE SQL HYDRATION
// ==========================================

app.get('/api/data/all', (_req, res) => {
  try {
    const rawCategories = queryAll(`SELECT * FROM categories ORDER BY featured DESC, name ASC`);
    const categories = rawCategories.map(c => ({
      ...c,
      featured: Boolean(c.featured),
      visible: c.visible === undefined || c.visible === null ? true : Boolean(c.visible),
      highlights: c.highlights ? JSON.parse(c.highlights) : []
    }));

    const rawProducts = queryAll(`SELECT * FROM products ORDER BY featured DESC, name ASC`);
    const products = rawProducts.map(p => ({
      ...p,
      inStock: Boolean(p.inStock),
      featured: Boolean(p.featured),
      aromaNotes: p.aromaNotes ? JSON.parse(p.aromaNotes) : [],
      grindOptions: p.grindOptions ? JSON.parse(p.grindOptions) : [],
      certifications: p.certifications ? JSON.parse(p.certifications) : [],
      culinaryUses: p.culinaryUses ? JSON.parse(p.culinaryUses) : []
    }));

    const rawBanners = queryAll(`SELECT * FROM hero_banners ORDER BY id ASC`);
    const banners = rawBanners.map(b => ({
      ...b,
      active: Boolean(b.active)
    }));

    const certificates = queryAll(`SELECT * FROM certificates ORDER BY id ASC`);

    const rawPosts = queryAll(`SELECT * FROM blog_posts ORDER BY date DESC`);
    const blogPosts = rawPosts.map(p => ({
      ...p,
      youtubeUrl: p.youtubeUrl || '',
      author: p.author ? JSON.parse(p.author) : { name: 'Editorial', role: 'Staff' },
      tags: p.tags ? JSON.parse(p.tags) : [],
      comments: p.comments ? JSON.parse(p.comments) : [],
      ingredients: p.ingredients ? JSON.parse(p.ingredients) : [],
      instructions: p.instructions ? JSON.parse(p.instructions) : [],
      isRecipe: Boolean(p.isRecipe)
    }));

    const rawQuotations = queryAll(`SELECT * FROM quotations ORDER BY createdAt DESC`);
    const quotations = rawQuotations.map(q => ({
      ...q,
      items: q.items ? JSON.parse(q.items) : []
    }));

    const rawUsers = queryAll(`SELECT * FROM users ORDER BY name ASC`);
    const users = rawUsers.map(u => {
      const safe = stripPassword(u);
      return {
        ...safe,
        savedLots: u.savedLots ? JSON.parse(u.savedLots) : [],
        viewedLots: u.viewedLots ? JSON.parse(u.viewedLots) : []
      };
    });

    const rawAdmins = queryAll(`SELECT * FROM admin_accounts`);
    const adminAccounts = rawAdmins.map(a => ({
      ...stripPassword(a),
      active: Boolean(a.active)
    }));

    const rawFaqs = queryAll(`SELECT * FROM faqs ORDER BY id ASC`);
    const faqs = rawFaqs.map(f => ({
      ...f,
      featured: f.featured === undefined || f.featured === null ? true : Boolean(f.featured)
    }));

    const rawCareers = queryAll(`SELECT * FROM career_openings`);
    const careers = rawCareers.map(c => ({
      ...c,
      requirements: c.requirements ? JSON.parse(c.requirements) : [],
      responsibilities: c.responsibilities ? JSON.parse(c.responsibilities) : [],
      perks: c.perks ? JSON.parse(c.perks) : []
    }));

    const jobApplications = queryAll(`SELECT * FROM job_applications ORDER BY appliedDate DESC`);

    const rawSessions = queryAll(`SELECT * FROM chat_sessions ORDER BY updatedAt DESC`);
    const chatSessions = rawSessions.map(s => ({
      ...s,
      tags: s.tags ? JSON.parse(s.tags) : []
    }));

    const rawMessages = queryAll(`SELECT * FROM chat_messages ORDER BY timestamp ASC`);
    const chatMessages = rawMessages.map(m => ({
      ...m,
      read: Boolean(m.read),
      attachments: m.attachments ? JSON.parse(m.attachments) : []
    }));

    const settingRow = queryOne(`SELECT dataJson FROM company_settings WHERE id = 'main'`);
    const companySettings = settingRow
      ? { ...INITIAL_COMPANY_SETTINGS, ...JSON.parse(settingRow.dataJson) }
      : INITIAL_COMPANY_SETTINGS;

    const pushNotifications = queryAll(`SELECT * FROM push_notifications ORDER BY sentAt DESC`);

    const rawSocials = queryAll(`SELECT * FROM social_links ORDER BY sortOrder ASC, id ASC`);
    const socialLinks = rawSocials.map(s => ({
      ...s,
      enabled: Boolean(s.enabled),
      sortOrder: Number(s.sortOrder || 0)
    }));

    const visRow = queryOne(`SELECT dataJson FROM site_visibility WHERE id = 'main'`);
    const siteVisibility = visRow
      ? { ...INITIAL_SITE_VISIBILITY, ...JSON.parse(visRow.dataJson) }
      : INITIAL_SITE_VISIBILITY;

    const contentRow = queryOne(`SELECT dataJson FROM site_content WHERE id = 'main'`);
    const siteContent = contentRow
      ? { ...INITIAL_SITE_CONTENT, ...JSON.parse(contentRow.dataJson) }
      : INITIAL_SITE_CONTENT;

    res.json({
      success: true,
      source: 'Hostinger Shared Business SQL Database',
      timestamp: new Date().toISOString(),
      data: {
        categories,
        products,
        banners,
        certificates,
        blogPosts,
        quotations,
        users,
        adminAccounts,
        faqs,
        careers,
        jobApplications,
        chatSessions,
        chatMessages,
        companySettings,
        pushNotifications,
        socialLinks,
        siteVisibility,
        siteContent
      }
    });
  } catch (error: any) {
    console.error('[API] /api/data/all error:', error);
    res.status(500).json({ success: false, error: error.message });
  }
});

// ==========================================
// 4. PRODUCTS CRUD
// ==========================================

app.get('/api/products', (_req, res) => {
  const rows = queryAll(`SELECT * FROM products ORDER BY featured DESC, name ASC`);
  const products = rows.map(p => ({
    ...p,
    inStock: Boolean(p.inStock),
    featured: Boolean(p.featured),
    aromaNotes: p.aromaNotes ? JSON.parse(p.aromaNotes) : [],
    grindOptions: p.grindOptions ? JSON.parse(p.grindOptions) : [],
    certifications: p.certifications ? JSON.parse(p.certifications) : [],
    culinaryUses: p.culinaryUses ? JSON.parse(p.culinaryUses) : []
  }));
  res.json({ success: true, products });
});

app.post('/api/products', requireAdminAuth, (req, res) => {
  try {
    const p = req.body;
    const id = p.id || `spc-${Date.now()}`;
    runExecute(
      `INSERT OR REPLACE INTO products VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        id,
        p.name || 'Untitled Spice',
        p.botanicalName || '',
        p.categoryId || '',
        p.categoryName || '',
        p.shortDesc || '',
        p.fullDesc || '',
        p.origin || 'India',
        p.grade || 'Export Quality',
        p.harvestSeason || '',
        JSON.stringify(p.aromaNotes || []),
        p.heatLevel || 0,
        JSON.stringify(p.grindOptions || []),
        JSON.stringify(p.certifications || []),
        p.pricePerKgEstimate || 0,
        p.minOrderQtyKg || 50,
        p.inStock ? 1 : 0,
        p.featured ? 1 : 0,
        p.imageUrl || '',
        p.essentialOilContent || '',
        p.moistureMax || '',
        JSON.stringify(p.culinaryUses || []),
        p.pairingNotes || '',
        p.shelfLife || '24 Months',
        new Date().toISOString(),
        new Date().toISOString()
      ]
    );
    res.json({ success: true, id, message: 'Product saved in SQL database' });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

app.put('/api/products/:id', requireAdminAuth, (req, res) => {
  try {
    const p = req.body;
    const id = req.params.id;
    runExecute(
      `UPDATE products SET
        name = ?, botanicalName = ?, categoryId = ?, categoryName = ?, shortDesc = ?, fullDesc = ?,
        origin = ?, grade = ?, harvestSeason = ?, aromaNotes = ?, heatLevel = ?, grindOptions = ?,
        certifications = ?, pricePerKgEstimate = ?, minOrderQtyKg = ?, inStock = ?, featured = ?,
        imageUrl = ?, essentialOilContent = ?, moistureMax = ?, culinaryUses = ?, pairingNotes = ?,
        shelfLife = ?, updatedAt = ?
      WHERE id = ?`,
      [
        p.name,
        p.botanicalName,
        p.categoryId,
        p.categoryName,
        p.shortDesc,
        p.fullDesc,
        p.origin,
        p.grade,
        p.harvestSeason,
        JSON.stringify(p.aromaNotes || []),
        p.heatLevel || 0,
        JSON.stringify(p.grindOptions || []),
        JSON.stringify(p.certifications || []),
        p.pricePerKgEstimate || 0,
        p.minOrderQtyKg || 50,
        p.inStock ? 1 : 0,
        p.featured ? 1 : 0,
        p.imageUrl || '',
        p.essentialOilContent || '',
        p.moistureMax || '',
        JSON.stringify(p.culinaryUses || []),
        p.pairingNotes || '',
        p.shelfLife || '',
        new Date().toISOString(),
        id
      ]
    );
    res.json({ success: true, message: 'Product updated in SQL database' });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

app.delete('/api/products/:id', requireAdminAuth, (req, res) => {
  try {
    runExecute(`DELETE FROM products WHERE id = ?`, [req.params.id]);
    res.json({ success: true, message: 'Product removed from database' });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// ==========================================
// 5. CATEGORIES CRUD
// ==========================================

app.get('/api/categories', (_req, res) => {
  const rows = queryAll(`SELECT * FROM categories ORDER BY featured DESC, name ASC`);
  const categories = rows.map(c => ({
    ...c,
    featured: Boolean(c.featured),
    visible: c.visible === undefined || c.visible === null ? true : Boolean(c.visible),
    highlights: c.highlights ? JSON.parse(c.highlights) : []
  }));
  res.json({ success: true, categories });
});

app.post('/api/categories', requireAdminAuth, (req, res) => {
  try {
    const c = req.body;
    const id = c.id || `cat-${Date.now()}`;
    runExecute(
      `INSERT OR REPLACE INTO categories (id, name, slug, description, imageUrl, productCount, heroTag, featured, number, subtitle, highlights, createdAt, visible)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        id,
        c.name,
        c.slug || String(c.name || '').toLowerCase().replace(/[^a-z0-9]/g, '-'),
        c.description || '',
        c.imageUrl || '',
        c.productCount || 0,
        c.heroTag || '',
        c.featured ? 1 : 0,
        c.number || '',
        c.subtitle || '',
        JSON.stringify(c.highlights || []),
        new Date().toISOString(),
        c.visible === false ? 0 : 1
      ]
    );
    res.json({ success: true, id });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

app.put('/api/categories/:id', requireAdminAuth, (req, res) => {
  try {
    const c = req.body;
    runExecute(
      `UPDATE categories SET
        name = ?, slug = ?, description = ?, imageUrl = ?, productCount = ?, heroTag = ?,
        featured = ?, number = ?, subtitle = ?, highlights = ?, visible = ?
      WHERE id = ?`,
      [
        c.name,
        c.slug,
        c.description,
        c.imageUrl,
        c.productCount || 0,
        c.heroTag,
        c.featured ? 1 : 0,
        c.number || '',
        c.subtitle || '',
        JSON.stringify(c.highlights || []),
        c.visible === false ? 0 : 1,
        req.params.id
      ]
    );
    res.json({ success: true });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

app.delete('/api/categories/:id', requireAdminAuth, (req, res) => {
  try {
    runExecute(`DELETE FROM categories WHERE id = ?`, [req.params.id]);
    res.json({ success: true });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// ==========================================
// 6. BLOG ARTICLES & RECIPES CRUD + MODERATION
// ==========================================

const YOUTUBE_HOSTS = new Set([
  'youtube.com',
  'www.youtube.com',
  'm.youtube.com',
  'youtu.be',
  'www.youtu.be',
  'youtube-nocookie.com',
  'www.youtube-nocookie.com'
]);

function sanitizeYouTubeUrl(input?: string | null): string {
  if (!input || typeof input !== 'string') return '';
  const trimmed = input.trim();
  if (!trimmed) return '';
  if (/^[A-Za-z0-9_-]{11}$/.test(trimmed)) {
    return `https://www.youtube.com/watch?v=${trimmed}`;
  }
  try {
    const withProto = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
    const parsed = new URL(withProto);
    if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') return '';
    const host = parsed.hostname.toLowerCase();
    if (!YOUTUBE_HOSTS.has(host)) return '';
    const segs = parsed.pathname.split('/').filter(Boolean);
    let vid: string | null = null;
    if (host === 'youtu.be' || host === 'www.youtu.be') {
      vid = segs[0] || null;
    } else if (parsed.pathname === '/watch') {
      vid = parsed.searchParams.get('v');
    } else if (segs.length >= 2 && ['embed', 'shorts', 'live', 'v'].includes(segs[0])) {
      vid = segs[1];
    }
    return vid && /^[A-Za-z0-9_-]{11}$/.test(vid) ? `https://www.youtube.com/watch?v=${vid}` : '';
  } catch {
    return '';
  }
}

app.get('/api/blogs', (_req, res) => {
  const rows = queryAll(`SELECT * FROM blog_posts ORDER BY date DESC`);
  const blogPosts = rows.map(p => ({
    ...p,
    youtubeUrl: p.youtubeUrl || '',
    author: p.author ? JSON.parse(p.author) : { name: 'Richmount', role: 'Staff' },
    tags: p.tags ? JSON.parse(p.tags) : [],
    comments: p.comments ? JSON.parse(p.comments) : [],
    ingredients: p.ingredients ? JSON.parse(p.ingredients) : [],
    instructions: p.instructions ? JSON.parse(p.instructions) : [],
    isRecipe: Boolean(p.isRecipe)
  }));
  res.json({ success: true, blogPosts });
});

// Community contributors can submit pending blogs; admins with Bearer token can publish directly
app.post('/api/blogs', (req, res) => {
  try {
    const post = req.body;
    const id = post.id || `post-${Date.now()}`;
    const hasAdminAuth = Boolean(req.headers.authorization?.startsWith('Bearer '));
    const status = hasAdminAuth ? post.status || 'published' : 'pending';
    const cleanYoutubeUrl = sanitizeYouTubeUrl(post.youtubeUrl);
    runExecute(
      `INSERT OR REPLACE INTO blog_posts (
        id, title, slug, excerpt, content, coverImage, author, date, readTime, category,
        tags, comments, likes, views, isRecipe, prepTime, cookTime, servings, difficulty,
        ingredients, instructions, spiceNotes, status, rejectionReason, submittedByUserId,
        submittedAt, approvedAt, approvedBy, youtubeUrl
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        id,
        post.title,
        post.slug || String(post.title || '').toLowerCase().replace(/[^a-z0-9]/g, '-'),
        post.excerpt || '',
        post.content || '',
        post.coverImage || '',
        JSON.stringify(post.author || { name: 'Anonymous' }),
        post.date || new Date().toISOString().split('T')[0],
        post.readTime || '4 min read',
        post.category || 'Spice Knowledge',
        JSON.stringify(post.tags || []),
        JSON.stringify(post.comments || []),
        post.likes || 0,
        post.views || 0,
        post.isRecipe ? 1 : 0,
        post.prepTime || '',
        post.cookTime || '',
        post.servings || '',
        post.difficulty || '',
        JSON.stringify(post.ingredients || []),
        JSON.stringify(post.instructions || []),
        post.spiceNotes || '',
        status,
        post.rejectionReason || '',
        post.submittedByUserId || '',
        post.submittedAt || new Date().toISOString(),
        post.approvedAt || '',
        post.approvedBy || '',
        cleanYoutubeUrl
      ]
    );
    res.json({ success: true, id, status, youtubeUrl: cleanYoutubeUrl });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

app.put('/api/blogs/:id', requireAdminAuth, (req, res) => {
  try {
    const post = req.body;
    const cleanYoutubeUrl = sanitizeYouTubeUrl(post.youtubeUrl);
    runExecute(
      `UPDATE blog_posts SET
        title = ?, slug = ?, excerpt = ?, content = ?, coverImage = ?, author = ?,
        date = ?, readTime = ?, category = ?, tags = ?, comments = ?, likes = ?,
        views = ?, isRecipe = ?, prepTime = ?, cookTime = ?, servings = ?,
        difficulty = ?, ingredients = ?, instructions = ?, spiceNotes = ?,
        status = ?, rejectionReason = ?, approvedAt = ?, approvedBy = ?, youtubeUrl = ?
      WHERE id = ?`,
      [
        post.title,
        post.slug,
        post.excerpt,
        post.content,
        post.coverImage,
        JSON.stringify(post.author),
        post.date,
        post.readTime,
        post.category,
        JSON.stringify(post.tags || []),
        JSON.stringify(post.comments || []),
        post.likes || 0,
        post.views || 0,
        post.isRecipe ? 1 : 0,
        post.prepTime || '',
        post.cookTime || '',
        post.servings || '',
        post.difficulty || '',
        JSON.stringify(post.ingredients || []),
        JSON.stringify(post.instructions || []),
        post.spiceNotes || '',
        post.status,
        post.rejectionReason || '',
        post.approvedAt || '',
        post.approvedBy || '',
        cleanYoutubeUrl,
        req.params.id
      ]
    );
    res.json({ success: true, youtubeUrl: cleanYoutubeUrl });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

app.post('/api/blogs/:id/approve', requireAdminAuth, (req: AuthenticatedRequest, res) => {
  try {
    const approvedBy = req.body?.approvedBy || req.adminUser?.name || 'Admin';
    runExecute(
      `UPDATE blog_posts SET status = 'published', approvedAt = ?, approvedBy = ?, rejectionReason = '' WHERE id = ?`,
      [new Date().toISOString(), approvedBy, req.params.id]
    );
    res.json({ success: true, message: 'Article approved and published' });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

app.post('/api/blogs/:id/reject', requireAdminAuth, (req, res) => {
  try {
    const reason = req.body?.reason || 'Does not meet editorial guidelines';
    runExecute(
      `UPDATE blog_posts SET status = 'rejected', rejectionReason = ? WHERE id = ?`,
      [reason, req.params.id]
    );
    res.json({ success: true, message: 'Article rejected with feedback' });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

app.delete('/api/blogs/:id', requireAdminAuth, (req, res) => {
  try {
    runExecute(`DELETE FROM blog_posts WHERE id = ?`, [req.params.id]);
    res.json({ success: true });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// ==========================================
// 7. USERS & ADMIN ACCOUNTS CRUD
// ==========================================

app.get('/api/users', requireAdminAuth, (_req, res) => {
  const rows = queryAll(`SELECT * FROM users ORDER BY name ASC`);
  const users = rows.map(u => ({
    ...stripPassword(u),
    savedLots: u.savedLots ? JSON.parse(u.savedLots) : [],
    viewedLots: u.viewedLots ? JSON.parse(u.viewedLots) : []
  }));
  res.json({ success: true, users });
});

app.post('/api/users', (req, res) => {
  try {
    const u = req.body;
    const id = u.id || `usr-${Date.now()}`;
    const hashed = u.password ? hashPassword(String(u.password)) : '';
    runExecute(
      `INSERT OR REPLACE INTO users VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        id,
        u.name,
        u.email,
        u.role || 'viewer',
        u.avatar || '/images/avatars/avatar-6.svg',
        u.title || '',
        hashed,
        u.status || 'active',
        u.company || '',
        u.country || '',
        u.phone || '',
        sanitizeUrl(u.website, ''),
        u.bio || '',
        u.joinedDate || new Date().toISOString().split('T')[0],
        u.postsCount || 0,
        JSON.stringify(u.savedLots || []),
        JSON.stringify(u.viewedLots || [])
      ]
    );
    res.json({ success: true, id });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

app.put('/api/users/:id', requireAdminAuth, (req, res) => {
  try {
    const existing = queryOne<any>(`SELECT * FROM users WHERE id = ?`, [req.params.id]);
    if (!existing) return res.status(404).json({ success: false, error: 'User not found' });
    const u = { ...existing, ...req.body };
    runExecute(
      `UPDATE users SET
        name = ?, email = ?, role = ?, avatar = ?, title = ?, status = ?,
        company = ?, country = ?, phone = ?, website = ?, bio = ?, postsCount = ?
      WHERE id = ?`,
      [
        u.name,
        u.email,
        u.role,
        u.avatar,
        u.title,
        u.status,
        u.company,
        u.country,
        u.phone,
        sanitizeUrl(u.website, ''),
        u.bio,
        u.postsCount || 0,
        req.params.id
      ]
    );
    res.json({ success: true });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

app.delete('/api/users/:id', requireAdminAuth, (req, res) => {
  try {
    runExecute(`DELETE FROM users WHERE id = ?`, [req.params.id]);
    res.json({ success: true });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Admin Accounts (Staff) CRUD — passwords strictly hashed server-side with scrypt
app.post('/api/admin-accounts', requireAdminAuth, (req, res) => {
  try {
    const a = req.body;
    const id = a.id || `adm-${Date.now()}`;
    if (!a.userId || !a.name || !a.email) {
      return res.status(400).json({ success: false, error: 'User ID, name, and email are required.' });
    }
    const passwordHash = a.password && String(a.password).length >= 6 ? hashPassword(String(a.password)) : '';
    runExecute(
      `INSERT OR REPLACE INTO admin_accounts VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        id,
        String(a.userId).trim(),
        String(a.name).trim(),
        String(a.email).trim(),
        passwordHash,
        a.role || 'export_manager',
        a.title || 'Team Member',
        a.avatar || '/images/avatars/avatar-2.svg',
        a.lastLogin || '',
        a.active !== false ? 1 : 0
      ]
    );
    res.json({ success: true, id });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

app.put('/api/admin-accounts/:id', requireAdminAuth, (req, res) => {
  try {
    const existing = queryOne<any>(`SELECT * FROM admin_accounts WHERE id = ?`, [req.params.id]);
    if (!existing) return res.status(404).json({ success: false, error: 'Admin account not found.' });
    const a = req.body;
    const nextPassword =
      a.password && String(a.password).trim().length >= 6
        ? hashPassword(String(a.password).trim())
        : existing.password;
    runExecute(
      `UPDATE admin_accounts SET
        userId = ?, name = ?, email = ?, password = ?, role = ?, title = ?, avatar = ?, active = ?
      WHERE id = ?`,
      [
        a.userId ?? existing.userId,
        a.name ?? existing.name,
        a.email ?? existing.email,
        nextPassword,
        a.role ?? existing.role,
        a.title ?? existing.title,
        a.avatar ?? existing.avatar,
        a.active !== undefined ? (a.active ? 1 : 0) : existing.active,
        req.params.id
      ]
    );
    res.json({ success: true });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

app.delete('/api/admin-accounts/:id', requireAdminAuth, (req, res) => {
  try {
    const countRow = queryOne<{ count: number }>(`SELECT COUNT(*) as count FROM admin_accounts`);
    if (countRow && countRow.count <= 1) {
      return res.status(400).json({ success: false, error: 'Cannot delete the last admin account.' });
    }
    runExecute(`DELETE FROM admin_accounts WHERE id = ?`, [req.params.id]);
    res.json({ success: true });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// ==========================================
// 8. QUOTATION REQUESTS CRUD
// ==========================================

app.get('/api/quotations', requireAdminAuth, (_req, res) => {
  const rows = queryAll(`SELECT * FROM quotations ORDER BY createdAt DESC`);
  const quotations = rows.map(q => ({
    ...q,
    items: q.items ? JSON.parse(q.items) : []
  }));
  res.json({ success: true, quotations });
});

// Public endpoint for visitors submitting a quotation or contact inquiry
app.post('/api/quotations', (req, res) => {
  try {
    const q = req.body;
    const id = q.id || `RFQ-${Date.now()}`;
    runExecute(
      `INSERT OR REPLACE INTO quotations VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        id,
        q.clientName || 'Website Inquiry',
        q.companyName || '',
        q.email || '',
        q.phone || '',
        q.country || '',
        q.businessType || 'Importer',
        JSON.stringify(q.items || []),
        q.customRequirements || '',
        q.targetDeliveryDate || '',
        q.status || 'Pending',
        q.createdAt || new Date().toISOString().split('T')[0],
        q.quotedTotal || 0,
        q.subtotal || 0,
        q.freightCharges || 0,
        q.insuranceCharges || 0,
        q.discountPercentage || 0,
        q.taxAmount || 0,
        q.adminNotes || '',
        q.quoteSentAt || '',
        q.validUntilDate || '',
        q.paymentTerms || '',
        q.shippingTerms || 'FOB',
        q.loadingPort || 'Cochin Port (COK)',
        q.destinationPort || ''
      ]
    );
    res.json({ success: true, id });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

app.put('/api/quotations/:id', requireAdminAuth, (req, res) => {
  try {
    const existing = queryOne<any>(`SELECT * FROM quotations WHERE id = ?`, [req.params.id]);
    if (!existing) return res.status(404).json({ success: false, error: 'Quotation not found' });
    const q = { ...existing, ...req.body };
    runExecute(
      `UPDATE quotations SET
        status = ?, items = ?, quotedTotal = ?, subtotal = ?, freightCharges = ?,
        insuranceCharges = ?, discountPercentage = ?, taxAmount = ?, adminNotes = ?,
        quoteSentAt = ?, validUntilDate = ?, paymentTerms = ?, shippingTerms = ?,
        loadingPort = ?, destinationPort = ?
      WHERE id = ?`,
      [
        q.status,
        typeof q.items === 'string' ? q.items : JSON.stringify(q.items || []),
        q.quotedTotal || 0,
        q.subtotal || 0,
        q.freightCharges || 0,
        q.insuranceCharges || 0,
        q.discountPercentage || 0,
        q.taxAmount || 0,
        q.adminNotes || '',
        q.quoteSentAt || '',
        q.validUntilDate || '',
        q.paymentTerms || '',
        q.shippingTerms || 'FOB',
        q.loadingPort || '',
        q.destinationPort || '',
        req.params.id
      ]
    );
    res.json({ success: true });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

app.delete('/api/quotations/:id', requireAdminAuth, (req, res) => {
  try {
    runExecute(`DELETE FROM quotations WHERE id = ?`, [req.params.id]);
    res.json({ success: true });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// ==========================================
// 9. HERO BANNERS, CERTIFICATES, FAQS, CAREERS
// ==========================================

app.post('/api/banners', requireAdminAuth, (req, res) => {
  try {
    const b = req.body;
    const id = b.id || `banner-${Date.now()}`;
    runExecute(
      `INSERT OR REPLACE INTO hero_banners VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        id,
        b.title || 'New Banner',
        b.subtitle || '',
        b.highlightBadge || '',
        b.ctaText || 'Explore',
        b.ctaAction || 'products',
        b.secondaryCtaText || '',
        b.secondaryCtaAction || '',
        b.imageUrl || '/images/banners/kerala-plantation.jpg',
        b.videoUrl || '',
        b.mediaType || 'image',
        b.originTag || '',
        b.aromaTag || '',
        b.tagline || '',
        b.active !== false ? 1 : 0,
        b.categoryLink || ''
      ]
    );
    res.json({ success: true, id });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

app.put('/api/banners/:id', requireAdminAuth, (req, res) => {
  try {
    const b = req.body;
    runExecute(
      `UPDATE hero_banners SET
        title = ?, subtitle = ?, highlightBadge = ?, ctaText = ?, ctaAction = ?,
        secondaryCtaText = ?, secondaryCtaAction = ?, imageUrl = ?, videoUrl = ?,
        mediaType = ?, originTag = ?, aromaTag = ?, tagline = ?, active = ?, categoryLink = ?
      WHERE id = ?`,
      [
        b.title,
        b.subtitle,
        b.highlightBadge,
        b.ctaText,
        b.ctaAction,
        b.secondaryCtaText || '',
        b.secondaryCtaAction || '',
        b.imageUrl,
        b.videoUrl || '',
        b.mediaType || 'image',
        b.originTag,
        b.aromaTag,
        b.tagline || '',
        b.active !== false ? 1 : 0,
        b.categoryLink || '',
        req.params.id
      ]
    );
    res.json({ success: true });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

app.delete('/api/banners/:id', requireAdminAuth, (req, res) => {
  try {
    runExecute(`DELETE FROM hero_banners WHERE id = ?`, [req.params.id]);
    res.json({ success: true });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

app.post('/api/certificates', requireAdminAuth, (req, res) => {
  try {
    const c = req.body;
    const id = c.id || `cert-${Date.now()}`;
    runExecute(
      `INSERT OR REPLACE INTO certificates VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        id,
        c.title,
        c.issuingBody,
        c.credentialId,
        c.issueDate,
        c.validUntil,
        c.badgeCode,
        c.description,
        c.scope,
        sanitizeUrl(c.verificationUrl, '#'),
        c.status || 'Active',
        c.certificateImageUrl || ''
      ]
    );
    res.json({ success: true, id });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

app.put('/api/certificates/:id', requireAdminAuth, (req, res) => {
  try {
    const c = req.body;
    runExecute(
      `UPDATE certificates SET
        title = ?, issuingBody = ?, credentialId = ?, issueDate = ?, validUntil = ?,
        badgeCode = ?, description = ?, scope = ?, verificationUrl = ?, status = ?,
        certificateImageUrl = ?
      WHERE id = ?`,
      [
        c.title,
        c.issuingBody,
        c.credentialId,
        c.issueDate,
        c.validUntil,
        c.badgeCode,
        c.description,
        c.scope,
        sanitizeUrl(c.verificationUrl, '#'),
        c.status,
        c.certificateImageUrl || '',
        req.params.id
      ]
    );
    res.json({ success: true });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

app.delete('/api/certificates/:id', requireAdminAuth, (req, res) => {
  try {
    runExecute(`DELETE FROM certificates WHERE id = ?`, [req.params.id]);
    res.json({ success: true });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// FAQs CRUD
app.post('/api/faqs', requireAdminAuth, (req, res) => {
  try {
    const f = req.body;
    const id = f.id || `faq-${Date.now()}`;
    runExecute(
      `INSERT OR REPLACE INTO faqs (id, question, answer, category, featured) VALUES (?, ?, ?, ?, ?)`,
      [id, f.question, f.answer, f.category || 'General', f.featured ? 1 : 0]
    );
    res.json({ success: true, id });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

app.put('/api/faqs/:id', requireAdminAuth, (req, res) => {
  try {
    const f = req.body;
    runExecute(
      `UPDATE faqs SET question = ?, answer = ?, category = ?, featured = ? WHERE id = ?`,
      [f.question, f.answer, f.category || 'General', f.featured ? 1 : 0, req.params.id]
    );
    res.json({ success: true });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

app.delete('/api/faqs/:id', requireAdminAuth, (req, res) => {
  try {
    runExecute(`DELETE FROM faqs WHERE id = ?`, [req.params.id]);
    res.json({ success: true });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Career Openings & Job Applications CRUD
app.post('/api/careers', requireAdminAuth, (req, res) => {
  try {
    const c = req.body;
    const id = c.id || `job-${Date.now()}`;
    runExecute(
      `INSERT OR REPLACE INTO career_openings VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        id,
        c.title,
        c.department || '',
        c.location || '',
        c.type || 'Full-time',
        c.experience || '',
        c.description || '',
        JSON.stringify(c.requirements || []),
        JSON.stringify(c.responsibilities || []),
        JSON.stringify(c.perks || [])
      ]
    );
    res.json({ success: true, id });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

app.put('/api/careers/:id', requireAdminAuth, (req, res) => {
  try {
    const c = req.body;
    runExecute(
      `UPDATE career_openings SET
        title = ?, department = ?, location = ?, type = ?, experience = ?,
        description = ?, requirements = ?, responsibilities = ?, perks = ?
      WHERE id = ?`,
      [
        c.title,
        c.department || '',
        c.location || '',
        c.type || 'Full-time',
        c.experience || '',
        c.description || '',
        JSON.stringify(c.requirements || []),
        JSON.stringify(c.responsibilities || []),
        JSON.stringify(c.perks || []),
        req.params.id
      ]
    );
    res.json({ success: true });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

app.delete('/api/careers/:id', requireAdminAuth, (req, res) => {
  try {
    runExecute(`DELETE FROM career_openings WHERE id = ?`, [req.params.id]);
    res.json({ success: true });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Public candidate job application submission
app.post('/api/job-applications', (req, res) => {
  try {
    const a = req.body;
    const id = a.id || `app-${Date.now()}`;
    runExecute(
      `INSERT OR REPLACE INTO job_applications VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        id,
        a.openingId || '',
        a.openingTitle || '',
        a.candidateName || '',
        a.email || '',
        a.phone || '',
        sanitizeUrl(a.linkedinUrl, ''),
        a.experienceYears || '',
        a.coverLetter || '',
        a.appliedDate || new Date().toISOString().split('T')[0],
        a.status || 'New'
      ]
    );
    res.json({ success: true, id });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

app.put('/api/job-applications/:id', requireAdminAuth, (req, res) => {
  try {
    runExecute(`UPDATE job_applications SET status = ? WHERE id = ?`, [
      req.body?.status || 'Under Review',
      req.params.id
    ]);
    res.json({ success: true });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

app.delete('/api/job-applications/:id', requireAdminAuth, (req, res) => {
  try {
    runExecute(`DELETE FROM job_applications WHERE id = ?`, [req.params.id]);
    res.json({ success: true });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// ==========================================
// 10. SOCIAL MEDIA LINKS, VISIBILITY & SITE CONTENT (SQL)
// ==========================================

app.get('/api/social-links', (_req, res) => {
  const rows = queryAll(`SELECT * FROM social_links ORDER BY sortOrder ASC, id ASC`);
  res.json({
    success: true,
    socialLinks: rows.map(s => ({ ...s, enabled: Boolean(s.enabled), sortOrder: Number(s.sortOrder || 0) }))
  });
});

app.post('/api/social-links', requireAdminAuth, (req, res) => {
  try {
    const s = req.body;
    const id = s.id || `soc-${Date.now()}`;
    const safeUrl = sanitizeUrl(s.url, 'https://richmountexim.com');
    runExecute(
      `INSERT OR REPLACE INTO social_links (id, platform, label, url, enabled, sortOrder) VALUES (?, ?, ?, ?, ?, ?)`,
      [id, s.platform || 'website', s.label || 'Social Link', safeUrl, s.enabled !== false ? 1 : 0, Number(s.sortOrder || 0)]
    );
    res.json({ success: true, id });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

app.put('/api/social-links/:id', requireAdminAuth, (req, res) => {
  try {
    const existing = queryOne<any>(`SELECT * FROM social_links WHERE id = ?`, [req.params.id]);
    if (!existing) return res.status(404).json({ success: false, error: 'Social link not found' });
    const s = req.body;
    const safeUrl = s.url !== undefined ? sanitizeUrl(s.url, existing.url) : existing.url;
    runExecute(
      `UPDATE social_links SET platform = ?, label = ?, url = ?, enabled = ?, sortOrder = ? WHERE id = ?`,
      [
        s.platform ?? existing.platform,
        s.label ?? existing.label,
        safeUrl,
        s.enabled !== undefined ? (s.enabled ? 1 : 0) : existing.enabled,
        s.sortOrder !== undefined ? Number(s.sortOrder) : existing.sortOrder,
        req.params.id
      ]
    );
    res.json({ success: true });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

app.delete('/api/social-links/:id', requireAdminAuth, (req, res) => {
  try {
    runExecute(`DELETE FROM social_links WHERE id = ?`, [req.params.id]);
    res.json({ success: true });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

app.put('/api/site-visibility', requireAdminAuth, (req, res) => {
  try {
    const merged = { ...INITIAL_SITE_VISIBILITY, ...req.body };
    runExecute(
      `INSERT OR REPLACE INTO site_visibility (id, dataJson, updatedAt) VALUES ('main', ?, ?)`,
      [JSON.stringify(merged), new Date().toISOString()]
    );
    res.json({ success: true, siteVisibility: merged });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

app.put('/api/site-content', requireAdminAuth, (req, res) => {
  try {
    const merged = { ...INITIAL_SITE_CONTENT, ...req.body };
    runExecute(
      `INSERT OR REPLACE INTO site_content (id, dataJson, updatedAt) VALUES ('main', ?, ?)`,
      [JSON.stringify(merged), new Date().toISOString()]
    );
    res.json({ success: true, siteContent: merged });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// ==========================================
// 11. COMPANY SETTINGS, NOTIFICATIONS & CHAT
// ==========================================

app.get('/api/settings', (_req, res) => {
  try {
    const row = queryOne(`SELECT dataJson FROM company_settings WHERE id = 'main'`);
    res.json({
      success: true,
      settings: row ? { ...INITIAL_COMPANY_SETTINGS, ...JSON.parse(row.dataJson) } : INITIAL_COMPANY_SETTINGS
    });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

app.put('/api/settings', requireAdminAuth, (req, res) => {
  try {
    const payload = {
      ...INITIAL_COMPANY_SETTINGS,
      ...req.body,
      googleMapsUrl: sanitizeUrl(req.body?.googleMapsUrl, INITIAL_COMPANY_SETTINGS.googleMapsUrl || ''),
      websiteUrl: sanitizeUrl(req.body?.websiteUrl, INITIAL_COMPANY_SETTINGS.websiteUrl || '')
    };
    runExecute(
      `INSERT OR REPLACE INTO company_settings (id, dataJson, updatedAt) VALUES ('main', ?, ?)`,
      [JSON.stringify(payload), new Date().toISOString()]
    );
    res.json({ success: true, settings: payload });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

app.post('/api/notifications', requireAdminAuth, (req, res) => {
  try {
    const n = req.body;
    const id = n.id || `notif-${Date.now()}`;
    runExecute(
      `INSERT OR REPLACE INTO push_notifications VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        id,
        n.title,
        n.body,
        n.icon || '',
        n.category,
        n.targetAudience,
        sanitizeUrl(n.actionUrl, ''),
        n.priority,
        n.sentAt || new Date().toISOString(),
        n.sentBy || 'Admin',
        n.deliveredCount || 0,
        n.clickRate || '0%',
        n.status || 'Sent'
      ]
    );
    res.json({ success: true, id });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

app.delete('/api/notifications/:id', requireAdminAuth, (req, res) => {
  try {
    runExecute(`DELETE FROM push_notifications WHERE id = ?`, [req.params.id]);
    res.json({ success: true });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Visitor & Admin Chat persistence
app.post('/api/chat/session', (req, res) => {
  try {
    const s = req.body;
    runExecute(
      `INSERT OR REPLACE INTO chat_sessions VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        s.id,
        s.contactIdentifier || '',
        s.customerName || '',
        s.customerEmail || '',
        s.customerPhone || '',
        s.customerCompany || '',
        s.customerCountry || '',
        s.status || 'open',
        s.priority || 'normal',
        JSON.stringify(s.tags || []),
        s.adminNotes || '',
        s.assignedAgent || '',
        s.createdAt || new Date().toISOString(),
        s.updatedAt || new Date().toISOString(),
        s.lastMessageText || '',
        s.lastMessageTime || new Date().toISOString(),
        s.unreadAdminCount || 0,
        s.unreadCustomerCount || 0
      ]
    );
    res.json({ success: true, id: s.id });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

app.post('/api/chat/message', (req, res) => {
  try {
    const m = req.body;
    runExecute(
      `INSERT OR REPLACE INTO chat_messages VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        m.id,
        m.sessionId,
        m.sender || 'customer',
        m.senderName || 'Visitor',
        m.senderAvatar || '',
        m.message || '',
        m.timestamp || new Date().toISOString(),
        m.read ? 1 : 0,
        JSON.stringify(m.attachments || [])
      ]
    );
    res.json({ success: true, id: m.id });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

app.delete('/api/chat/session/:id', requireAdminAuth, (req, res) => {
  try {
    runExecute(`DELETE FROM chat_sessions WHERE id = ?`, [req.params.id]);
    runExecute(`DELETE FROM chat_messages WHERE sessionId = ?`, [req.params.id]);
    res.json({ success: true });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// ==========================================
// STARTUP FUNCTION WITH VITE MIDDLEWARE
// ==========================================

async function startServer() {
  try {
    console.log('[SERVER] Initializing Hostinger Shared Business SQL Database...');
    await getDatabase();
    console.log('[SERVER] Database initialized successfully.');

    // Serve local static images & uploaded assets directly before Vite / SPA fallback
    app.use(
      '/images',
      express.static(path.join(process.cwd(), 'public', 'images'), {
        maxAge: process.env.NODE_ENV === 'production' ? '7d' : 0,
        fallthrough: false
      })
    );
    app.use(
      '/assets',
      express.static(path.join(process.cwd(), 'public', 'assets'), {
        maxAge: process.env.NODE_ENV === 'production' ? '7d' : 0,
        fallthrough: true
      })
    );

    if (process.env.NODE_ENV !== 'production') {
      const vite = await createViteServer({
        server: { middlewareMode: true },
        appType: 'spa'
      });
      app.use(vite.middlewares);
    } else {
      const distPath = path.join(process.cwd(), 'dist');
      app.use(express.static(distPath));
      app.get('*', (_req, res) => {
        res.sendFile(path.join(distPath, 'index.html'));
      });
    }

    app.listen(PORT, '0.0.0.0', () => {
      console.log(`====================================================`);
      console.log(`Richmount Spices Full-Stack Server Running`);
      console.log(`Host: 0.0.0.0 | Port: ${PORT}`);
      console.log(`Plan: Hostinger Shared Business (NVMe SSD + MySQL/SQLite SQL)`);
      console.log(`Daily Backup Hook: Active on /data/backups`);
      console.log(`====================================================`);
    });
  } catch (error) {
    console.error('[SERVER] Startup failed:', error);
    process.exit(1);
  }
}

startServer();
