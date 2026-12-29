import React, { useState, useEffect, useCallback } from 'react';
import {
  Database,
  HardDrive,
  Server,
  ShieldCheck,
  Download,
  RefreshCw,
  Play,
  CheckCircle2,
  AlertCircle,
  FileCode,
  Terminal,
  FolderDown,
  Globe,
  ExternalLink
} from 'lucide-react';
import { useApp } from '../../../context/AppContext';

export const AdminDatabaseSection: React.FC = () => {
  const { addToast, authFetch } = useApp();
  const [dbStats, setDbStats] = useState<any>(null);
  const [healthInfo, setHealthInfo] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [creatingBackup, setCreatingBackup] = useState(false);
  const [downloadingSqlite, setDownloadingSqlite] = useState(false);
  const [downloadingMysql, setDownloadingMysql] = useState(false);
  const [sqlQuery, setSqlQuery] = useState('SELECT id, platform, label, url, enabled FROM social_links ORDER BY sortOrder ASC;');
  const [queryResults, setQueryResults] = useState<any[] | null>(null);
  const [queryError, setQueryError] = useState<string | null>(null);
  const [runningQuery, setRunningQuery] = useState(false);

  const fetchStats = useCallback(async () => {
    setLoading(true);
    try {
      const [statsRes, healthRes] = await Promise.all([
        authFetch('/api/database/stats'),
        fetch('/api/health')
      ]);

      if (statsRes.ok) {
        const statsData = await statsRes.json();
        setDbStats(statsData.stats);
      }
      if (healthRes.ok) {
        const healthData = await healthRes.json();
        setHealthInfo(healthData);
      }
    } catch (err: any) {
      console.error('Failed to fetch database stats:', err);
    } finally {
      setLoading(false);
    }
  }, [authFetch]);

  useEffect(() => {
    fetchStats();
  }, [fetchStats]);

  const handleCreateBackup = async () => {
    setCreatingBackup(true);
    try {
      const res = await authFetch('/api/database/backup/create', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ notes: `Manual Hostinger snapshot at ${new Date().toLocaleTimeString()}` })
      });
      const data = await res.json();
      if (res.ok && data.success) {
        addToast({
          type: 'success',
          title: 'NVMe Snapshot Created',
          message: `Saved: ${data.snapshot?.filename} (${(data.snapshot?.sizeBytes / 1024).toFixed(1)} KB)`
        });
        fetchStats();
      } else {
        throw new Error(data.error || 'Backup creation failed');
      }
    } catch (err: any) {
      addToast({
        type: 'error',
        title: 'Backup Failed',
        message: err.message || 'Could not write backup snapshot to NVMe SSD'
      });
    } finally {
      setCreatingBackup(false);
    }
  };

  const triggerAuthenticatedDownload = async (
    endpoint: string,
    filename: string,
    setBusy: (b: boolean) => void,
    successTitle: string
  ) => {
    setBusy(true);
    try {
      const res = await authFetch(endpoint);
      if (!res.ok) {
        const errData = await res.json().catch(() => ({}));
        throw new Error(errData.error || `Download failed (${res.status})`);
      }
      const blob = await res.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      a.remove();
      window.URL.revokeObjectURL(url);

      addToast({
        type: 'success',
        title: successTitle,
        message: `Downloaded ${filename} directly from your SQL database.`
      });
    } catch (err: any) {
      addToast({
        type: 'error',
        title: 'Download Failed',
        message: err.message || 'Could not export SQL file.'
      });
    } finally {
      setBusy(false);
    }
  };

  const handleRunQuery = async (queryToRun?: string) => {
    const q = queryToRun || sqlQuery;
    if (!q.trim()) return;
    setRunningQuery(true);
    setQueryError(null);
    setQueryResults(null);

    try {
      const res = await authFetch('/api/database/query', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ sql: q })
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setQueryResults(data.rows || []);
        addToast({
          type: 'success',
          title: 'Query Succeeded',
          message: `Returned ${data.rowCount ?? 0} record(s)`
        });
      } else {
        setQueryError(data.error || 'SQL syntax or execution error');
      }
    } catch (err: any) {
      setQueryError(err.message || 'Network error communicating with database');
    } finally {
      setRunningQuery(false);
    }
  };

  const sampleQueries = [
    { label: 'Social Media Links', sql: 'SELECT id, platform, label, url, enabled FROM social_links ORDER BY sortOrder ASC;' },
    { label: 'Show / Hide Toggles', sql: 'SELECT key, enabled FROM site_visibility ORDER BY key ASC;' },
    { label: 'Products', sql: 'SELECT id, name, categoryName, pricePerKgEstimate, inStock FROM products LIMIT 8;' },
    { label: 'Company & Logo', sql: 'SELECT companyName, exportEmail, phone, logoUrl FROM company_settings;' },
    { label: 'Site Content Sections', sql: 'SELECT sectionKey, updatedAt FROM site_content;' },
    { label: 'Recent Quotes', sql: 'SELECT id, clientName, companyName, country, status FROM quotations ORDER BY createdAt DESC LIMIT 5;' }
  ];

  return (
    <div className="space-y-6">
      {/* Header Banner — Hostinger Shared Business Plan */}
      <div className="bg-[#142419] text-white p-6 rounded-xl border border-[#243B2B]">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-md bg-[#76BD1F]/15 border border-[#76BD1F]/35 text-[#A2DF58] text-xs font-semibold">
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>Hostinger Shared Business Plan Ready</span>
            </div>
            <h1 className="text-xl sm:text-2xl font-serif font-bold text-white tracking-tight">
              Hostinger SQL Database & phpMyAdmin Export
            </h1>
            <p className="text-[#CBD7CE] text-xs sm:text-sm max-w-2xl leading-relaxed">
              Every piece of website content, image path, brand logo, social media link, section visibility toggle, product, blog post, and quote is persisted in SQL—with 1-click MySQL (.sql) export ready for Hostinger hPanel phpMyAdmin.
            </p>
          </div>

          {/* Quick Action Buttons */}
          <div className="flex flex-wrap items-center gap-2.5">
            <button
              onClick={fetchStats}
              disabled={loading}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-white/10 hover:bg-white/20 text-white rounded-lg text-xs font-semibold transition cursor-pointer"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
              <span>Refresh</span>
            </button>
            <button
              onClick={handleCreateBackup}
              disabled={creatingBackup}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-white/10 hover:bg-white/20 text-white rounded-lg text-xs font-semibold transition cursor-pointer"
            >
              <FolderDown className="w-3.5 h-3.5 text-[#A2DF58]" />
              <span>{creatingBackup ? 'Saving...' : 'SSD Snapshot'}</span>
            </button>
            <button
              onClick={() =>
                triggerAuthenticatedDownload(
                  '/api/database/export-mysql',
                  'richmount-hostinger-mysql.sql',
                  setDownloadingMysql,
                  'MySQL Export Ready'
                )
              }
              disabled={downloadingMysql}
              className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#007832] hover:bg-[#006128] text-white rounded-lg text-xs font-semibold transition cursor-pointer"
            >
              <FileCode className="w-3.5 h-3.5 text-[#A2DF58]" />
              <span>{downloadingMysql ? 'Exporting...' : 'Export MySQL (.sql)'}</span>
            </button>
            <button
              onClick={() =>
                triggerAuthenticatedDownload(
                  '/api/database/download',
                  'richmount-backup.sqlite',
                  setDownloadingSqlite,
                  'SQLite Backup Downloaded'
                )
              }
              disabled={downloadingSqlite}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-[#23392A] hover:bg-[#2E4A37] text-white rounded-lg text-xs font-semibold transition cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              <span>{downloadingSqlite ? 'Downloading...' : 'Download .sqlite'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Hostinger Shared Business Plan Spec Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-xl border border-[#E4EBE5]">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#5A6E60]">Hosting Plan</span>
            <Server className="w-4 h-4 text-[#007832]" />
          </div>
          <div className="text-lg font-bold text-[#142419]">Shared Business</div>
          <div className="text-xs text-[#5A6E60] mt-1">Hostinger LiteSpeed + Node.js</div>
          <div className="mt-3 text-xs font-mono text-[#007832] tabular-nums">
            RSS: {healthInfo?.system?.processRssMb || 48} MB · Port 3000
          </div>
        </div>

        <div className="bg-white p-5 rounded-xl border border-[#E4EBE5]">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#5A6E60]">SQL Engine</span>
            <Database className="w-4 h-4 text-[#007832]" />
          </div>
          <div className="text-lg font-bold text-[#142419]">SQLite + MySQL</div>
          <div className="text-xs text-[#5A6E60] mt-1">Unlimited MySQL / MariaDB Export</div>
          <div className="mt-3 text-xs font-mono text-[#007832] tabular-nums">
            {dbStats?.totalRecords ?? 0} total SQL rows
          </div>
        </div>

        <div className="bg-white p-5 rounded-xl border border-[#E4EBE5]">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#5A6E60]">Storage</span>
            <HardDrive className="w-4 h-4 text-[#007832]" />
          </div>
          <div className="text-lg font-bold text-[#142419]">NVMe SSD</div>
          <div className="text-xs text-[#5A6E60] mt-1">Zero Hardcoded Content</div>
          <div className="mt-3 text-xs font-mono text-[#4B6353] tabular-nums">
            DB File Size: {dbStats?.fileSizeFormatted || '—'}
          </div>
        </div>

        <div className="bg-white p-5 rounded-xl border border-[#E4EBE5]">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#5A6E60]">Backups & Edge</span>
            <ShieldCheck className="w-4 h-4 text-[#007832]" />
          </div>
          <div className="text-lg font-bold text-[#142419]">Daily Backups</div>
          <div className="text-xs text-[#5A6E60] mt-1">Free CDN + SSL + .htaccess SPA</div>
          <div className="mt-3 text-xs font-mono text-[#007832] tabular-nums">
            {dbStats?.backupsCount ?? 0} SSD snapshot(s)
          </div>
        </div>
      </div>

      {/* Hostinger Shared Business Deployment Checklist */}
      <div className="bg-white rounded-xl border border-[#E4EBE5] p-5">
        <div className="flex items-center gap-2 mb-3">
          <Globe className="w-4 h-4 text-[#007832]" />
          <h2 className="text-sm font-bold text-[#142419]">
            Deploying on Hostinger Shared Business Plan (hPanel)
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs text-[#4B6353]">
          <div className="p-3.5 rounded-lg bg-[#FAFDFB] border border-[#E4EBE5]">
            <p className="font-bold text-[#142419] mb-1">1. Import SQL into phpMyAdmin</p>
            <p className="leading-relaxed">
              Click <strong>Export MySQL (.sql)</strong> above, open Hostinger hPanel → <em>Databases → phpMyAdmin</em>, and import the file to populate every table (products, categories, logo, social links, visibility, blog, quotes) in utf8mb4 InnoDB.
            </p>
          </div>
          <div className="p-3.5 rounded-lg bg-[#FAFDFB] border border-[#E4EBE5]">
            <p className="font-bold text-[#142419] mb-1">2. Configure Environment Variables</p>
            <p className="leading-relaxed">
              Set <code className="text-[#142419]">ADMIN_USERNAME</code>, <code className="text-[#142419]">ADMIN_PASSWORD</code>, and your Hostinger <code className="text-[#142419]">MYSQL_*</code> credentials (templates included in <code className="text-[#142419]">.env.example</code>).
            </p>
          </div>
          <div className="p-3.5 rounded-lg bg-[#FAFDFB] border border-[#E4EBE5]">
            <p className="font-bold text-[#142419] mb-1">3. LiteSpeed SPA Routing Included</p>
            <p className="leading-relaxed">
              <code className="text-[#142419]">public/.htaccess</code> is bundled in the build output with SPA rewrites and CDN-friendly asset caching headers for Hostinger Shared Business.
            </p>
          </div>
        </div>
      </div>

      {/* Database Tables & Record Distribution */}
      <div className="bg-white rounded-xl border border-[#E4EBE5] overflow-hidden">
        <div className="p-5 border-b border-[#E4EBE5] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-[#EDF7F0] flex items-center justify-center text-[#007832]">
              <Database className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-sm font-bold text-[#142419]">Live SQL Tables & Record Counts</h2>
              <p className="text-xs text-[#5A6E60]">Click any table to preview its stored SQL records below</p>
            </div>
          </div>

          <div className="text-xs font-mono text-[#4B6353] tabular-nums">
            Total Records: <strong className="text-[#142419]">{dbStats?.totalRecords ?? 0}</strong>
          </div>
        </div>

        <div className="p-5 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
          {dbStats?.tableStats ? (
            Object.entries(dbStats.tableStats).map(([table, count]) => (
              <button
                key={table}
                type="button"
                className="text-left p-3.5 rounded-lg border border-[#E4EBE5] hover:border-[#007832] bg-[#FAFDFB] transition group cursor-pointer"
                onClick={() => {
                  const q = `SELECT * FROM ${table} LIMIT 5;`;
                  setSqlQuery(q);
                  handleRunQuery(q);
                }}
              >
                <div className="flex items-center justify-between gap-1">
                  <span className="text-[11px] font-mono text-[#4B6353] truncate">{table}</span>
                  <ExternalLink className="w-3 h-3 text-[#8DA194] group-hover:text-[#007832] shrink-0" />
                </div>
                <div className="text-xl font-bold text-[#142419] mt-1.5 tabular-nums">
                  {Number(count)}
                </div>
                <div className="text-[10px] text-[#6B7F71] mt-0.5">SQL rows</div>
              </button>
            ))
          ) : (
            <div className="col-span-full py-8 text-center text-xs text-[#5A6E60]">
              Loading SQL table statistics...
            </div>
          )}
        </div>
      </div>

      {/* Read-Only SQL Diagnostic Console */}
      <div className="bg-[#142419] rounded-xl border border-[#243B2B] overflow-hidden text-white">
        <div className="p-4 bg-[#0E1A12] border-b border-[#243B2B] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <Terminal className="w-4 h-4 text-[#A2DF58]" />
            <span className="text-xs font-mono font-bold text-white">SQL Inspector Console</span>
            <span className="text-[10px] px-2 py-0.5 rounded bg-[#23392A] text-[#A2DF58] font-mono">
              Read-Only SELECT
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            {sampleQueries.map((sq, i) => (
              <button
                key={i}
                type="button"
                onClick={() => {
                  setSqlQuery(sq.sql);
                  handleRunQuery(sq.sql);
                }}
                className="text-[11px] px-2.5 py-1 rounded bg-[#1E3325] hover:bg-[#294532] text-[#DCE6DF] font-mono transition cursor-pointer"
              >
                {sq.label}
              </button>
            ))}
          </div>
        </div>

        <div className="p-4 space-y-4">
          <div className="relative">
            <textarea
              value={sqlQuery}
              onChange={(e) => setSqlQuery(e.target.value)}
              rows={3}
              placeholder="Enter a SELECT query (e.g. SELECT * FROM social_links;)"
              className="w-full bg-[#0E1A12] border border-[#243B2B] rounded-lg p-3 font-mono text-xs text-[#A2DF58] focus:outline-none focus:border-[#76BD1F] resize-y"
            />
            <button
              type="button"
              onClick={() => handleRunQuery()}
              disabled={runningQuery}
              className="absolute right-3 bottom-3.5 inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#007832] hover:bg-[#006128] text-white rounded-md text-xs font-semibold transition cursor-pointer"
            >
              <Play className={`w-3.5 h-3.5 ${runningQuery ? 'animate-spin' : ''}`} />
              <span>Run SELECT</span>
            </button>
          </div>

          {queryError && (
            <div className="p-3 rounded-lg bg-red-950/60 border border-red-800/80 text-red-200 text-xs font-mono flex items-start gap-2">
              <AlertCircle className="w-4 h-4 shrink-0 text-red-400 mt-0.5" />
              <span>{queryError}</span>
            </div>
          )}

          {queryResults && (
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs text-[#9BB0A1] font-mono">
                <span>Returned {queryResults.length} row(s)</span>
                <span>Password fields automatically redacted</span>
              </div>
              <div className="max-h-72 overflow-auto rounded-lg border border-[#243B2B] bg-[#0E1A12]">
                {queryResults.length > 0 ? (
                  <table className="w-full text-left text-xs font-mono">
                    <thead className="bg-[#182B1E] text-[#CBD7CE] border-b border-[#243B2B] sticky top-0">
                      <tr>
                        {Object.keys(queryResults[0]).map((key) => (
                          <th key={key} className="p-2.5 font-semibold text-[#9BB0A1] whitespace-nowrap">
                            {key}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#1C3022]">
                      {queryResults.map((row, idx) => (
                        <tr key={idx} className="hover:bg-[#182B1E]/60 transition">
                          {Object.values(row).map((val: any, cidx) => (
                            <td key={cidx} className="p-2.5 text-[#E8F0EA] max-w-xs truncate">
                              {typeof val === 'object' && val !== null ? JSON.stringify(val) : String(val ?? '')}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                ) : (
                  <div className="p-6 text-center text-[#8DA194] font-mono">Empty set (0 rows returned)</div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
