import express from 'express';
import { db } from '../db.js';

const router = express.Router();

router.get('/search', (req, res) => {
  const { q } = req.query;
  if (!q || typeof q !== 'string') return res.json({ result: null });
  
  try {
    // Simple search for the disease name
    const disease = db.prepare('SELECT * FROM diseases WHERE name LIKE ?').get(`%${q}%`) as any;
    if (disease) {
      res.json({
        result: {
          ...disease,
          treatments: JSON.parse(disease.treatments),
          prevention: JSON.parse(disease.prevention)
        }
      });
    } else {
      res.json({ result: null });
    }
  } catch (e) {
    console.error('Disease search error:', e);
    res.status(500).json({ error: 'Server error' });
  }
});

export default router;
