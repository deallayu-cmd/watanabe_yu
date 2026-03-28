import React, { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { Menu, X, ArrowRight, Leaf, Cpu, Users, Briefcase, Shield, Landmark, Globe } from 'lucide-react';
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

const ParallaxImage = ({ src, alt, className = "" }: { src: string, alt: string, className?: string }) => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });
  
  const y = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);

  return (
    <div ref={ref} className={`relative overflow-hidden ${className}`}>
      <motion.div style={{ y }} className="absolute inset-0 w-full h-full origin-center scale-[1.2]">
        <img
          src={src}
          alt={alt}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          referrerPolicy="no-referrer"
        />
      </motion.div>
      <div className="absolute inset-0 bg-primary/10 group-hover:bg-transparent transition-colors duration-500"></div>
    </div>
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

export default function Home() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { scrollY } = useScroll();
  const heroY = useTransform(scrollY, [0, 1000], [0, 400]);
  const heroOpacity = useTransform(scrollY, [0, 800], [1, 0]);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-base text-ink font-sans selection:bg-secondary selection:text-white">
      {/* Navbar */}
      <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${isScrolled ? 'bg-white/95 backdrop-blur-md shadow-sm py-4' : 'bg-transparent py-6'}`}>
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
          <div className={`font-bold tracking-widest text-lg transition-colors duration-500 ${isScrolled ? 'text-primary' : 'text-white'}`}>
            CORDIAS COOPERATIVE
          </div>
          
          {/* Desktop Nav */}
          <nav className="hidden md:flex gap-8 items-center">
            {['About', 'Services', 'Membership', 'Contact'].map((item) => (
              <a key={item} href={`#${item.toLowerCase()}`} className={`text-sm tracking-widest hover:text-secondary transition-colors ${isScrolled ? 'text-ink' : 'text-white/90'}`}>
                {item.toUpperCase()}
              </a>
            ))}
            <Link to="/membership-application" className={`text-sm tracking-widest hover:text-secondary transition-colors ${isScrolled ? 'text-ink' : 'text-white/90'}`}>
              入会申し込み
            </Link>
          </nav>

          {/* Mobile Menu Toggle */}
          <button 
            className="md:hidden z-50"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? (
              <X className={isScrolled || isMobileMenuOpen ? 'text-ink' : 'text-white'} />
            ) : (
              <Menu className={isScrolled ? 'text-ink' : 'text-white'} />
            )}
          </button>
        </div>
      </header>

      {/* Mobile Menu */}
      <motion.div 
        initial={false}
        animate={{ opacity: isMobileMenuOpen ? 1 : 0, pointerEvents: isMobileMenuOpen ? 'auto' : 'none' }}
        className="fixed inset-0 bg-white z-40 flex flex-col justify-center items-center gap-8"
      >
        {['About', 'Services', 'Membership', 'Contact'].map((item) => (
          <a 
            key={item} 
            href={`#${item.toLowerCase()}`} 
            onClick={() => setIsMobileMenuOpen(false)}
            className="text-2xl font-light tracking-widest text-primary hover:text-secondary transition-colors"
          >
            {item.toUpperCase()}
          </a>
        ))}
        <Link 
          to="/membership-application" 
          onClick={() => setIsMobileMenuOpen(false)}
          className="text-2xl font-light tracking-widest text-primary hover:text-secondary transition-colors"
        >
          入会申し込み
        </Link>
      </motion.div>

      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden bg-black">
        <motion.div 
          className="absolute inset-0 z-0"
          style={{ y: heroY, opacity: heroOpacity }}
        >
          <img 
            src="https://images.unsplash.com/photo-1473448912268-2022ce9509d8?q=80&w=2041&auto=format&fit=crop" 
            alt="Forest Landscape" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-primary/40 mix-blend-multiply"></div>
          <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-base"></div>
        </motion.div>
        
        <div className="relative z-10 text-center px-6 max-w-5xl mx-auto mt-20">
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight tracking-tight mb-6 text-balance"
          >
            人とひとを繋ぐ拠点<br className="hidden md:block" />
          </motion.h1>
          <motion.p 

            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.8 }}
            className="text-white/90 text-lg md:text-xl tracking-widest font-light mt-8"
          >
            一般社団法人コーディアス・コーポレーティブ
          </motion.p>
        </div>
        
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.5 }}
          className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/70"
        >
          <span className="text-xs tracking-widest uppercase">Scroll</span>
          <div className="w-[1px] h-12 bg-white/30 overflow-hidden">
            <motion.div 
              animate={{ y: [0, 48] }} 
              transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
              className="w-full h-1/2 bg-white"
            />
          </div>
        </motion.div>
      </section>

      {/* About Us */}
      <section id="about" className="py-32 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <FadeIn>
            <h2 className="text-sm font-bold tracking-[0.2em] text-secondary uppercase mb-4">About Us</h2>
            <h3 className="text-3xl md:text-4xl font-medium text-primary mb-12">理念とビジョン</h3>
          </FadeIn>
          <FadeIn delay={0.2}>
            <div className="text-lg md:text-xl leading-loose text-ink/80 font-light text-balance space-y-12">
              <p className="text-2xl md:text-3xl font-medium text-primary leading-relaxed">
                人とひとを繋ぐ<br />
                ～心から～
              </p>
              <p>
                私たちは、地域に眠る資源を再び動かし、<br className="hidden md:block" />
                「地域が持続的に豊かになる仕組み」 をつくる協働型プラットフォームです。
              </p>
              <div className="space-y-8 text-left inline-block">
                <div>
                  <h4 className="font-medium text-primary text-xl mb-2">1．地域資源の再生と循環</h4>
                  <p className="text-base md:text-lg text-ink/70">
                    耕作放棄地、森林資源、空き家など、<br className="hidden md:block" />
                    地域に埋もれた資源を再生し、循環させ、価値を生み出す。
                  </p>
                </div>
                <div>
                  <h4 className="font-medium text-primary text-xl mb-2">2．技術と人材の融合</h4>
                  <p className="text-base md:text-lg text-ink/70">
                    ドローン、コーティング技術、法務など、<br className="hidden md:block" />
                    多様な専門性を持つメンバーが協働し、地域課題を技術で解決する。
                  </p>
                </div>
                <div>
                  <h4 className="font-medium text-primary text-xl mb-2">3．地域とともに育つ経済モデルの創出</h4>
                  <p className="text-base md:text-lg text-ink/70">
                    地域の人々が参加し、学び、働き、<br className="hidden md:block" />
                    地域全体が豊かになる仕組み をつくる。
                  </p>
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Core Services */}
      <section id="services" className="py-32 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <FadeIn>
            <div className="text-center mb-20">
              <h2 className="text-sm font-bold tracking-[0.2em] text-secondary uppercase mb-4">Core Services</h2>
              <h3 className="text-3xl md:text-4xl font-medium text-primary">主要5事業</h3>
              <p className="mt-4 text-ink/60 tracking-wider">会員様限定のプレミアムサービス</p>
            </div>
          </FadeIn>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {[
              {
                title: "耕作放棄地の活用",
                desc: "田んぼ、畑を事業者から委託した\n1区画からのオーナー畑制度\n有機農法利用。農具、肥料フリー貸出し",
                img: "https://images.unsplash.com/photo-1500937386664-56d1dfef3854?q=80&w=2070&auto=format&fit=crop",
                icon: <Leaf className="w-6 h-6" />
              },
              {
                title: "ドローン事業",
                desc: "ライセンス習得後のビジネス・マッチング\n実践に必要な法令座学と実技の指導\n初めての方には、\nライセンス習得の資格講座最短3日",
                img: "https://images.unsplash.com/photo-1508614589041-895b88991e3e?q=80&w=2000&auto=format&fit=crop",
                icon: <Cpu className="w-6 h-6" />
              },
              {
                title: "森林浴 / 里山事業",
                desc: "森林ウオーキングの先で\n森の中で木々を見上げる森ぼっこ\n自然との調和、ストレスから開放\nそんなひとときの休憩地",
                img: "https://images.unsplash.com/photo-1511497584788-876760111969?q=80&w=2000&auto=format&fit=crop",
                icon: <Leaf className="w-6 h-6" />
              },
              {
                title: "STEP UP支援",
                desc: "これから企業で働く社員への人材育成\n社団法人での起業トライアル・支援",
                img: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=2000&auto=format&fit=crop",
                icon: <Users className="w-6 h-6" />
              },
              {
                title: "経営コンサルタント",
                desc: "現場の組織マネジメント\nビジネス・コンサル、法務を\nそれぞれ年1回の訪問サポートいたします。",
                img: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=2000&auto=format&fit=crop",
                icon: <Briefcase className="w-6 h-6" />
              }
            ].map((service, idx) => (
              <FadeIn key={idx} delay={idx * 0.1} className={idx === 4 ? "md:col-span-2 lg:col-span-1" : ""}>
                <div className="group cursor-pointer h-full flex flex-col">
                  <ParallaxImage 
                    src={service.img} 
                    alt={service.title} 
                    className="aspect-[4/3] mb-6 rounded-sm" 
                  />
                  <div className="flex items-start gap-4 flex-1">
                    <div className="text-secondary mt-1">{service.icon}</div>
                    <div>
                      <h4 className="text-xl font-medium text-primary mb-3">{service.title}</h4>
                      <p className="text-ink/70 leading-relaxed text-sm whitespace-pre-line">{service.desc}</p>
                    </div>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Special Business */}
      <section id="special" className="py-32 px-6 bg-primary text-white relative overflow-hidden">
        <SpecialParallaxBackground />
        
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="max-w-2xl">
            <FadeIn>
              <h2 className="text-sm font-bold tracking-[0.2em] text-secondary uppercase mb-4">Special Business</h2>
              <h3 className="text-3xl md:text-5xl font-medium mb-8 leading-tight">コーティング事業</h3>
            </FadeIn>
            <FadeIn delay={0.2}>
              <p className="text-xl md:text-2xl font-light mb-6 text-white/90">
                ボディコーティングのサービスをいつまでも安心して<br />
                綺麗に維持できるように
              </p>
              <p className="text-white/70 leading-loose mb-10">
                カーコーティング専門店の天然オリジナル素材を使用し、<br />
                すべての工程を手作業で丁寧に仕上げています。<br />
                愛車の美しさを守り抜く、こだわりのサービスを提供します。
              </p>
              <ul className="space-y-4 mb-12">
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
              <button className="group flex items-center gap-4 text-sm tracking-widest uppercase border-b border-secondary pb-2 hover:text-secondary transition-colors">
                詳細を見る
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-2" />
              </button>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Strengths */}
      <section id="strengths" className="py-32 px-6 bg-ink/5">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <FadeIn>
              <h2 className="text-sm font-bold tracking-[0.2em] text-secondary uppercase mb-4">Our Strengths</h2>
              <h3 className="text-3xl md:text-4xl font-medium text-primary">当団体の強み</h3>
              <p className="mt-4 text-ink/60 tracking-wider">地域と全国を結ぶ、確かなネットワークと実績</p>
            </FadeIn>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "曙会静岡支部",
                desc: "地域社会への貢献と全国への発展を目的とする\n「曙会」の静岡支部として、地元に根ざした活動を展開しています。",
                icon: <Users className="w-8 h-8" />
              },
              {
                title: "原地区評議会との連携",
                desc: "評議会名「新嘗祭」のメンバーとして\n地域の米づくりや空き家を活用した活動を\n共に進めていきます。",
                icon: <Landmark className="w-8 h-8" />
              },
              {
                title: "ドローン・イノベーション",
                desc: "当社施設内と耕作放棄地を室内外の練習場として完備\nライセンス習得後のビジネス・マッチング\nを共に進める事業者、パートナーを募っています。",
                icon: <Globe className="w-8 h-8" />
              }
            ].map((strength, idx) => (
              <FadeIn key={idx} delay={idx * 0.1} className="h-full">
                <div className="bg-white p-10 h-full rounded-sm shadow-sm border border-ink/5 hover:border-secondary/30 transition-colors group">
                  <div className="text-secondary mb-6 bg-secondary/10 w-16 h-16 flex items-center justify-center rounded-full group-hover:scale-110 transition-transform">
                    {strength.icon}
                  </div>
                  <h4 className="text-xl font-medium text-primary mb-4">{strength.title}</h4>
                  <p className="text-ink/70 leading-relaxed text-sm whitespace-pre-line">{strength.desc}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Membership */}
      <section id="membership" className="py-32 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <FadeIn>
            <h2 className="text-sm font-bold tracking-[0.2em] text-secondary uppercase mb-4">Membership</h2>
            <h3 className="text-3xl md:text-4xl font-medium text-primary mb-8">会員制度のご案内</h3>
            <p className="text-ink/70 leading-relaxed mb-16 max-w-2xl mx-auto">
              コーディアス・コーポレーティブでは、私たちの理念に賛同し、<br className="hidden md:block" />
              共に持続可能な未来を創るパートナー（会員）を募集しています。
            </p>
          </FadeIn>

          <div className="mb-20">
            <h4 className="text-xl font-medium text-primary mb-8 border-b border-ink/10 pb-4 inline-block">入会特典</h4>
            <div className="grid md:grid-cols-2 gap-6 text-left">
              {[
                { title: "事務所、設備利用", desc: "事務所、設備の利用が可能です。" },
                { title: "IDカード発行・タオル or 帽子", desc: "" },
              ].map((benefit, idx) => (
                <FadeIn key={idx} delay={idx * 0.1}>
                  <div className="bg-white p-6 rounded-sm shadow-sm border border-ink/5 h-full">
                    <h5 className="text-md font-bold text-primary mb-2 flex items-center">
                      <span className="text-secondary mr-2">✓</span>
                      {benefit.title}
                    </h5>
                    {benefit.desc && <p className="text-ink/70 text-sm leading-relaxed">{benefit.desc}</p>}
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-xl font-medium text-primary mb-8 border-b border-ink/10 pb-4 inline-block">会員価格のご案内</h4>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 text-left">
              {[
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
              ].map((plan, idx) => (
                <FadeIn key={idx} delay={idx * 0.1}>
                  <div className="bg-white p-6 rounded-sm shadow-sm border border-ink/10 h-full flex flex-col hover:border-secondary/50 transition-colors">
                    <h5 className="text-lg font-bold text-primary mb-4 text-center pb-4 border-b border-ink/5">{plan.title}</h5>
                    <div className="mb-6 space-y-2">
                      <div className="flex justify-between items-end">
                        <span className="text-xs text-ink/60">入会金</span>
                        <span className="text-xl font-medium text-primary">{plan.enrollment}</span>
                      </div>
                      <div className="flex justify-between items-end">
                        <span className="text-xs text-ink/60">月額</span>
                        <span className="text-xl font-medium text-secondary">{plan.monthly}</span>
                      </div>
                    </div>
                    <ul className="space-y-3 text-sm text-ink/80 flex-grow">
                      {plan.features.map((feature, fIdx) => (
                        <li key={fIdx} className="flex items-start">
                          <span className="text-secondary mr-2 text-xs mt-1">■</span>
                          <span className="leading-tight">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>
          
          <FadeIn delay={0.4}>
            <div className="mt-16">
              <Link to="/membership-application" className="inline-block bg-primary text-white px-10 py-4 tracking-widest text-sm hover:bg-primary/90 transition-colors">
                入会申し込み
              </Link>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-32 px-6 bg-white">
        <div className="max-w-3xl mx-auto">
          <FadeIn>
            <div className="text-center mb-16">
              <h2 className="text-sm font-bold tracking-[0.2em] text-secondary uppercase mb-4">Contact</h2>
              <h3 className="text-3xl md:text-4xl font-medium text-primary">お問い合わせ</h3>
            </div>
          </FadeIn>

          <FadeIn delay={0.2}>
            <form className="space-y-8" onSubmit={(e) => e.preventDefault()}>
              <div className="grid md:grid-cols-2 gap-8">
                <div className="space-y-2">
                  <label className="text-xs tracking-widest text-ink/60 uppercase">Name</label>
                  <input type="text" className="w-full border-b border-ink/20 py-2 bg-transparent focus:outline-none focus:border-primary transition-colors" placeholder="お名前 / 貴社名" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs tracking-widest text-ink/60 uppercase">Email</label>
                  <input type="email" className="w-full border-b border-ink/20 py-2 bg-transparent focus:outline-none focus:border-primary transition-colors" placeholder="メールアドレス" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-xs tracking-widest text-ink/60 uppercase">Subject</label>
                <select className="w-full border-b border-ink/20 py-2 bg-transparent focus:outline-none focus:border-primary transition-colors text-ink/80">
                  <option>事業に関するお問い合わせ</option>
                  <option>入会に関するお問い合わせ</option>
                  <option>その他のお問い合わせ</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-xs tracking-widest text-ink/60 uppercase">Message</label>
                <textarea rows={4} className="w-full border-b border-ink/20 py-2 bg-transparent focus:outline-none focus:border-primary transition-colors resize-none" placeholder="お問い合わせ内容をご記入ください"></textarea>
              </div>
              <div className="pt-4 text-center">
                <button type="submit" className="bg-primary text-white px-12 py-4 tracking-widest text-sm hover:bg-primary/90 transition-colors inline-flex items-center gap-2">
                  送信する
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </form>
          </FadeIn>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-ink text-white/60 py-16 px-6">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-end">
          <div>
            <h2 className="text-2xl font-medium text-white mb-6 tracking-widest">CORDIAS COOPERATIVE</h2>
            <p className="text-sm leading-loose mb-6">
              一般社団法人コーディアス・コーポレーティブ<br />
              
            </p>
            <div className="flex gap-6 text-sm tracking-widest">
              <Link to="/company-profile" className="hover:text-white transition-colors"></Link>
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            </div>
          </div>
          <div className="md:text-right text-sm">
            <p>&copy; {new Date().getFullYear()} Cordias Cooperative. All Rights Reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
