const fs = require('fs');
let content = fs.readFileSync('src/pages/Home.tsx', 'utf8');

// Replace Hero Section
content = content.replace(
  /{heroData\.title}/g,
  '{heroData?.title || ""}'
);
content = content.replace(
  /{heroData\.subtitle}/g,
  '{heroData?.subtitle || ""}'
);

// Replace About Section
content = content.replace(
  /<h2 className="text-sm font-bold tracking-\[0\.2em\] text-secondary uppercase mb-4">About Us<\/h2>/,
  '<h2 className="text-sm font-bold tracking-[0.2em] text-secondary uppercase mb-4">{aboutData?.heading}</h2>'
);
content = content.replace(
  /<h3 className="text-3xl md:text-4xl font-medium text-primary mb-6">理念とビジョン<\/h3>/,
  '<h3 className="text-3xl md:text-4xl font-medium text-primary mb-6">{aboutData?.title}</h3>'
);

content = content.replace(
  /<p className="text-2xl md:text-3xl font-medium text-primary tracking-\[0\.15em\] leading-relaxed">\s*<span className="text-xl md:text-2xl text-secondary tracking-\[0\.2em\] mb-3 inline-block">心からの・・・<\/span><br \/>\s*人とひとの繋がり\s*<\/p>/,
  `<p className="text-2xl md:text-3xl font-medium text-primary tracking-[0.15em] leading-relaxed whitespace-pre-line">
    <span className="text-xl md:text-2xl text-secondary tracking-[0.2em] mb-3 inline-block">{(aboutData?.subtitle || '').split('\\n')[0]}</span><br />
    {(aboutData?.subtitle || '').split('\\n').slice(1).join('\\n')}
  </p>`
);

content = content.replace(
  /<p>\s*会員様が主役になり、新しいビジネスに挑戦する<br className="hidden md:block" \/>\s*わたしたちはそんな方々を応援しています。\s*<\/p>/,
  '<p className="whitespace-pre-line">{aboutData?.description}</p>'
);

content = content.replace(
  /<div className="space-y-8 text-left inline-block">[\s\S]*?<\/div>\s*<\/div>\s*<\/FadeIn>/,
  `<div className="space-y-8 text-left inline-block">
                {aboutItems.map((item, idx) => (
                  <div key={idx}>
                    <h4 className="font-medium text-primary text-xl mb-2">{item.title}</h4>
                    <p className="text-base md:text-lg text-ink/70 whitespace-pre-line">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </FadeIn>`
);

// Services
content = content.replace(
  /<h2 className="text-sm font-bold tracking-\[0\.2em\] text-secondary uppercase mb-4">Core Services<\/h2>/,
  '<h2 className="text-sm font-bold tracking-[0.2em] text-secondary uppercase mb-4">{servicesData?.heading}</h2>'
);
content = content.replace(
  /<h3 className="text-3xl md:text-4xl font-medium text-primary">事業案内<\/h3>/,
  '<h3 className="text-3xl md:text-4xl font-medium text-primary">{servicesData?.title}</h3>'
);
content = content.replace(
  /<p className="mt-4 text-ink\/60 tracking-wider">会員事業とコーティング・サービス<\/p>/,
  '<p className="mt-4 text-ink/60 tracking-wider">{servicesData?.subtitle}</p>'
);

// Strengths
content = content.replace(
  /<h2 className="text-sm font-bold tracking-\[0\.2em\] text-secondary uppercase mb-4">Our Strengths<\/h2>/,
  '<h2 className="text-sm font-bold tracking-[0.2em] text-secondary uppercase mb-4">{strengthsData?.heading}</h2>'
);
content = content.replace(
  /<h3 className="text-3xl md:text-4xl font-medium text-primary">当団体の強み<\/h3>/,
  '<h3 className="text-3xl md:text-4xl font-medium text-primary">{strengthsData?.title}</h3>'
);
content = content.replace(
  /<p className="mt-4 text-ink\/60 tracking-wider">地域と全国を結ぶ、確かなネットワークと実績<\/p>/,
  '<p className="mt-4 text-ink/60 tracking-wider">{strengthsData?.subtitle}</p>'
);

// Membership
content = content.replace(
  /<h2 className="text-sm font-bold tracking-\[0\.2em\] text-secondary uppercase mb-4">Membership<\/h2>/,
  '<h2 className="text-sm font-bold tracking-[0.2em] text-secondary uppercase mb-4">{membershipData?.heading}</h2>'
);
content = content.replace(
  /<h3 className="text-3xl md:text-4xl font-medium text-primary mb-8">会員制度のご案内<\/h3>/,
  '<h3 className="text-3xl md:text-4xl font-medium text-primary mb-8">{membershipData?.title}</h3>'
);
content = content.replace(
  /<p className="text-ink\/70 leading-relaxed mb-16 max-w-2xl mx-auto">\s*コーディアス・コーポレーティブでは、私たちの理念に賛同し、<br className="hidden md:block" \/>\s*共に持続可能な未来を創るパートナー（会員）を募集しています。\s*<\/p>/,
  '<p className="text-ink/70 leading-relaxed mb-16 max-w-2xl mx-auto whitespace-pre-line">{membershipData?.description}</p>'
);

// Company
content = content.replace(
  /<h2 className="text-sm font-bold tracking-\[0\.2em\] text-secondary uppercase mb-4">Company<\/h2>/,
  '<h2 className="text-sm font-bold tracking-[0.2em] text-secondary uppercase mb-4">{companyData?.heading}</h2>'
);
content = content.replace(
  /<h3 className="text-3xl md:text-4xl font-medium text-primary mb-8">法人案内<\/h3>/,
  '<h3 className="text-3xl md:text-4xl font-medium text-primary mb-8">{companyData?.title}</h3>'
);
content = content.replace(
  /<dd className="text-ink">一般社団法人コーディアス・コーポレーティブ<\/dd>/,
  '<dd className="text-ink">{companyData?.companyName}</dd>'
);
content = content.replace(
  /<dd className="text-ink">横井一樹<\/dd>/,
  '<dd className="text-ink">{companyData?.director}</dd>'
);
content = content.replace(
  /<dd className="text-ink">2026年2月6日<\/dd>/,
  '<dd className="text-ink">{companyData?.established}</dd>'
);
content = content.replace(
  /<dd className="text-ink">〒410-0007 静岡県沼津市西沢田 724-1<\/dd>/,
  '<dd className="text-ink">{companyData?.address}</dd>'
);
content = content.replace(
  /<dd className="text-ink">info@cordias.com<\/dd>/,
  '<dd className="text-ink">{companyData?.email}</dd>'
);

fs.writeFileSync('src/pages/Home.tsx', content, 'utf8');
console.log('Patched Home.tsx successfully.');
