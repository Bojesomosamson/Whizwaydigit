import express from 'express';
import compression from 'compression';
import path from 'path';
import fs from 'fs';
import crypto from 'crypto';
import dotenv from 'dotenv';
import { createServer as createViteServer } from 'vite';

dotenv.config();

const app = express();
const PORT = 3000;

app.use(compression({ threshold: 1024 }));
app.use((_req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  next();
});
app.use(express.json({ limit: '64kb' }));

interface AuditLead {
  id: string;
  createdAt: string;
  name: string;
  email: string;
  whatsapp: string;
  storeUrl: string;
  biggestProblem: string;
}

const DATA_DIR = path.resolve(process.cwd(), 'data');
const LEADS_FILE = path.resolve(DATA_DIR, 'audit-leads.json');
const inMemoryLeads: AuditLead[] = [];

function isSafeStoragePath(targetPath: string, baseDir: string): boolean {
  return targetPath.startsWith(baseDir + path.sep);
}

async function readLeadsFromDisk(): Promise<AuditLead[]> {
  if (!isSafeStoragePath(LEADS_FILE, DATA_DIR)) {
    return [...inMemoryLeads];
  }
  try {
    const raw = await fs.promises.readFile(LEADS_FILE, 'utf8');
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [...inMemoryLeads];
  } catch {
    return [...inMemoryLeads];
  }
}

async function saveLead(lead: AuditLead): Promise<void> {
  inMemoryLeads.unshift(lead);
  if (inMemoryLeads.length > 500) {
    inMemoryLeads.length = 500;
  }

  if (!isSafeStoragePath(LEADS_FILE, DATA_DIR)) {
    return;
  }

  try {
    await fs.promises.mkdir(DATA_DIR, { recursive: true });
    const existing = await readLeadsFromDisk();
    const withoutDup = existing.filter((item) => item.id !== lead.id);
    const updated = [lead, ...withoutDup].slice(0, 500);
    await fs.promises.writeFile(LEADS_FILE, JSON.stringify(updated, null, 2), 'utf8');
  } catch (err) {
    console.warn('Could not persist audit lead to disk:', err);
  }
}

function sanitizeSlugParam(rawSlug: unknown): string {
  const cleaned = String(rawSlug || '')
    .trim()
    .replace(/[^a-zA-Z0-9-_]/g, '');
  return encodeURIComponent(cleaned);
}

function isValidAdminBearer(authHeader: string | undefined): { ok: boolean; status: number; error?: string } {
  const configuredKey = process.env.ADMIN_API_KEY?.trim();
  if (!configuredKey) {
    return { ok: false, status: 503, error: 'Admin access is not configured on the server.' };
  }
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return { ok: false, status: 401, error: 'Unauthorized' };
  }
  const token = authHeader.slice('Bearer '.length).trim();
  const expectedDigest = crypto.createHash('sha256').update(configuredKey).digest();
  const actualDigest = crypto.createHash('sha256').update(token).digest();
  if (!crypto.timingSafeEqual(expectedDigest, actualDigest)) {
    return { ok: false, status: 401, error: 'Unauthorized' };
  }
  return { ok: true, status: 200 };
}

// 301 Permanent Redirects for Legacy URLs
app.get('/portfolio', (_req, res) => {
  res.redirect(301, '/work');
});
app.get('/portfolio/:slug', (req, res) => {
  const slug = sanitizeSlugParam(req.params.slug);
  res.redirect(301, slug ? `/work/${slug}` : '/work');
});
app.get('/case-studies', (_req, res) => {
  res.redirect(301, '/work');
});
app.get('/case-studies/:slug', (req, res) => {
  const slug = sanitizeSlugParam(req.params.slug);
  res.redirect(301, slug ? `/work/${slug}` : '/work');
});
app.get('/insights', (_req, res) => {
  res.redirect(301, '/blog');
});
app.get('/insights/:slug', (req, res) => {
  const slug = sanitizeSlugParam(req.params.slug);
  res.redirect(301, slug ? `/blog/${slug}` : '/blog');
});
app.get(['/book-a-call', '/contact'], (_req, res) => {
  res.redirect(301, '/book');
});
app.get(['/pricing', '/services/*'], (_req, res) => {
  res.redirect(301, '/services');
});
app.get(['/faq', '/resources'], (_req, res) => {
  res.redirect(301, '/');
});

// Store audit & booking request submission endpoint
app.post('/api/audit-request', async (req, res) => {
  try {
    const body = req.body;
    if (!body || typeof body !== 'object' || Array.isArray(body)) {
      res.status(400).json({ error: 'Invalid request payload.' });
      return;
    }

    const honeypot = typeof body.honeypot === 'string' ? body.honeypot.trim() : '';
    if (honeypot !== '') {
      // Silently ignore bot submissions
      res.status(200).json({ ok: true });
      return;
    }

    const name = typeof body.name === 'string' ? body.name.trim() : '';
    const email = typeof body.email === 'string' ? body.email.trim() : '';
    const whatsapp = typeof body.whatsapp === 'string' ? body.whatsapp.trim() : '';
    const storeUrl = typeof body.storeUrl === 'string' ? body.storeUrl.trim() : '';
    const biggestProblem = typeof body.biggestProblem === 'string' ? body.biggestProblem.trim() : '';

    if (!name || name.length > 120) {
      res.status(400).json({ error: 'Please enter your name (max 120 characters).' });
      return;
    }
    if (!email || email.length > 180 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      res.status(400).json({ error: 'Please enter a valid email address.' });
      return;
    }
    if (!biggestProblem || biggestProblem.length > 2000) {
      res.status(400).json({ error: 'Please describe the problem you want to fix on your Shopify store.' });
      return;
    }
    if (whatsapp.length > 40) {
      res.status(400).json({ error: 'WhatsApp number is too long.' });
      return;
    }
    if (storeUrl.length > 250 || /^(javascript|data|vbscript):/i.test(storeUrl)) {
      res.status(400).json({ error: 'Please enter a valid Shopify store URL.' });
      return;
    }

    const lead: AuditLead = {
      id: `lead_${crypto.randomUUID()}`,
      createdAt: new Date().toISOString(),
      name,
      email,
      whatsapp,
      storeUrl,
      biggestProblem,
    };

    await saveLead(lead);

    res.status(201).json({ ok: true, id: lead.id });
  } catch (error) {
    console.error('Error handling /api/audit-request:', error);
    res.status(500).json({ error: 'Could not save your request right now. Please message me on WhatsApp.' });
  }
});

// Protected admin endpoint to review saved audit leads
app.get('/api/audit-requests', async (req, res) => {
  const authCheck = isValidAdminBearer(req.headers.authorization);
  if (!authCheck.ok) {
    res.status(authCheck.status).json({ error: authCheck.error });
    return;
  }

  const leads = await readLeadsFromDisk();
  res.json({ ok: true, count: leads.length, leads });
});

async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(
      express.static(distPath, {
        setHeaders: (res, filePath) => {
          if (filePath.includes(`${path.sep}assets${path.sep}`)) {
            res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
          } else if (/\.(xml|txt)$/i.test(filePath)) {
            res.setHeader('Cache-Control', 'public, max-age=3600');
          } else if (filePath.endsWith('index.html')) {
            res.setHeader('Cache-Control', 'no-cache');
          }
        },
      })
    );
    app.get('*', (req, res) => {
      res.setHeader('Cache-Control', 'no-cache');
      const cleanRel = req.path.replace(/^\/+|\/+$/g, '');
      if (cleanRel) {
        const candidate = path.resolve(distPath, cleanRel, 'index.html');
        if (isSafeStoragePath(candidate, distPath) && fs.existsSync(candidate)) {
          res.sendFile(candidate);
          return;
        }
      }
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
