import React from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, Building2, MapPin, Users, Calendar } from 'lucide-react';
import { Link } from 'react-router-dom';

const FadeIn: React.FC<{ children: React.ReactNode, delay?: number, className?: string }> = ({ children, delay = 0, className = "" }) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-100px" }}
    transition={{ duration: 0.8, delay, ease: [0.21, 0.47, 0.32, 0.98] }}
    className={className}
  >
    {children}
  </motion.div>
);

export default function CompanyProfile() {
  return (
    <div className="min-h-screen bg-base text-ink font-sans selection:bg-secondary selection:text-white pt-24 pb-32 px-6">
      <div className="max-w-4xl mx-auto">
        <Link to="/" className="inline-flex items-center gap-2 text-sm tracking-widest text-ink/60 hover:text-primary transition-colors mb-12">
          <ArrowLeft className="w-4 h-4" />
          HOMEに戻る
        </Link>
        
        <FadeIn>
          <div className="text-center mb-16">
            <h2 className="text-sm font-bold tracking-[0.2em] text-secondary uppercase mb-4">Company Profile</h2>
            <h3 className="text-3xl md:text-4xl font-medium text-primary">団体概要</h3>
          </div>
        </FadeIn>

        <FadeIn delay={0.2}>
          <div className="bg-white p-8 md:p-12 rounded-sm shadow-sm border border-ink/5">
            <div className="space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 border-b border-ink/10 pb-8">
                <div className="flex items-center gap-3 text-ink/60 font-medium tracking-widest text-sm uppercase">
                  <Building2 className="w-5 h-5 text-secondary" />
                  法人名
                </div>
                <div className="md:col-span-2 text-lg text-primary">
                  一般社団法人コーディアス・コーポレーティブ
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 border-b border-ink/10 pb-8">
                <div className="flex items-center gap-3 text-ink/60 font-medium tracking-widest text-sm uppercase">
                  <MapPin className="w-5 h-5 text-secondary" />
                  所在地
                </div>
                <div className="md:col-span-2 text-lg text-primary leading-relaxed">
                  〒410-0312<br />
                  静岡県沼津市原1234-5<br />
                  <span className="text-sm text-ink/60 mt-2 block">※住所は仮のものです</span>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 border-b border-ink/10 pb-8">
                <div className="flex items-center gap-3 text-ink/60 font-medium tracking-widest text-sm uppercase">
                  <Calendar className="w-5 h-5 text-secondary" />
                  設立
                </div>
                <div className="md:col-span-2 text-lg text-primary">
                  2024年4月1日
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 border-b border-ink/10 pb-8">
                <div className="flex items-center gap-3 text-ink/60 font-medium tracking-widest text-sm uppercase">
                  <Users className="w-5 h-5 text-secondary" />
                  役員
                </div>
                <div className="md:col-span-2 text-lg text-primary leading-relaxed">
                  代表理事　山田 太郎<br />
                  理事　　　鈴木 一郎
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="flex items-center gap-3 text-ink/60 font-medium tracking-widest text-sm uppercase">
                  <Building2 className="w-5 h-5 text-secondary" />
                  事業内容
                </div>
                <div className="md:col-span-2 text-lg text-primary leading-relaxed">
                  <ul className="list-disc list-inside space-y-2">
                    <li>耕作放棄地の活用・再生事業</li>
                    <li>ドローン事業（ライセンス取得支援、ビジネス・マッチング）</li>
                    <li>森林浴・里山保全事業</li>
                    <li>人材育成・起業支援（STEP UP支援）</li>
                    <li>経営コンサルティング・法務サポート</li>
                    <li>コーティング事業</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </FadeIn>
      </div>
    </div>
  );
}
