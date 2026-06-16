import sqlite3 from 'sqlite3';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const dbPath = path.resolve(__dirname, 'database.sqlite');
const db = new sqlite3.Database(dbPath);

const sectionsData = [
  {
    type: 'hero',
    sort_order: 10,
    content: {
      title: "人とひとを繋ぐ拠点",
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
      description: "会員様が主役になり、新しいビジネスに挑戦する\nわたしたちはそんな方々を応援しています。",
      items: [
        { title: "1．耕作放棄地と里山", description: "耕作放棄地、空き家の再生\n森林浴に連なる里山づくりにより\n地域社会に新たな価値を生みす。" },
        { title: "2．技術と人材の融合", description: "ドローン、コーティング技術、人材支援など、\n多様な専門性を持つメンバーが協働し、地域課題を技術で解決する。" },
        { title: "3．地域とともに育つ経済モデルの創出", description: "地域の人々が参加し、学び、働き、\n地域全体が豊かになる仕組み をつくる。" }
      ]
    }
  },
  {
    type: 'services',
    sort_order: 30,
    content: {
      heading: "Core Services",
      title: "事業案内",
      subtitle: "会員事業とコーティング・サービス",
      items: [
        {
          title: "耕作放棄地の活用",
          desc: "有機農法で始める1区間からの米・野菜作り\n使われなくなった田んぼや畑を\n農業をやりたい個人や企業で活用できます。\n農機具、肥料無料貸出し",
          img: "https://images.unsplash.com/photo-1500937386664-56d1dfef3854?q=80&w=2070&auto=format&fit=crop",
          iconName: "Leaf"
        },
        {
          title: "ドローン事業",
          desc: "ライセンス習得後のビジネス・マッチング\n実践に必要な法令座学と実技の指導\n初めての方には、\n個別指導のライセンス習得講座",
          img: "https://images.unsplash.com/photo-1508614589041-895b88991e3e?q=80&w=2000&auto=format&fit=crop",
          iconName: "Cpu"
        },
        {
          title: "森林浴 / 里山事業",
          desc: "森林ウオーキングの先で\n森の中で木々を見上げ、森の中で寝る\n自然との調和、ストレスから開放\nそんなひとときの休憩地",
          img: "https://images.unsplash.com/photo-1511497584788-876760111969?q=80&w=2000&auto=format&fit=crop",
          iconName: "Leaf"
        },
        {
          title: "STEP UP支援",
          desc: "悩み相談\nヒューマン・サポート\nビジネス・トライアル",
          img: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=2000&auto=format&fit=crop",
          iconName: "Users"
        },
        {
          title: "経営コンサルタント",
          desc: "現場の組織マネジメント\nビジネス・コンサル、法務を\nそれぞれ年1回の訪問サポートいたします。",
          img: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=2000&auto=format&fit=crop",
          iconName: "Briefcase"
        },
        {
          title: "コーティング事業の\n連携・提携",
          desc: "自社開発のコーティング素材\n車の定期メンテナンス・サブスクサービス\n空間バリア、消臭、抗菌",
          img: "/coting.png",
          iconName: "Car"
        }
      ]
    }
  },
  {
    type: 'strengths',
    sort_order: 40,
    content: {
      heading: "Our Strengths",
      title: "当団体の強み",
      subtitle: "地域と全国を結ぶ、確かなネットワークと実績",
      items: [
        {
          title: "三者連携",
          desc: "行政・地元・専門家・実働部隊が揃った「実行可能な体制」である\n地主・地域住民、\n行政・自治体、\n学校・教育機関",
          iconName: "Globe"
        },
        {
          title: "一般社団法人曙会\n静岡支部",
          desc: "全国規模で活動する\n地域・社会貢献活動を行っている団体です。\n当法人は曙会の静岡支部として活動しています\n詳しくはお問い合わせください。",
          iconName: "Users"
        },
        {
          title: "評議会との連携",
          desc: "当社団法人が立ち上げる評議会で\n地域の米づくりや空き家を活用した活動を\n共に進めていきます。",
          iconName: "Landmark"
        }
      ]
    }
  },
  {
    type: 'membership',
    sort_order: 50,
    content: {
      heading: "Membership",
      title: "会員制度のご案内",
      description: "コーディアス・コーポレーティブでは、私たちの理念に賛同し、\n共に持続可能な未来を創るパートナー（会員）を募集しています。",
      benefits: [
        { title: "事務所、設備利用", desc: "事務所、設備の利用が可能です。" },
        { title: "IDカード発行・オリジナルグッズ", desc: "" }
      ],
      plans: [
        { 
          title: "耕作放棄地", 
          enrollment: "¥45,000", 
          monthly: "¥15,000",
          features: [
            "レクチャー（注意事項など）",
            "2回/月 レクチャー（状況を報告）",
            "農耕器具貸出・フォローアップ"
          ]
        },
        { 
          title: "ドローン", 
          enrollment: "¥45,000", 
          monthly: "¥15,000",
          features: [
            "レクチャー（注意事項など）",
            "2回/月 座学・実技指導",
            "セミナー参加無料（会員割引）、サーバー機能"
          ]
        },
        { 
          title: "STEP UP支援", 
          enrollment: "¥60,000", 
          monthly: "¥15,000",
          features: [
            "ヒヤリング（個別対応）",
            "2回/月 1回1.5時間",
            "相談（10:00〜15:00）"
          ]
        },
        { 
          title: "経営コンサル", 
          enrollment: "¥60,000", 
          monthly: "¥15,000",
          features: [
            "組織マネジメント＆コンサル＆法務",
            "1回/年 1回会社訪問",
            "相談（10:00〜15:00）"
          ]
        }
      ]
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
    
    // Clear old existing sections except announcement and custom
    db.run(`DELETE FROM sections WHERE page_id = ? AND type NOT IN ('announcement', 'custom')`, [pageId], (err) => {
      if (err) return console.error(err);
      
      let inserted = 0;
      sectionsData.forEach(sec => {
        db.run(
          `INSERT INTO sections (page_id, type, sort_order, is_visible, content) VALUES (?, ?, ?, 1, ?)`,
          [pageId, sec.type, sec.sort_order, JSON.stringify(sec.content)],
          (err) => {
            if (err) console.error(err);
            else {
              console.log(`Inserted ${sec.type} section`);
              inserted++;
              if(inserted === sectionsData.length) {
                console.log("All seed data inserted successfully.");
              }
            }
          }
        );
      });
    });
  });
});
