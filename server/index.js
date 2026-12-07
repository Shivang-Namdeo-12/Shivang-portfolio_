import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import express from 'express';
import cors from 'cors';
import {
  createInquiry,
  deleteInquiry,
  listInquiries,
  updateInquiryStatus,
} from './db.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const distDir = path.join(rootDir, 'dist');

const app = express();
const PORT = Number(process.env.PORT || 3001);
const ADMIN_KEY = process.env.PORTFOLIO_ADMIN_KEY || 'shivang-2026';

app.use(cors());
app.use(express.json({ limit: '100kb' }));

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function keysMatch(provided, expected) {
  if (typeof provided !== 'string' || !provided) return false;
  const a = Buffer.from(provided, 'utf8');
  const b = Buffer.from(expected, 'utf8');
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}

app.get('/api/health', (_req, res) => {
  res.json({
    ok: true,
    service: 'shivang-portfolio-api',
    database: 'sqlite',
    timestamp: new Date().toISOString(),
  });
});

// Public endpoint: sender submits a message, receives confirmation only (no inbox access)
app.post('/api/contact', (req, res) => {
  const { name, email, visitorRole, company = '', message } = req.body ?? {};

  const errors = {};
  if (!name || typeof name !== 'string' || name.trim().length < 2) {
    errors.name = 'Please enter your name (at least 2 characters).';
  }
  if (!email || typeof email !== 'string' || !EMAIL_RE.test(email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }
  if (!visitorRole || typeof visitorRole !== 'string' || visitorRole.trim().length < 2) {
    errors.visitorRole = 'Please select who you are.';
  }
  if (!message || typeof message !== 'string' || message.trim().length < 8) {
    errors.message = 'Please include a short message (at least 8 characters).';
  }

  if (Object.keys(errors).length > 0) {
    return res.status(400).json({ ok: false, errors });
  }

  try {
    const inquiry = createInquiry({ name, email, visitorRole, company, message });
    return res.status(201).json({
      ok: true,
      message: 'Your message has been sent to Shivang.',
      senderName: inquiry.name,
    });
  } catch (err) {
    console.error('Failed to save inquiry:', err);
    return res.status(500).json({ ok: false, error: 'Could not save message.' });
  }
});

// Owner-only middleware: requires secret x-admin-key header
function requireAdmin(req, res, next) {
  const provided = req.headers['x-admin-key'];
  if (!keysMatch(provided, ADMIN_KEY)) {
    return res.status(401).json({ ok: false, error: 'Unauthorized. Invalid owner key.' });
  }
  next();
}

app.get('/api/inquiries', requireAdmin, (_req, res) => {
  const inquiries = listInquiries();
  res.json({ ok: true, inquiries });
});

app.patch('/api/inquiries/:id', requireAdmin, (req, res) => {
  const id = Number(req.params.id);
  const { status } = req.body ?? {};
  if (!Number.isInteger(id) || !['new', 'reviewed', 'replied'].includes(status)) {
    return res.status(400).json({ ok: false, error: 'Invalid id or status.' });
  }
  const updated = updateInquiryStatus(id, status);
  if (!updated) {
    return res.status(404).json({ ok: false, error: 'Inquiry not found.' });
  }
  res.json({ ok: true });
});

app.delete('/api/inquiries/:id', requireAdmin, (req, res) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id)) {
    return res.status(400).json({ ok: false, error: 'Invalid inquiry id.' });
  }
  const deleted = deleteInquiry(id);
  if (!deleted) {
    return res.status(404).json({ ok: false, error: 'Inquiry not found.' });
  }
  res.json({ ok: true });
});

if (fs.existsSync(distDir)) {
  app.use(express.static(distDir));
  app.get('/{*splat}', (req, res, next) => {
    if (req.path.startsWith('/api')) return next();
    res.sendFile(path.join(distDir, 'index.html'));
  });
}

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Portfolio API + SQLite listening on http://0.0.0.0:${PORT}`);
});
