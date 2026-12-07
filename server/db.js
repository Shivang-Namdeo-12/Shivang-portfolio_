import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { DatabaseSync } from 'node:sqlite';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const dataDir = process.env.DATA_DIR
  ? path.resolve(process.env.DATA_DIR)
  : path.join(__dirname, 'data');

if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true });
}

const dbPath = path.join(dataDir, 'portfolio.db');
const db = new DatabaseSync(dbPath);

db.exec(`
  PRAGMA journal_mode = WAL;
  CREATE TABLE IF NOT EXISTS inquiries (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    visitor_role TEXT NOT NULL,
    company TEXT DEFAULT '',
    message TEXT NOT NULL,
    status TEXT NOT NULL DEFAULT 'new',
    created_at TEXT NOT NULL DEFAULT (datetime('now'))
  );
`);

const insertStmt = db.prepare(`
  INSERT INTO inquiries (name, email, visitor_role, company, message)
  VALUES (?, ?, ?, ?, ?)
`);

const listStmt = db.prepare(`
  SELECT id, name, email, visitor_role AS visitorRole, company, message, status, created_at AS createdAt
  FROM inquiries
  ORDER BY id DESC
  LIMIT 100
`);

const countStmt = db.prepare(`SELECT COUNT(*) AS count FROM inquiries`);

const updateStatusStmt = db.prepare(`
  UPDATE inquiries
  SET status = ?
  WHERE id = ?
`);

const deleteStmt = db.prepare(`DELETE FROM inquiries WHERE id = ?`);

export function createInquiry({ name, email, visitorRole, company = '', message }) {
  const result = insertStmt.run(
    name.trim(),
    email.trim(),
    visitorRole.trim(),
    company.trim(),
    message.trim()
  );
  const row = db
    .prepare(
      `SELECT id, name, email, visitor_role AS visitorRole, company, message, status, created_at AS createdAt
       FROM inquiries WHERE id = ?`
    )
    .get(result.lastInsertRowid);
  return row;
}

export function listInquiries() {
  return listStmt.all();
}

export function getInquiryStats() {
  const row = countStmt.get();
  return { total: row?.count ?? 0, dbPath };
}

export function updateInquiryStatus(id, status) {
  const info = updateStatusStmt.run(status, id);
  return info.changes > 0;
}

export function deleteInquiry(id) {
  const info = deleteStmt.run(id);
  return info.changes > 0;
}
