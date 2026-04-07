import React, { useEffect, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowLeft, Info, Shield } from 'lucide-react';
import { Link } from 'react-router-dom';

const FadeIn: React.FC<{ children: React.ReactNode, delay?: number, className?: string, direction?: 'up' | 'down' | 'left' | 'right' }> = ({ children, delay = 0, className = "", direction = 'up' }) => {
  const directions = {
    up: { y: 40, x: 0 },
    down: { y: -40, x: 0 },
    left: { x: 40, y: 0 },
    right: { x: -40, y: 0 }
  };

  return (
    <motion.div
      initial={{ opacity: 0, ...directions[direction] }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8, delay, ease: [0.21, 0.47, 0.32, 0.98] }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

const SpecialParallaxBackground = () => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });
  const y = useTransform(scrollYProgress, [0, 1], ["-15%", "15%"]);

  return (
    <div ref={ref} className="absolute right-0 top-0 w-full md:w-1/2 h-full opacity-20 pointer-events-none overflow-hidden">
      <motion.div style={{ y }} className="absolute inset-0 w-full h-full scale-[1.3]">
        <img 
          src="https://images.unsplash.com/photo-1601362840469-51e4d8d58785?q=80&w=2000&auto=format&fit=crop" 
          alt="Coating" 
          className="w-full h-full object-cover"
          style={{ WebkitMaskImage: 'linear-gradient(to right, transparent, black)' }}
          referrerPolicy="no-referrer"
        />
      </motion.div>
    </div>
  );
};

export default function CoatingDetails() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const pricingData = [
    { size: 'S', initial: '110,000', monthly: '19,000' },
    { size: 'M', initial: '130,000', monthly: '22,000' },
    { size: 'L', initial: '150,000', monthly: '25,000' },
    { size: 'LL', initial: '170,000', monthly: '32,000' },
  ];

  return (
    <div className="min-h-screen bg-zinc-950 text-white">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-zinc-950/90 backdrop-blur-md border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-end">
          <Link to="/" className="flex items-center gap-2 text-sm tracking-widest text-white/70 hover:text-secondary transition-colors">
            <ArrowLeft className="w-4 h-4" />
            HOME
          </Link>
        </div>
      </header>

      {/* Main Content */}
      <main className="pt-32 pb-32">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <FadeIn>
              <h2 className="text-sm font-bold tracking-[0.2em] text-secondary uppercase mb-4">Coating Service</h2>
              <h3 className="text-3xl md:text-4xl font-medium text-white">車のコーティングサービス</h3>
            </FadeIn>
          </div>
        </div>

        <section className="py-24 px-6 bg-zinc-950 text-white relative overflow-hidden mb-20 border-y border-white/5">
          <SpecialParallaxBackground />
          
          <div className="max-w-7xl mx-auto relative z-10">
            <div className="max-w-2xl">
              <FadeIn>
                <h4 className="text-3xl md:text-4xl font-medium mb-8 leading-tight">定期的なプロのメンテナンス</h4>
              </FadeIn>
              <FadeIn delay={0.2}>
                <p className="text-xl md:text-2xl font-light mb-6 text-white/90">
                  ボディコーティングのサービスをいつまでも安心して<br />
                  綺麗に維持できるように
                </p>
                <p className="text-white/70 leading-loose mb-10">
                  当社の洗車・コーティングのサービスを定期的に受けられるようになります！(要予約)<br /><br />
                  ボディの最高級の艶と輝きを、長く保ちたい方には必見のサービスです。<br />
                  熟練の職人が手作業で丁寧に施工することで、車本来の美しさを引き出します。
                </p>
                <ul className="space-y-4">
                  {[
                    '天然カルナバロウ1号配合のオリジナル素材',
                    '車の定期メンテナンス・サブスクサービス',
                    '室内空間バリア（抗菌・抗ウィルス）'
                  ].map((item, i) => (
                    <li key={i} className="flex items-center gap-3 text-white/80">
                      <Shield className="w-5 h-5 text-secondary" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </FadeIn>
            </div>
          </div>
        </section>

        <div className="max-w-7xl mx-auto px-6">
          {/* Pricing Section */}
          <div className="mb-20">
            <div className="text-center mb-12">
              <FadeIn>
                <h4 className="text-2xl font-medium text-white">料金プラン</h4>
                <p className="mt-2 text-white/60">お車のサイズに合わせたプランをご用意しております</p>
              </FadeIn>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {pricingData.map((plan, idx) => (
                <FadeIn key={idx} delay={idx * 0.1} className="h-full">
                  <div className="bg-zinc-900 border border-white/10 rounded-sm p-8 shadow-sm hover:shadow-md hover:border-secondary/50 transition-all relative overflow-hidden h-full flex flex-col">
                    <div className="absolute top-0 left-0 w-full h-1 bg-secondary"></div>
                    <h5 className="text-2xl font-bold text-white mb-6 text-center border-b border-white/10 pb-4">Size {plan.size}</h5>
                    
                    <div className="space-y-8 flex-grow">
                      <div>
                        <p className="text-xs text-white/50 font-bold tracking-wider uppercase mb-1">初回施工費用</p>
                        <p className="text-[10px] text-white/40 mb-2">（ボディ・窓ガラス撥水）</p>
                        <div className="flex items-baseline gap-1">
                          <span className="text-lg font-medium text-white">¥</span>
                          <span className="text-3xl font-medium text-white">{plan.initial}</span>
                        </div>
                      </div>
                      
                      <div>
                        <p className="text-xs text-white/50 font-bold tracking-wider uppercase mb-2">月額費用</p>
                        <div className="flex items-baseline gap-1">
                          <span className="text-lg font-medium text-secondary">¥</span>
                          <span className="text-3xl font-medium text-secondary">{plan.monthly}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>

          {/* Notes & Image */}
          <FadeIn delay={0.2}>
            <div className="relative overflow-hidden bg-zinc-900 border border-white/10 rounded-sm">
              <div className="absolute right-0 top-0 w-full lg:w-1/2 h-full opacity-20 pointer-events-none">
                <img 
                  src="https://images.unsplash.com/photo-1601362840469-51e4d8d58785?q=80&w=2000&auto=format&fit=crop" 
                  alt="Coating Car" 
                  className="w-full h-full object-cover"
                  style={{ WebkitMaskImage: 'linear-gradient(to right, transparent, black)' }}
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="relative z-10 p-8 lg:p-12 max-w-2xl">
                <h6 className="font-bold text-white mb-6 flex items-center gap-2">
                  <Info className="w-5 h-5 text-secondary" />
                  注意事項
                </h6>
                <ul className="space-y-4 text-sm text-white/70">
                  <li className="flex gap-3">
                    <span className="text-secondary mt-0.5">※</span>
                    <span className="leading-relaxed">消費税・各種決済手数料は別途となります。</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-secondary mt-0.5">※</span>
                    <span className="leading-relaxed">当サービスは全て予約制となります。</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-secondary mt-0.5">※</span>
                    <span className="leading-relaxed">出張引取り・施工の場合は別途出張料を頂きます。</span>
                  </li>
                </ul>
              </div>
            </div>
          </FadeIn>
          
          <div className="mt-24 text-center">
            <FadeIn>
              <Link to="/" className="inline-flex items-center gap-4 text-sm tracking-widest uppercase text-white/70 border-b border-secondary pb-2 hover:text-secondary transition-colors group">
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
