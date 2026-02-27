import Database from 'better-sqlite3';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const dbPath = path.resolve(__dirname, '../../database.sqlite');
export const db = new Database(dbPath);

export function setupDb() {
  db.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id TEXT PRIMARY KEY,
      email TEXT UNIQUE,
      password_hash TEXT,
      name TEXT
    );

    CREATE TABLE IF NOT EXISTS diseases (
      id TEXT PRIMARY KEY,
      name TEXT,
      affected_crops TEXT,
      symptoms TEXT,
      causes TEXT,
      treatments TEXT,
      prevention TEXT
    );
  `);

  // Seed diseases if empty
  const count = db.prepare('SELECT COUNT(*) as count FROM diseases').get() as { count: number };
  if (count.count === 0) {
    const insert = db.prepare(`
      INSERT INTO diseases (id, name, affected_crops, symptoms, causes, treatments, prevention)
      VALUES (?, ?, ?, ?, ?, ?, ?)
    `);
    
    insert.run(
      '1',
      'Late Blight',
      'Potato, Tomato',
      'Dark, water-soaked spots on leaves, white fungal growth on undersides.',
      'Phytophthora infestans (Oomycete)',
      JSON.stringify({
        chemicals: ['Chlorothalonil', 'Mancozeb'],
        quantity: '2-3 lbs per acre',
        instructions: 'Apply every 7-10 days when conditions favor disease.'
      }),
      JSON.stringify(['Use certified disease-free seed', 'Destroy cull piles', 'Ensure good drainage'])
    );

    insert.run(
      '2',
      'Powdery Mildew',
      'Wheat, Barley, Grapes, Apples',
      'White to gray powdery spots on leaves and stems.',
      'Various species of fungi (e.g., Blumeria graminis)',
      JSON.stringify({
        chemicals: ['Sulfur', 'Myclobutanil', 'Potassium Bicarbonate'],
        quantity: 'Follow specific product label (e.g., 2-4 lbs sulfur per acre)',
        instructions: 'Apply at first sign of disease, repeat every 7-14 days.'
      }),
      JSON.stringify(['Plant resistant varieties', 'Ensure good air circulation', 'Avoid excessive nitrogen fertilizer'])
    );

    insert.run(
      '3',
      'Apple Scab',
      'Apple, Crabapple',
      'Olive-green to black velvety spots on leaves and fruit.',
      'Venturia inaequalis (Fungus)',
      JSON.stringify({
        chemicals: ['Captan', 'Mancozeb', 'Myclobutanil'],
        quantity: '1.5-2 lbs per 100 gallons of water',
        instructions: 'Apply from green tip stage through early summer.'
      }),
      JSON.stringify(['Rake and destroy fallen leaves', 'Prune trees to open canopy', 'Plant resistant varieties'])
    );
  }
}
