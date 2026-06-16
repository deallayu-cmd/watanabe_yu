import sqlite3 from 'sqlite3';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const dbPath = path.resolve(__dirname, 'database.sqlite');
const db = new sqlite3.Database(dbPath);

const newServices = [
  {
    title: "里山事業",
    desc: "地域資源を活用し、新たな交流や体験の場をつくります。\n・耕作放棄地の活用\n・遊歩道づくり\n・空き家の活用",
    img: "https://images.unsplash.com/photo-1511497584788-876760111969?q=80&w=2000&auto=format&fit=crop",
    iconName: "Leaf"
  },
  {
    title: "ドローン事業",
    desc: "ドローンの資格取得から、取得後の仕事づくりまでを支援します。\n・個別指導によるライセンス取得講座\n・ライセンス取得後のビジネスマッチング\n・ドローンイベントの開催",
    img: "https://images.unsplash.com/photo-1508614589041-895b88991e3e?q=80&w=2000&auto=format&fit=crop",
    iconName: "Cpu"
  },
  {
    title: "STEP UP支援事業",
    desc: "一人ひとりの悩みや挑戦に寄り添い、次の一歩を支援します。\n・悩み相談\n・ヒューマンサポート\n・ビジネス・トライアル",
    img: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=2000&auto=format&fit=crop",
    iconName: "Users"
  },
  {
    title: "コーティング事業",
    desc: "自社開発のコーティング素材を活用し、車や空間を快適に保つサービスを提供します。\n・カーコーティング・車両メンテナンス\n・空間バリア・コーティング\n・自社開発のコーティング素材",
    img: "/coting.png",
    iconName: "Car"
  }
];

db.serialize(() => {
  db.get(`SELECT id, content FROM sections WHERE type = 'services'`, (err, section) => {
    if (err || !section) return console.error('Services section not found');
    
    try {
      const content = JSON.parse(section.content);
      content.items = newServices;
      
      db.run(
        `UPDATE sections SET content = ? WHERE id = ?`,
        [JSON.stringify(content), section.id],
        (err) => {
          if (err) console.error(err);
          else console.log('Services updated successfully to 4 items.');
        }
      );
    } catch (e) {
      console.error('Error parsing JSON', e);
    }
  });
});
