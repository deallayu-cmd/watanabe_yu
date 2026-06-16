import sqlite3 from 'sqlite3';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const dbPath = path.resolve(__dirname, 'database.sqlite');
const db = new sqlite3.Database(dbPath);

db.serialize(() => {
  db.get(`SELECT id, content FROM sections WHERE type = 'membership'`, (err, section) => {
    if (err || !section) return console.error('Membership section not found');
    
    try {
      const content = JSON.parse(section.content);
      
      // Filter plans to only keep 'STEP UP支援'
      if (content.plans) {
        content.plans = content.plans.filter(p => p.title === 'STEP UP支援');
      }
      
      db.run(
        `UPDATE sections SET content = ? WHERE id = ?`,
        [JSON.stringify(content), section.id],
        (err) => {
          if (err) console.error(err);
          else console.log('Membership plans updated to only show STEP UP支援');
        }
      );
    } catch (e) {
      console.error('Error parsing JSON', e);
    }
  });
});
