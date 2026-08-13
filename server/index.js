import express from 'express';
import cors from 'cors';
import path from 'path';
import { fileURLToPath } from 'url';
import db from './db.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json({ limit: '10mb' }));

// Serve static frontend files
app.use(express.static(path.join(__dirname, '../public')));

// Get all Builder Classes
app.get('/api/badges/classes', (req, me) => {
  try {
    const classes = db.prepare('SELECT * FROM builder_classes').all();
    me.json({ success: true, classes });
  } catch (error) {
    me.status(500).json({ success: false, error: error.message });
  }
});

// Generate / Assign Builder Class and record in DB
app.post('/api/badges/generate', (req, res) => {
  try {
    const { name, techStack } = req.body;
    if (!name || !techStack) {
      return res.status(400).json({ success: false, error: 'Name and Tech Stack are required.' });
    }

    // Fetch all builder classes from relational table
    const classes = db.prepare('SELECT * FROM builder_classes').all();
    if (!classes || classes.length === 0) {
      return res.status(500).json({ success: false, error: 'No builder classes available.' });
    }

    // Randomize assigned builder class
    const assignedClass = classes[Math.floor(Math.random() * classes.length)];

    // Insert record into relational 'badges' table
    const insertStmt = db.prepare(
      'INSERT INTO badges (user_name, tech_stack, builder_class_id) VALUES (?, ?, ?)'
    );
    const result = insertStmt.run(name.trim(), techStack.trim(), assignedClass.id);
    const badgeId = result.lastInsertRowid;

    // Generate unique serial number (e.g. HHG-2026-0042)
    const serialNumber = `HHG-2026-${String(badgeId).padStart(4, '0')}`;

    return res.json({
      success: true,
      badge: {
        id: badgeId,
        userName: name.trim(),
        techStack: techStack.trim(),
        serialNumber,
        builderClass: {
          id: assignedClass.id,
          title: assignedClass.title,
          description: assignedClass.description,
          icon: assignedClass.icon,
          color: assignedClass.badge_color
        },
        timestamp: new Date().toISOString()
      }
    });
  } catch (error) {
    console.error('Error generating badge:', error);
    return res.status(500).json({ success: false, error: error.message });
  }
});

// Get Wall of Fame gallery
app.get('/api/badges/gallery', (req, res) => {
  try {
    const gallery = db.prepare(`
      SELECT b.id, b.user_name, b.tech_stack, b.created_at,
             c.title as class_title, c.icon as class_icon, c.badge_color as class_color
      FROM badges b
      JOIN builder_classes c ON b.builder_class_id = c.id
      ORDER BY b.id DESC
      LIMIT 12
    `).all();

    res.json({ success: true, gallery });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Fallback to index.html for SPA routing
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, '../public/index.html'));
});

app.listen(PORT, () => {
  console.log(`🚀 HH Goa 2026 Generator server running on http://localhost:${PORT}`);
});
