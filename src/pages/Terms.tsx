import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

const FadeIn: React.FC<{ children: React.ReactNode, delay?: number, className?: string }> = ({ children, delay = 0, className = "" }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-50px" }}
    transition={{ duration: 0.6, delay, ease: [0.21, 0.47, 0.32, 0.98] }}
    className={className}
  >
    {children}
  </motion.div>
);

export default function Terms() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-base text-ink font-sans">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-base/90 backdrop-blur-md border-b border-ink/10">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-3">
            <img 
              src="/logo.png" 
              alt="コーディアス・コーポレーティブログ" 
              className="w-8 h-8 object-contain"
              onError={(e) => {
                (e.target as HTMLImageElement).style.display = 'none';
              }}
            />
            <span className="text-xl font-medium tracking-widest text-primary">
              CORDIAS
            </span>
          </Link>
          <Link to="/" className="flex items-center gap-2 text-sm tracking-widest hover:text-secondary transition-colors">
            <ArrowLeft className="w-4 h-4" />
            HOME
          </Link>
        </div>
      </header>

      {/* Main Content */}
      <main className="pt-32 pb-32 px-6">
        <div className="max-w-3xl mx-auto">
          <FadeIn>
            <div className="text-center mb-16">
              <h1 className="text-3xl md:text-4xl font-medium text-primary mb-4">会員規約</h1>
              <p className="text-sm tracking-[0.2em] text-secondary uppercase">Terms of Service</p>
            </div>
          </FadeIn>

          <div className="space-y-12 bg-white p-8 md:p-12 rounded-sm shadow-sm border border-ink/5">
            <FadeIn delay={0.1}>
              <h2 className="text-xl font-medium text-primary mb-8 pb-4 border-b border-ink/10">会員規程</h2>
              
              <div className="space-y-10 text-ink/80 leading-loose">
                {/* 第1条 */}
                <section>
                  <h3 className="font-bold text-primary mb-2">第1条（目的）</h3>
                  <p>この規程は、本法人の会員制度の運用に関し必要な事項を定める。</p>
                </section>

                {/* 第2条 */}
                <section>
                  <h3 className="font-bold text-primary mb-2">第2条（会員区分）</h3>
                  <p>会員は次のとおりとする。</p>
                  <ul className="list-disc pl-5 mt-2 space-y-1">
                    <li>正会員</li>
                    <li>賛助会員</li>
                    <li>協力会員</li>
                  </ul>
                </section>

                {/* 第3条 */}
                <section>
                  <h3 className="font-bold text-primary mb-2">第3条（入会）</h3>
                  <ol className="list-decimal pl-5 space-y-1">
                    <li>入会希望者は所定の申込書を提出する。</li>
                    <li>入会の可否は役員会が決定する。</li>
                  </ol>
                </section>

                {/* 第4条 */}
                <section>
                  <h3 className="font-bold text-primary mb-2">第4条（退会）</h3>
                  <p>退会希望者は退会届を提出することで退会できる。</p>
                </section>

                {/* 第5条 */}
                <section>
                  <h3 className="font-bold text-primary mb-2">第5条（除名）</h3>
                  <p>会員が定款第9条に該当する場合、役員会の決議により除名することができる。</p>
                </section>

                {/* 第6条 */}
                <section>
                  <h3 className="font-bold text-primary mb-4">第6条（会費）</h3>
                  <p className="mb-6">会費は次のとおりとする。<br/><span className="text-sm text-secondary font-medium">※認定日15日　25日入金締め切り</span></p>
                  
                  <div className="grid md:grid-cols-2 gap-6 mb-8">
                    <div className="border border-ink/10 rounded-sm p-6 bg-base/50">
                      <h4 className="font-bold text-primary mb-4 text-center border-b border-ink/10 pb-3">耕作放棄地 / ドローン</h4>
                      <div className="space-y-3 text-sm">
                        <div className="flex justify-between items-center">
                          <span className="text-ink/60">入会金</span>
                          <span className="font-medium text-lg">45,000<span className="text-sm font-normal ml-1">円</span></span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-ink/60">会費</span>
                          <span className="font-medium text-lg">15,000<span className="text-sm font-normal ml-1">円</span></span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="border border-ink/10 rounded-sm p-6 bg-base/50">
                      <h4 className="font-bold text-primary mb-4 text-center border-b border-ink/10 pb-3">STEP UP支援 / 経営コンサル</h4>
                      <div className="space-y-3 text-sm">
                        <div className="flex justify-between items-center">
                          <span className="text-ink/60">入会金</span>
                          <span className="font-medium text-lg">65,000<span className="text-sm font-normal ml-1">円</span></span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-ink/60">会費</span>
                          <span className="font-medium text-lg">15,000<span className="text-sm font-normal ml-1">円</span></span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="bg-ink/5 p-6 rounded-sm space-y-3 text-sm">
                    <div className="flex flex-col sm:flex-row sm:justify-between border-b border-ink/10 pb-3">
                      <span className="font-bold text-primary">正会員</span>
                      <span>月額 5,000円 〜 20,000円</span>
                    </div>
                    <div className="flex flex-col sm:flex-row sm:justify-between border-b border-ink/10 py-3">
                      <span className="font-bold text-primary">賛助会員</span>
                      <span>月額 3,000円以上</span>
                    </div>
                    <div className="flex flex-col sm:flex-row sm:justify-between pt-3">
                      <span className="font-bold text-primary">協力会員</span>
                      <span>免除又は協議により定める</span>
                    </div>
                  </div>
                </section>

                {/* 第7条 */}
                <section>
                  <h3 className="font-bold text-primary mb-2">第7条（部会制度）</h3>
                  <ol className="list-decimal pl-5 space-y-1">
                    <li>本法人は事業推進のため部会を設置する。</li>
                    <li>部会は正会員を中心に構成する。</li>
                    <li>部会は役員会に対し提案を行う。</li>
                  </ol>
                </section>

                {/* 第8条 */}
                <section>
                  <h3 className="font-bold text-primary mb-2">第8条（義務）</h3>
                  <p className="mb-2">会員は次の義務を負う。</p>
                  <ol className="list-decimal pl-5 space-y-1">
                    <li>定款及び規程の遵守</li>
                    <li>会費の納入</li>
                    <li>法人の目的達成への協力</li>
                  </ol>
                </section>

                {/* 第9条 */}
                <section>
                  <h3 className="font-bold text-primary mb-2">第9条（資格喪失）</h3>
                  <p className="mb-2">会員は次の事由により資格を喪失する。</p>
                  <ol className="list-decimal pl-5 space-y-1">
                    <li>退会</li>
                    <li>除名</li>
                    <li>死亡又は法人の解散</li>
                  </ol>
                </section>

              </div>
            </FadeIn>
          </div>

          <div className="mt-16 text-center">
            <FadeIn>
              <Link to="/" className="inline-flex items-center gap-4 text-sm tracking-widest uppercase border-b border-secondary pb-2 hover:text-secondary transition-colors group">
                <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-2" />
                トップページへ戻る
              </Link>
            </FadeIn>
          </div>
        </div>
      </main>
    </div>
  );
}
