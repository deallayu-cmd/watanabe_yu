import sqlite3 from 'sqlite3';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const dbPath = path.resolve(__dirname, 'database.sqlite');
const db = new sqlite3.Database(dbPath);

const defaultSections = [
  {
    type: 'hero',
    sort_order: 10,
    content: {
      title: "新しい価値を創造する\n共創の拠点",
      subtitle: "一般社団法人コーディアス・コーポレーティブ",
      bgImage: "https://images.unsplash.com/photo-1473448912268-2022ce9509d8?q=80&w=2041&auto=format&fit=crop"
    }
  },
  {
    type: 'about',
    sort_order: 20,
    content: {
      heading: "About Us",
      title: "理念とビジョン",
      subtitle: "心からの・・・\n人とひとの繋がり",
      description: "会員様が主役になり、新しいビジネスに挑戦する\nわたしたちはそんな方々を応援しています。"
    }
  },
  {
    type: 'services',
    sort_order: 30,
    content: {
      heading: "Core Services",
      title: "事業案内",
      subtitle: "会員事業とコーティング・サービス",
      linkUrl: "https://docs.google.com/forms/d/e/1FAIpQLScI_lJlyRhmI0pZbG3t_X-Et3u3D_2dDr6ONtUKeMDmqw-iVQ/viewform?usp=sharing&ouid=114321986410928329798",
      linkText: "入会申し込み"
    }
  },
  {
    type: 'strengths',
    sort_order: 40,
    content: {
      heading: "Our Strengths",
      title: "当団体の強み",
      subtitle: "地域と全国を結ぶ、確かなネットワークと実績"
    }
  },
  {
    type: 'membership',
    sort_order: 50,
    content: {
      heading: "Membership",
      title: "会員制度のご案内",
      description: "コーディアス・コーポレーティブでは、私たちの理念に賛同し、\n共に持続可能な未来を創るパートナー（会員）を募集しています。"
    }
  },
  {
    type: 'company',
    sort_order: 60,
    content: {
      heading: "Company",
      title: "法人案内",
      companyName: "一般社団法人コーディアス・コーポレーティブ",
      director: "横井一樹",
      established: "2026年2月6日",
      address: "〒410-0007 静岡県沼津市西沢田 724-1",
      email: "info@cordias.com",
      mapUrl: "https://maps.google.com/maps?q=静岡県沼津市西沢田724-1&t=&z=15&ie=UTF8&iwloc=&output=embed"
    }
  }
];

db.serialize(() => {
  // Ensure 'home' page exists
  db.run(`INSERT OR IGNORE INTO pages (slug, title) VALUES ('home', 'トップページ')`);

  db.get(`SELECT id FROM pages WHERE slug = 'home'`, (err, page) => {
    if (err || !page) return console.error('Failed to get page', err);
    
    const pageId = page.id;
    
    // Check if sections exist
    db.get(`SELECT COUNT(*) as count FROM sections WHERE page_id = ?`, [pageId], (err, row) => {
      if (err) return console.error(err);
      
      // If we only have announcement or no sections, let's seed the missing ones.
      // Actually, let's just insert all if they don't exist by type.
      defaultSections.forEach(sec => {
        db.get(`SELECT id FROM sections WHERE page_id = ? AND type = ?`, [pageId, sec.type], (err, existing) => {
          if (!existing) {
            db.run(
              `INSERT INTO sections (page_id, type, sort_order, is_visible, content) VALUES (?, ?, ?, 1, ?)`,
              [pageId, sec.type, sec.sort_order, JSON.stringify(sec.content)],
              (err) => {
                if (err) console.error(err);
                else console.log(`Inserted ${sec.type} section`);
              }
            );
          } else {
            console.log(`${sec.type} section already exists`);
          }
        });
      });
    });
  });
});
