import sqlite3 from 'sqlite3';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const dbPath = path.resolve(__dirname, 'database.sqlite');
const db = new sqlite3.Database(dbPath);

// Initialize Database Schema
db.serialize(() => {
  // Pages
  db.run(`
    CREATE TABLE IF NOT EXISTS pages (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      slug TEXT UNIQUE,
      title TEXT
    )
  `);

  // Sections
  db.run(`
    CREATE TABLE IF NOT EXISTS sections (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      page_id INTEGER,
      type TEXT, -- 'hero', 'about', 'services', 'strengths', 'membership', 'company', 'contact', 'banner'
      sort_order INTEGER,
      is_visible INTEGER DEFAULT 1,
      content TEXT, -- JSON string for arbitrary text/settings
      FOREIGN KEY (page_id) REFERENCES pages(id)
    )
  `);

  // Section Items (e.g. Service Cards, Strength Items)
  db.run(`
    CREATE TABLE IF NOT EXISTS items (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      section_id INTEGER,
      title TEXT,
      description TEXT,
      image_url TEXT,
      icon TEXT,
      sort_order INTEGER,
      metadata TEXT, -- JSON string for extra fields like price, features array
      FOREIGN KEY (section_id) REFERENCES sections(id)
    )
  `);
});

export default db;
