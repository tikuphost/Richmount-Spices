import initSqlJs, { Database as SqlJsDatabase } from 'sql.js';
import fs from 'fs';
import path from 'path';
import { 
  INITIAL_HERO_BANNERS, 
  INITIAL_CATEGORIES, 
  INITIAL_PRODUCTS, 
  INITIAL_CERTIFICATES, 
  INITIAL_BLOG_POSTS, 
  INITIAL_FAQS, 
  INITIAL_CAREER_OPENINGS, 
  INITIAL_QUOTATION_REQUESTS, 
  INITIAL_USERS, 
  INITIAL_CHAT_SESSIONS, 
  INITIAL_CHAT_MESSAGES, 
  INITIAL_COMPANY_SETTINGS, 
  INITIAL_ADMIN_ACCOUNTS, 
  INITIAL_PUSH_NOTIFICATIONS, 
  INITIAL_JOB_APPLICATIONS,
  INITIAL_SOCIAL_LINKS,
  INITIAL_SITE_VISIBILITY,
  INITIAL_SITE_CONTENT,
  DEFAULT_LOGO_URL
} from '../src/data/initialData';

const DATA_DIR = path.join(process.cwd(), 'data');
const BACKUPS_DIR = path.join(DATA_DIR, 'backups');
const DB_FILE = path.join(DATA_DIR, 'richmount.sqlite');

let dbInstance: SqlJsDatabase | null = null;
let isInitialized = false;

// Ensure storage directories exist on NVMe SSD
function ensureDirectories() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(BACKUPS_DIR)) {
    fs.mkdirSync(BACKUPS_DIR, { recursive: true });
  }
}

// Persist the in-memory SQLite state to the NVMe SSD binary file
export function persistDatabase() {
  if (!dbInstance) return;
  try {
    ensureDirectories();
    const data = dbInstance.export();
    const buffer = Buffer.from(data);
    fs.writeFileSync(DB_FILE, buffer);
  } catch (err) {
    console.error('[DATABASE] Failed to persist database to SSD:', err);
  }
}

// Create a timestamped backup snapshot on the NVMe SSD
export function createSnapshotBackup(notes = 'Manual Hostinger snapshot') {
  if (!dbInstance) throw new Error('Database not initialized');
  ensureDirectories();
  persistDatabase();

  const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
  const filename = `richmount-backup-${timestamp}.sqlite`;
  const targetPath = path.join(BACKUPS_DIR, filename);

  const data = dbInstance.export();
  fs.writeFileSync(targetPath, Buffer.from(data));

  const stats = fs.statSync(targetPath);

  // Record backup in database if table exists
  try {
    dbInstance.run(
      `INSERT INTO database_backups (id, filename, sizeBytes, backupType, createdAt, notes) VALUES (?, ?, ?, ?, ?, ?)`,
      [
        `bak-${Date.now()}`,
        filename,
        stats.size,
        'Hostinger NVMe Snapshot',
        new Date().toISOString(),
        notes
      ]
    );
    persistDatabase();
  } catch (e) {
    // Non-critical
  }

  return {
    filename,
    sizeBytes: stats.size,
    path: targetPath,
    createdAt: new Date().toISOString()
  };
}

// Initialize SQLite database, create tables, and seed if first boot
export async function getDatabase(): Promise<SqlJsDatabase> {
  if (dbInstance && isInitialized) {
    return dbInstance;
  }

  ensureDirectories();
  const SQL = await initSqlJs();

  if (fs.existsSync(DB_FILE)) {
    try {
      const fileBuffer = fs.readFileSync(DB_FILE);
      dbInstance = new SQL.Database(fileBuffer);
      isInitialized = true;
      console.log(`[DATABASE] Loaded existing SQLite database from ${DB_FILE}`);
      createTablesIfNotExist(dbInstance);
      ensureNewTablesSeeded(dbInstance);
      syncDefaultMediaAssets(dbInstance);
      return dbInstance;
    } catch (err) {
      console.warn('[DATABASE] Corrupt or unreadable database file. Creating fresh one.', err);
    }
  }

  // Create fresh database
  dbInstance = new SQL.Database();
  isInitialized = true;
  console.log(`[DATABASE] Initializing new SQLite database on NVMe SSD...`);
  
  createTablesIfNotExist(dbInstance);
  seedInitialData(dbInstance);
  persistDatabase();

  return dbInstance;
}

function syncDefaultMediaAssets(db: SqlJsDatabase) {
  let updated = false;
  for (const c of INITIAL_CATEGORIES) {
    const existing = queryOne<{ imageUrl: string }>(`SELECT imageUrl FROM categories WHERE id = ?`, [c.id]);
    const baseTarget = c.imageUrl.split('?')[0];
    if (
      existing &&
      existing.imageUrl &&
      (existing.imageUrl.includes('images.unsplash.com') ||
        (existing.imageUrl.split('?')[0] === baseTarget && existing.imageUrl !== c.imageUrl))
    ) {
      db.run(`UPDATE categories SET imageUrl = ? WHERE id = ?`, [c.imageUrl, c.id]);
      updated = true;
    }
  }
  for (const p of INITIAL_PRODUCTS) {
    const existing = queryOne<{ imageUrl: string }>(`SELECT imageUrl FROM products WHERE id = ?`, [p.id]);
    const baseTarget = p.imageUrl.split('?')[0];
    if (
      existing &&
      existing.imageUrl &&
      (existing.imageUrl.includes('images.unsplash.com') ||
        (existing.imageUrl.split('?')[0] === baseTarget && existing.imageUrl !== p.imageUrl))
    ) {
      db.run(`UPDATE products SET imageUrl = ? WHERE id = ?`, [p.imageUrl, p.id]);
      updated = true;
    }
  }
  for (const b of INITIAL_HERO_BANNERS) {
    const existing = queryOne<{ imageUrl: string; videoUrl: string }>(`SELECT imageUrl, videoUrl FROM hero_banners WHERE id = ?`, [b.id]);
    if (
      existing &&
      ((existing.imageUrl && existing.imageUrl.includes('images.unsplash.com')) ||
        (existing.videoUrl && existing.videoUrl.includes('assets.mixkit.co')))
    ) {
      db.run(`UPDATE hero_banners SET imageUrl = ?, videoUrl = ?, mediaType = ? WHERE id = ?`, [
        b.imageUrl,
        b.videoUrl || '',
        b.mediaType || 'image',
        b.id
      ]);
      updated = true;
    }
  }
  for (const cert of INITIAL_CERTIFICATES) {
    const existing = queryOne<{ certificateImageUrl: string }>(`SELECT certificateImageUrl FROM certificates WHERE id = ?`, [cert.id]);
    if (existing && (!existing.certificateImageUrl || existing.certificateImageUrl.includes('images.unsplash.com'))) {
      db.run(`UPDATE certificates SET certificateImageUrl = ? WHERE id = ?`, [cert.certificateImageUrl || '', cert.id]);
      updated = true;
    }
  }
  for (const post of INITIAL_BLOG_POSTS) {
    const existing = queryOne<{ coverImage: string; author: string; comments: string }>(`SELECT coverImage, author, comments FROM blog_posts WHERE id = ?`, [post.id]);
    if (existing) {
      let postChanged = false;
      let nextCover = existing.coverImage;
      let nextAuthor = existing.author;
      let nextComments = existing.comments;
      if (!nextCover || nextCover.includes('images.unsplash.com')) {
        nextCover = post.coverImage;
        postChanged = true;
      }
      if (nextAuthor && nextAuthor.includes('images.unsplash.com')) {
        nextAuthor = JSON.stringify(post.author);
        postChanged = true;
      }
      if (nextComments && nextComments.includes('images.unsplash.com')) {
        nextComments = JSON.stringify(post.comments || []);
        postChanged = true;
      }
      if (postChanged) {
        db.run(`UPDATE blog_posts SET coverImage = ?, author = ?, comments = ? WHERE id = ?`, [
          nextCover,
          nextAuthor,
          nextComments,
          post.id
        ]);
        updated = true;
      }
    }
  }
  for (const u of INITIAL_USERS) {
    const existing = queryOne<{ avatar: string }>(`SELECT avatar FROM users WHERE id = ?`, [u.id]);
    if (existing && (!existing.avatar || existing.avatar.includes('images.unsplash.com'))) {
      db.run(`UPDATE users SET avatar = ? WHERE id = ?`, [u.avatar || '/images/avatars/avatar-6.svg', u.id]);
      updated = true;
    }
  }
  for (const a of INITIAL_ADMIN_ACCOUNTS) {
    const existing = queryOne<{ avatar: string }>(`SELECT avatar FROM admin_accounts WHERE id = ?`, [a.id]);
    if (existing && (!existing.avatar || existing.avatar.includes('images.unsplash.com'))) {
      db.run(`UPDATE admin_accounts SET avatar = ? WHERE id = ?`, [a.avatar || '/images/avatars/avatar-1.svg', a.id]);
      updated = true;
    }
  }
  for (const m of INITIAL_CHAT_MESSAGES) {
    if (!m.senderAvatar) continue;
    const existing = queryOne<{ senderAvatar: string }>(`SELECT senderAvatar FROM chat_messages WHERE id = ?`, [m.id]);
    if (existing && existing.senderAvatar && existing.senderAvatar.includes('images.unsplash.com')) {
      db.run(`UPDATE chat_messages SET senderAvatar = ? WHERE id = ?`, [m.senderAvatar, m.id]);
      updated = true;
    }
  }
  // Ensure company_settings has the new Baroque R logo and extended contact fields
  const settingsRow = queryOne<{ dataJson: string }>(`SELECT dataJson FROM company_settings WHERE id = 'main'`);
  if (settingsRow && settingsRow.dataJson) {
    try {
      const parsed = JSON.parse(settingsRow.dataJson);
      let settingsChanged = false;
      if (!parsed.logoUrl) {
        parsed.logoUrl = DEFAULT_LOGO_URL;
        settingsChanged = true;
      }
      if (!parsed.websiteUrl) {
        parsed.websiteUrl = INITIAL_COMPANY_SETTINGS.websiteUrl;
        settingsChanged = true;
      }
      if (!parsed.infoEmail) {
        parsed.infoEmail = INITIAL_COMPANY_SETTINGS.infoEmail;
        settingsChanged = true;
      }
      if (!parsed.googleMapsUrl) {
        parsed.googleMapsUrl = INITIAL_COMPANY_SETTINGS.googleMapsUrl;
        settingsChanged = true;
      }
      if (settingsChanged) {
        db.run(`UPDATE company_settings SET dataJson = ?, updatedAt = ? WHERE id = 'main'`, [
          JSON.stringify(parsed),
          new Date().toISOString()
        ]);
        updated = true;
      }
    } catch {
      // Ignore parse failure
    }
  }

  if (updated) {
    console.log('[DATABASE] Upgraded all media assets & brand logo in SQLite.');
    persistDatabase();
  }
}

function ensureNewTablesSeeded(db: SqlJsDatabase) {
  let changed = false;

  // Ensure categories table has visible column if upgraded from older DB
  try {
    const cols = queryAll<{ name: string }>(`PRAGMA table_info(categories)`);
    if (!cols.some(c => c.name === 'visible')) {
      db.run(`ALTER TABLE categories ADD COLUMN visible INTEGER DEFAULT 1`);
      changed = true;
    }
  } catch {
    // Ignore
  }

  // Ensure faqs table has featured column
  try {
    const cols = queryAll<{ name: string }>(`PRAGMA table_info(faqs)`);
    if (!cols.some(c => c.name === 'featured')) {
      db.run(`ALTER TABLE faqs ADD COLUMN featured INTEGER DEFAULT 1`);
      changed = true;
    }
  } catch {
    // Ignore
  }

  // Ensure blog_posts table has youtubeUrl column
  try {
    const cols = queryAll<{ name: string }>(`PRAGMA table_info(blog_posts)`);
    if (!cols.some(c => c.name === 'youtubeUrl')) {
      db.run(`ALTER TABLE blog_posts ADD COLUMN youtubeUrl TEXT DEFAULT ''`);
      changed = true;
    }
  } catch {
    // Ignore
  }

  // Seed social_links if empty
  const socCount = queryOne<{ count: number }>(`SELECT COUNT(*) as count FROM social_links`);
  if (!socCount || socCount.count === 0) {
    for (const s of INITIAL_SOCIAL_LINKS) {
      db.run(
        `INSERT OR REPLACE INTO social_links VALUES (?, ?, ?, ?, ?, ?)`,
        [s.id, s.platform, s.label, s.url, s.enabled ? 1 : 0, s.sortOrder]
      );
    }
    changed = true;
  }

  // Seed site_visibility if empty
  const visRow = queryOne<{ id: string }>(`SELECT id FROM site_visibility WHERE id = 'main'`);
  if (!visRow) {
    db.run(
      `INSERT OR REPLACE INTO site_visibility VALUES (?, ?, ?)`,
      ['main', JSON.stringify(INITIAL_SITE_VISIBILITY), new Date().toISOString()]
    );
    changed = true;
  }

  // Seed site_content if empty
  const contentRow = queryOne<{ id: string }>(`SELECT id FROM site_content WHERE id = 'main'`);
  if (!contentRow) {
    db.run(
      `INSERT OR REPLACE INTO site_content VALUES (?, ?, ?)`,
      ['main', JSON.stringify(INITIAL_SITE_CONTENT), new Date().toISOString()]
    );
    changed = true;
  }

  // Ensure company_settings row exists
  const compRow = queryOne<{ id: string }>(`SELECT id FROM company_settings WHERE id = 'main'`);
  if (!compRow) {
    db.run(
      `INSERT OR REPLACE INTO company_settings VALUES (?, ?, ?)`,
      ['main', JSON.stringify(INITIAL_COMPANY_SETTINGS), new Date().toISOString()]
    );
    changed = true;
  }

  if (changed) {
    persistDatabase();
  }
}

function createTablesIfNotExist(db: SqlJsDatabase) {
  db.run(`
    CREATE TABLE IF NOT EXISTS products (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      botanicalName TEXT,
      categoryId TEXT,
      categoryName TEXT,
      shortDesc TEXT,
      fullDesc TEXT,
      origin TEXT,
      grade TEXT,
      harvestSeason TEXT,
      aromaNotes TEXT,
      heatLevel INTEGER,
      grindOptions TEXT,
      certifications TEXT,
      pricePerKgEstimate REAL,
      minOrderQtyKg REAL,
      inStock INTEGER,
      featured INTEGER,
      imageUrl TEXT,
      essentialOilContent TEXT,
      moistureMax TEXT,
      culinaryUses TEXT,
      pairingNotes TEXT,
      shelfLife TEXT,
      createdAt TEXT,
      updatedAt TEXT
    );

    CREATE TABLE IF NOT EXISTS categories (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      slug TEXT,
      description TEXT,
      imageUrl TEXT,
      productCount INTEGER,
      heroTag TEXT,
      featured INTEGER,
      number TEXT,
      subtitle TEXT,
      highlights TEXT,
      createdAt TEXT
    );

    CREATE TABLE IF NOT EXISTS hero_banners (
      id TEXT PRIMARY KEY,
      title TEXT NOT NULL,
      subtitle TEXT,
      highlightBadge TEXT,
      ctaText TEXT,
      ctaAction TEXT,
      secondaryCtaText TEXT,
      secondaryCtaAction TEXT,
      imageUrl TEXT,
      videoUrl TEXT,
      mediaType TEXT,
      originTag TEXT,
      aromaTag TEXT,
      tagline TEXT,
      active INTEGER,
      categoryLink TEXT
    );

    CREATE TABLE IF NOT EXISTS certificates (
      id TEXT PRIMARY KEY,
      title TEXT NOT NULL,
      issuingBody TEXT,
      credentialId TEXT,
      issueDate TEXT,
      validUntil TEXT,
      badgeCode TEXT,
      description TEXT,
      scope TEXT,
      verificationUrl TEXT,
      status TEXT,
      certificateImageUrl TEXT
    );

    CREATE TABLE IF NOT EXISTS blog_posts (
      id TEXT PRIMARY KEY,
      title TEXT NOT NULL,
      slug TEXT,
      excerpt TEXT,
      content TEXT,
      coverImage TEXT,
      author TEXT,
      date TEXT,
      readTime TEXT,
      category TEXT,
      tags TEXT,
      comments TEXT,
      likes INTEGER,
      views INTEGER,
      isRecipe INTEGER,
      prepTime TEXT,
      cookTime TEXT,
      servings TEXT,
      difficulty TEXT,
      ingredients TEXT,
      instructions TEXT,
      spiceNotes TEXT,
      status TEXT,
      rejectionReason TEXT,
      submittedByUserId TEXT,
      submittedAt TEXT,
      approvedAt TEXT,
      approvedBy TEXT,
      youtubeUrl TEXT
    );

    CREATE TABLE IF NOT EXISTS quotations (
      id TEXT PRIMARY KEY,
      clientName TEXT NOT NULL,
      companyName TEXT,
      email TEXT NOT NULL,
      phone TEXT,
      country TEXT,
      businessType TEXT,
      items TEXT,
      customRequirements TEXT,
      targetDeliveryDate TEXT,
      status TEXT,
      createdAt TEXT,
      quotedTotal REAL,
      subtotal REAL,
      freightCharges REAL,
      insuranceCharges REAL,
      discountPercentage REAL,
      taxAmount REAL,
      adminNotes TEXT,
      quoteSentAt TEXT,
      validUntilDate TEXT,
      paymentTerms TEXT,
      shippingTerms TEXT,
      loadingPort TEXT,
      destinationPort TEXT
    );

    CREATE TABLE IF NOT EXISTS users (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      email TEXT NOT NULL UNIQUE,
      role TEXT,
      avatar TEXT,
      title TEXT,
      password TEXT,
      status TEXT,
      company TEXT,
      country TEXT,
      phone TEXT,
      website TEXT,
      bio TEXT,
      joinedDate TEXT,
      postsCount INTEGER,
      savedLots TEXT,
      viewedLots TEXT
    );

    CREATE TABLE IF NOT EXISTS admin_accounts (
      id TEXT PRIMARY KEY,
      userId TEXT NOT NULL UNIQUE,
      name TEXT NOT NULL,
      email TEXT NOT NULL,
      password TEXT NOT NULL,
      role TEXT,
      title TEXT,
      avatar TEXT,
      lastLogin TEXT,
      active INTEGER
    );

    CREATE TABLE IF NOT EXISTS faqs (
      id TEXT PRIMARY KEY,
      question TEXT NOT NULL,
      answer TEXT NOT NULL,
      category TEXT
    );

    CREATE TABLE IF NOT EXISTS career_openings (
      id TEXT PRIMARY KEY,
      title TEXT NOT NULL,
      department TEXT,
      location TEXT,
      type TEXT,
      experience TEXT,
      description TEXT,
      requirements TEXT,
      responsibilities TEXT,
      perks TEXT
    );

    CREATE TABLE IF NOT EXISTS job_applications (
      id TEXT PRIMARY KEY,
      openingId TEXT,
      openingTitle TEXT,
      candidateName TEXT NOT NULL,
      email TEXT NOT NULL,
      phone TEXT,
      linkedinUrl TEXT,
      experienceYears TEXT,
      coverLetter TEXT,
      appliedDate TEXT,
      status TEXT
    );

    CREATE TABLE IF NOT EXISTS chat_sessions (
      id TEXT PRIMARY KEY,
      contactIdentifier TEXT,
      customerName TEXT,
      customerEmail TEXT,
      customerPhone TEXT,
      customerCompany TEXT,
      customerCountry TEXT,
      status TEXT,
      priority TEXT,
      tags TEXT,
      adminNotes TEXT,
      assignedAgent TEXT,
      createdAt TEXT,
      updatedAt TEXT,
      lastMessageText TEXT,
      lastMessageTime TEXT,
      unreadAdminCount INTEGER,
      unreadCustomerCount INTEGER
    );

    CREATE TABLE IF NOT EXISTS chat_messages (
      id TEXT PRIMARY KEY,
      sessionId TEXT NOT NULL,
      sender TEXT,
      senderName TEXT,
      senderAvatar TEXT,
      message TEXT,
      timestamp TEXT,
      read INTEGER,
      attachments TEXT
    );

    CREATE TABLE IF NOT EXISTS company_settings (
      id TEXT PRIMARY KEY,
      dataJson TEXT,
      updatedAt TEXT
    );

    CREATE TABLE IF NOT EXISTS push_notifications (
      id TEXT PRIMARY KEY,
      title TEXT NOT NULL,
      body TEXT,
      icon TEXT,
      category TEXT,
      targetAudience TEXT,
      actionUrl TEXT,
      priority TEXT,
      sentAt TEXT,
      sentBy TEXT,
      deliveredCount INTEGER,
      clickRate TEXT,
      status TEXT
    );

    CREATE TABLE IF NOT EXISTS database_backups (
      id TEXT PRIMARY KEY,
      filename TEXT NOT NULL,
      sizeBytes INTEGER,
      backupType TEXT,
      createdAt TEXT,
      notes TEXT
    );

    CREATE TABLE IF NOT EXISTS social_links (
      id TEXT PRIMARY KEY,
      platform TEXT NOT NULL,
      label TEXT NOT NULL,
      url TEXT NOT NULL,
      enabled INTEGER DEFAULT 1,
      sortOrder INTEGER DEFAULT 0
    );

    CREATE TABLE IF NOT EXISTS site_visibility (
      id TEXT PRIMARY KEY,
      dataJson TEXT NOT NULL,
      updatedAt TEXT
    );

    CREATE TABLE IF NOT EXISTS site_content (
      id TEXT PRIMARY KEY,
      dataJson TEXT NOT NULL,
      updatedAt TEXT
    );

    CREATE TABLE IF NOT EXISTS admin_auth_meta (
      key TEXT PRIMARY KEY,
      value TEXT,
      updatedAt TEXT
    );
  `);
}

function seedInitialData(db: SqlJsDatabase) {
  console.log('[DATABASE] Seeding initial dynamic catalog data into SQLite...');

  // 1. Categories
  for (const c of INITIAL_CATEGORIES) {
    db.run(
      `INSERT OR REPLACE INTO categories VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        c.id,
        c.name,
        c.slug,
        c.description,
        c.imageUrl,
        c.productCount,
        c.heroTag || '',
        c.featured ? 1 : 0,
        c.number || '',
        c.subtitle || '',
        JSON.stringify(c.highlights || []),
        new Date().toISOString()
      ]
    );
  }

  // 2. Products
  for (const p of INITIAL_PRODUCTS) {
    db.run(
      `INSERT OR REPLACE INTO products VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        p.id,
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
        p.imageUrl,
        p.essentialOilContent || '',
        p.moistureMax || '',
        JSON.stringify(p.culinaryUses || []),
        p.pairingNotes || '',
        p.shelfLife || '',
        new Date().toISOString(),
        new Date().toISOString()
      ]
    );
  }

  // 3. Hero Banners
  for (const b of INITIAL_HERO_BANNERS) {
    db.run(
      `INSERT OR REPLACE INTO hero_banners VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        b.id,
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
        b.categoryLink || ''
      ]
    );
  }

  // 4. Certificates
  for (const cert of INITIAL_CERTIFICATES) {
    db.run(
      `INSERT OR REPLACE INTO certificates VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        cert.id,
        cert.title,
        cert.issuingBody,
        cert.credentialId,
        cert.issueDate,
        cert.validUntil,
        cert.badgeCode,
        cert.description,
        cert.scope,
        cert.verificationUrl,
        cert.status,
        cert.certificateImageUrl || ''
      ]
    );
  }

  // 5. Blog Posts
  for (const post of INITIAL_BLOG_POSTS) {
    db.run(
      `INSERT OR REPLACE INTO blog_posts (
        id, title, slug, excerpt, content, coverImage, author, date, readTime, category,
        tags, comments, likes, views, isRecipe, prepTime, cookTime, servings, difficulty,
        ingredients, instructions, spiceNotes, status, rejectionReason, submittedByUserId,
        submittedAt, approvedAt, approvedBy, youtubeUrl
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        post.id,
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
        post.status || 'published',
        post.rejectionReason || '',
        post.submittedByUserId || '',
        post.submittedAt || '',
        post.approvedAt || '',
        post.approvedBy || '',
        post.youtubeUrl || ''
      ]
    );
  }

  // 6. Quotations
  for (const q of INITIAL_QUOTATION_REQUESTS) {
    db.run(
      `INSERT OR REPLACE INTO quotations VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        q.id,
        q.clientName,
        q.companyName,
        q.email,
        q.phone,
        q.country,
        q.businessType,
        JSON.stringify(q.items || []),
        q.customRequirements || '',
        q.targetDeliveryDate,
        q.status,
        q.createdAt,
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
  }

  // 7. Users
  for (const u of INITIAL_USERS) {
    db.run(
      `INSERT OR REPLACE INTO users VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        u.id,
        u.name,
        u.email,
        u.role,
        u.avatar,
        u.title || '',
        u.password || 'password123',
        u.status || 'active',
        u.company || '',
        u.country || '',
        u.phone || '',
        u.website || '',
        u.bio || '',
        u.joinedDate || new Date().toISOString().split('T')[0],
        u.postsCount || 0,
        JSON.stringify(u.savedLots || []),
        JSON.stringify(u.viewedLots || [])
      ]
    );
  }

  // 8. Admin Accounts (stored with empty password hash until claimed via first-run setup or env)
  for (const a of INITIAL_ADMIN_ACCOUNTS) {
    db.run(
      `INSERT OR REPLACE INTO admin_accounts VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        a.id,
        a.userId,
        a.name,
        a.email,
        '',
        a.role,
        a.title,
        a.avatar,
        a.lastLogin || '',
        a.active ? 1 : 0
      ]
    );
  }

  // 9. FAQs
  for (const f of INITIAL_FAQS) {
    db.run(
      `INSERT OR REPLACE INTO faqs (id, question, answer, category) VALUES (?, ?, ?, ?)`,
      [f.id, f.question, f.answer, f.category]
    );
  }

  // 10. Careers
  for (const car of INITIAL_CAREER_OPENINGS) {
    db.run(
      `INSERT OR REPLACE INTO career_openings VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        car.id,
        car.title,
        car.department,
        car.location,
        car.type,
        car.experience,
        car.description,
        JSON.stringify(car.requirements || []),
        JSON.stringify(car.responsibilities || []),
        JSON.stringify(car.perks || [])
      ]
    );
  }

  // 11. Job Applications
  for (const app of INITIAL_JOB_APPLICATIONS) {
    db.run(
      `INSERT OR REPLACE INTO job_applications VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        app.id,
        app.openingId,
        app.openingTitle,
        app.candidateName,
        app.email,
        app.phone,
        app.linkedinUrl || '',
        app.experienceYears,
        app.coverLetter || '',
        app.appliedDate,
        app.status
      ]
    );
  }

  // 12. Chat Sessions & Messages
  for (const s of INITIAL_CHAT_SESSIONS) {
    db.run(
      `INSERT OR REPLACE INTO chat_sessions VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        s.id,
        s.contactIdentifier,
        s.customerName,
        s.customerEmail || '',
        s.customerPhone || '',
        s.customerCompany || '',
        s.customerCountry || '',
        s.status,
        s.priority,
        JSON.stringify(s.tags || []),
        s.adminNotes || '',
        s.assignedAgent || '',
        s.createdAt,
        s.updatedAt,
        s.lastMessageText || '',
        s.lastMessageTime || '',
        s.unreadAdminCount || 0,
        s.unreadCustomerCount || 0
      ]
    );
  }

  for (const m of INITIAL_CHAT_MESSAGES) {
    db.run(
      `INSERT OR REPLACE INTO chat_messages VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        m.id,
        m.sessionId,
        m.sender,
        m.senderName,
        m.senderAvatar || '',
        m.message,
        m.timestamp,
        m.read ? 1 : 0,
        JSON.stringify(m.attachments || [])
      ]
    );
  }

  // 13. Company Settings
  db.run(
    `INSERT OR REPLACE INTO company_settings VALUES (?, ?, ?)`,
    ['main', JSON.stringify(INITIAL_COMPANY_SETTINGS), new Date().toISOString()]
  );

  // 14. Push Notifications
  for (const n of INITIAL_PUSH_NOTIFICATIONS) {
    db.run(
      `INSERT OR REPLACE INTO push_notifications VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        n.id,
        n.title,
        n.body,
        n.icon || '',
        n.category,
        n.targetAudience,
        n.actionUrl || '',
        n.priority,
        n.sentAt,
        n.sentBy,
        n.deliveredCount || 0,
        n.clickRate || '',
        n.status
      ]
    );
  }

  // 15. Social Links, Visibility & Dynamic Site Content
  for (const s of INITIAL_SOCIAL_LINKS) {
    db.run(
      `INSERT OR REPLACE INTO social_links VALUES (?, ?, ?, ?, ?, ?)`,
      [s.id, s.platform, s.label, s.url, s.enabled ? 1 : 0, s.sortOrder]
    );
  }

  db.run(
    `INSERT OR REPLACE INTO site_visibility VALUES (?, ?, ?)`,
    ['main', JSON.stringify(INITIAL_SITE_VISIBILITY), new Date().toISOString()]
  );

  db.run(
    `INSERT OR REPLACE INTO site_content VALUES (?, ?, ?)`,
    ['main', JSON.stringify(INITIAL_SITE_CONTENT), new Date().toISOString()]
  );

  // 16. Initial backup record
  db.run(
    `INSERT OR REPLACE INTO database_backups VALUES (?, ?, ?, ?, ?, ?)`,
    [
      'bak-init',
      'richmount.sqlite',
      0,
      'System Master Database (Hostinger Shared Business Ready)',
      new Date().toISOString(),
      'Initial schema and data seeded successfully.'
    ]
  );

  console.log('[DATABASE] Seeding complete.');
}

// Helper to query multiple rows with parsed JSON fields
export function queryAll<T = any>(sql: string, params: any[] = []): T[] {
  if (!dbInstance) throw new Error('Database not ready');
  const stmt = dbInstance.prepare(sql);
  if (params.length > 0) {
    stmt.bind(params);
  }
  const results: T[] = [];
  while (stmt.step()) {
    const row = stmt.getAsObject() as any;
    results.push(row);
  }
  stmt.free();
  return results;
}

// Helper to query single row
export function queryOne<T = any>(sql: string, params: any[] = []): T | null {
  const rows = queryAll<T>(sql, params);
  return rows.length > 0 ? rows[0] : null;
}

// Helper to run write statement and immediately persist
export function runExecute(sql: string, params: any[] = []) {
  if (!dbInstance) throw new Error('Database not ready');
  dbInstance.run(sql, params);
  persistDatabase();
}

// Get database diagnostics & table stats for Hostinger management dashboard
export function getDatabaseStats() {
  if (!dbInstance) return null;
  
  const tables = [
    'products',
    'categories',
    'hero_banners',
    'certificates',
    'blog_posts',
    'quotations',
    'users',
    'admin_accounts',
    'faqs',
    'career_openings',
    'job_applications',
    'chat_sessions',
    'chat_messages',
    'push_notifications',
    'social_links',
    'site_visibility',
    'site_content',
    'company_settings',
    'database_backups'
  ];

  const tableStats: Record<string, number> = {};
  for (const table of tables) {
    try {
      const res = queryOne<{ count: number }>(`SELECT COUNT(*) as count FROM ${table}`);
      tableStats[table] = res ? res.count : 0;
    } catch (e) {
      tableStats[table] = 0;
    }
  }

  let fileSizeBytes = 0;
  try {
    if (fs.existsSync(DB_FILE)) {
      fileSizeBytes = fs.statSync(DB_FILE).size;
    }
  } catch (e) {
    // Ignore
  }

  let backupCount = 0;
  try {
    if (fs.existsSync(BACKUPS_DIR)) {
      backupCount = fs.readdirSync(BACKUPS_DIR).filter(f => f.endsWith('.sqlite')).length;
    }
  } catch (e) {
    // Ignore
  }

  return {
    engine: 'SQLite 3 + MySQL/MariaDB Export Engine (Hostinger Shared Business Ready)',
    storageType: 'NVMe SSD Persistent SQL Storage',
    dbFilePath: DB_FILE,
    fileSizeBytes,
    fileSizeFormatted: `${(fileSizeBytes / 1024).toFixed(2)} KB`,
    tableStats,
    totalRecords: Object.values(tableStats).reduce((a, b) => a + b, 0),
    backupsCount: backupCount,
    hostingerPlan: 'Hostinger Shared Business Plan (NVMe SSD Storage, Unlimited MySQL/MariaDB Databases, Free Daily Backups, Free CDN & SSL)',
    lastSync: new Date().toISOString()
  };
}

function escapeMySqlValue(val: any): string {
  if (val === null || val === undefined) return 'NULL';
  if (typeof val === 'number') return Number.isFinite(val) ? String(val) : '0';
  const str = String(val)
    .replace(/\\/g, '\\\\')
    .replace(/'/g, "\\'")
    .replace(/\r/g, '\\r')
    .replace(/\n/g, '\\n')
    .replace(/\0/g, '');
  return `'${str}'`;
}

// Generate a complete MySQL / MariaDB .sql dump compatible with Hostinger hPanel phpMyAdmin
export function generateMySqlDump(): string {
  if (!dbInstance) throw new Error('Database not ready');

  const lines: string[] = [
    '-- ============================================================================',
    '-- Richmount Spices — Full SQL Database Export for Hostinger Shared Business',
    `-- Generated: ${new Date().toISOString()}`,
    '-- Compatible with: Hostinger hPanel phpMyAdmin (MySQL 8.0 / MariaDB 10.6+)',
    '-- ============================================================================',
    'SET NAMES utf8mb4;',
    'SET FOREIGN_KEY_CHECKS = 0;',
    ''
  ];

  const tables = queryAll<{ name: string }>(
    `SELECT name FROM sqlite_master WHERE type='table' AND name NOT LIKE 'sqlite_%' ORDER BY name ASC`
  );

  for (const { name } of tables) {
    // Never dump sensitive admin_auth_meta or plaintext secrets
    if (name === 'admin_auth_meta') continue;
    const cols = queryAll<{ name: string; type: string; pk: number }>(`PRAGMA table_info(${name})`);
    if (cols.length === 0) continue;

    lines.push(`-- Table structure for \`${name}\``);
    const colDefs = cols.map(c => {
      const upper = (c.type || 'TEXT').toUpperCase();
      let mysqlType = 'LONGTEXT';
      if (c.pk === 1) {
        mysqlType = 'VARCHAR(191) NOT NULL PRIMARY KEY';
      } else if (upper.includes('INT')) {
        mysqlType = 'INT';
      } else if (upper.includes('REAL') || upper.includes('FLOAT') || upper.includes('DOUBLE')) {
        mysqlType = 'DOUBLE';
      } else if (c.name === 'email' || c.name === 'userId' || c.name === 'slug') {
        mysqlType = 'VARCHAR(255)';
      }
      return `  \`${c.name}\` ${mysqlType}`;
    });

    lines.push(`CREATE TABLE IF NOT EXISTS \`${name}\` (`);
    lines.push(colDefs.join(',\n'));
    lines.push(`) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;`);
    lines.push('');

    const rows = queryAll<Record<string, any>>(`SELECT * FROM ${name}`);
    if (rows.length > 0) {
      const colNames = cols.map(c => `\`${c.name}\``).join(', ');
      lines.push(`-- Data rows for \`${name}\` (${rows.length} records)`);
      for (const row of rows) {
        const values = cols.map(c => {
          // Redact password hashes from exported SQL dump for safety
          if ((name === 'users' || name === 'admin_accounts') && c.name === 'password') {
            return `''`;
          }
          return escapeMySqlValue(row[c.name]);
        });
        lines.push(`REPLACE INTO \`${name}\` (${colNames}) VALUES (${values.join(', ')});`);
      }
      lines.push('');
    }
  }

  lines.push('SET FOREIGN_KEY_CHECKS = 1;');
  return lines.join('\n');
}
