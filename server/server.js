import express from 'express';
import cors from 'cors';
import multer from 'multer';
import jwt from 'jsonwebtoken';
import path from 'path';
import { fileURLToPath } from 'url';
import db from './database.js';
import fs from 'fs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.use(cors());
app.use(express.json());

// Set up static folder for uploads
const uploadDir = path.join(__dirname, '../public/uploads');
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, uploadDir),
  filename: (req, file, cb) => cb(null, Date.now() + path.extname(file.originalname))
});
const upload = multer({ storage });

const SECRET_KEY = 'cordias-secret-key-2026';

// Middleware for JWT verification
const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];
  if (token == null) return res.sendStatus(401);

  jwt.verify(token, SECRET_KEY, (err, user) => {
    if (err) return res.sendStatus(403);
    req.user = user;
    next();
  });
};

// Admin Login
app.post('/api/login', (req, res) => {
  const { username, password } = req.body;
  if (username === 'admin' && password === 'cordias7241') {
    const token = jwt.sign({ username }, SECRET_KEY, { expiresIn: '24h' });
    res.json({ token });
  } else {
    res.status(401).json({ error: 'Invalid credentials' });
  }
});

app.get('/api/verify', authenticateToken, (req, res) => {
  res.json({ valid: true });
});

// Get Page Content
app.get('/api/pages/:slug', (req, res) => {
  const { slug } = req.params;
  
  db.get('SELECT * FROM pages WHERE slug = ?', [slug], (err, page) => {
    if (err || !page) return res.status(404).json({ error: 'Page not found' });

    db.all('SELECT * FROM sections WHERE page_id = ? ORDER BY sort_order ASC', [page.id], (err, sections) => {
      if (err) return res.status(500).json({ error: err.message });
      
      const promises = sections.map(section => {
        return new Promise((resolve) => {
          db.all('SELECT * FROM items WHERE section_id = ? ORDER BY sort_order ASC', [section.id], (err, items) => {
            section.items = items || [];
            if (section.content) section.content = JSON.parse(section.content);
            resolve(section);
          });
        });
      });

      Promise.all(promises).then(completedSections => {
        res.json({ ...page, sections: completedSections });
      });
    });
  });
});

// Admin API: Update Section
app.put('/api/admin/sections/:id', authenticateToken, (req, res) => {
  const { id } = req.params;
  const { content, is_visible, sort_order } = req.body;
  const contentStr = content ? JSON.stringify(content) : null;
  
  db.run(
    'UPDATE sections SET content = ?, is_visible = ?, sort_order = ? WHERE id = ?',
    [contentStr, is_visible, sort_order, id],
    function(err) {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ success: true, changes: this.changes });
    }
  );
});

// Admin API: Create Section
app.post('/api/admin/sections', authenticateToken, (req, res) => {
  const { page_id, type, sort_order, content } = req.body;
  const contentStr = content ? JSON.stringify(content) : null;
  
  db.run(
    'INSERT INTO sections (page_id, type, sort_order, is_visible, content) VALUES (?, ?, ?, 1, ?)',
    [page_id, type, sort_order, contentStr],
    function(err) {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ id: this.lastID });
    }
  );
});

// Admin API: Delete Section
app.delete('/api/admin/sections/:id', authenticateToken, (req, res) => {
  const { id } = req.params;
  // Delete items first
  db.run('DELETE FROM items WHERE section_id = ?', [id], () => {
    db.run('DELETE FROM sections WHERE id = ?', [id], function(err) {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ success: true, changes: this.changes });
    });
  });
});

// Admin API: Create/Update Item
app.post('/api/admin/items', authenticateToken, (req, res) => {
  const { id, section_id, title, description, image_url, icon, sort_order, metadata } = req.body;
  const metaStr = metadata ? JSON.stringify(metadata) : null;
  
  if (id) {
    db.run(
      'UPDATE items SET title=?, description=?, image_url=?, icon=?, sort_order=?, metadata=? WHERE id=?',
      [title, description, image_url, icon, sort_order, metaStr, id],
      function(err) {
        if (err) return res.status(500).json({ error: err.message });
        res.json({ success: true });
      }
    );
  } else {
    db.run(
      'INSERT INTO items (section_id, title, description, image_url, icon, sort_order, metadata) VALUES (?, ?, ?, ?, ?, ?, ?)',
      [section_id, title, description, image_url, icon, sort_order, metaStr],
      function(err) {
        if (err) return res.status(500).json({ error: err.message });
        res.json({ id: this.lastID });
      }
    );
  }
});

// Admin API: Delete Item
app.delete('/api/admin/items/:id', authenticateToken, (req, res) => {
  db.run('DELETE FROM items WHERE id = ?', [req.params.id], function(err) {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ success: true });
  });
});

// Upload Image
app.post('/api/admin/upload', authenticateToken, upload.single('image'), (req, res) => {
  if (!req.file) return res.status(400).json({ error: 'No file uploaded' });
  const fileUrl = '/uploads/' + req.file.filename;
  res.json({ url: fileUrl });
});

const PORT = 3002;
app.listen(PORT, () => {
  console.log('Backend server running on http://localhost:' + PORT);
});
