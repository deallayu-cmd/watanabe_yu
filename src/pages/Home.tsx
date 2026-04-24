import React, { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { Menu, X, ArrowRight, Leaf, Cpu, Users, Briefcase, Shield, Landmark, Globe, MapPin, Train, Car, Mail } from 'lucide-react';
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

const ParallaxImage = ({ src, alt, className = "", overlayClass = "bg-primary/10 group-hover:bg-transparent" }: { src: string, alt: string, className?: string, overlayClass?: string }) => {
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
      <div className={`absolute inset-0 transition-colors duration-500 ${overlayClass}`}></div>
    </div>
  );
};

export default function Home() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [formStatus, setFormStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [formMessage, setFormMessage] = useState('');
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

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFormStatus('submitting');
    setFormMessage('');

    const formData = new FormData(e.currentTarget);
    const formElement = e.currentTarget;

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: formData,
      });

      const data = await response.json();

      if (data.success) {
        setFormStatus('success');
        setFormMessage('お問い合わせを送信しました。\nありがとうございます。担当者より折り返しご連絡いたします。');
        formElement.reset();
      } else {
        setFormStatus('error');
        setFormMessage('送信に失敗しました。お手数ですが、もう一度お試しください。');
      }
    } catch {
      setFormStatus('error');
      setFormMessage('通信エラーが発生しました。ネットワーク接続をご確認のうえ、再度お試しください。');
    }
  };

  return (
    <div className="min-h-screen bg-base text-ink font-sans selection:bg-secondary selection:text-white">
      {/* Navbar */}
      <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${isScrolled ? 'bg-white/95 backdrop-blur-md shadow-sm py-4' : 'bg-transparent py-6'}`}>
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
          <a href="#top" className={`group flex items-center gap-3 transition-colors duration-500 ${isScrolled ? 'text-primary' : 'text-white'}`}>
            <img 
              src="/logo.png" 
              alt="コーディアス・コーポレーティブログ" 
              className="w-10 h-10 object-contain"
              onError={(e) => {
                // フォールバック: 画像が見つからない場合は非表示
                (e.target as HTMLImageElement).style.display = 'none';
              }}
            />
            <div className="flex flex-col">
              <span className={`text-[10px] md:text-xs font-medium tracking-widest leading-tight transition-colors duration-500 ${isScrolled ? 'text-primary' : 'text-white'}`}>一般社団法人</span>
              <span className="font-bold tracking-widest text-sm md:text-base leading-tight transition-colors duration-500" style={{ color: isScrolled ? '#1A3622' : '#FFFFFF' }}>コーディアス・コーポレーティブ</span>
            </div>
          </a>
          
          {/* Desktop Nav */}
          <nav className="hidden lg:flex gap-4 xl:gap-8 items-center">
            <a href="#top" className={`text-sm font-medium tracking-widest hover:text-secondary transition-colors ${isScrolled ? 'text-primary' : 'text-white/90'}`}>
              TOP
            </a>
            <a href="#services" className={`text-sm font-medium tracking-widest hover:text-secondary transition-colors ${isScrolled ? 'text-primary' : 'text-white/90'}`}>
              事業案内
            </a>
            <a href="#membership" className={`text-sm font-medium tracking-widest hover:text-secondary transition-colors ${isScrolled ? 'text-primary' : 'text-white/90'}`}>
              会員制度
            </a>
            <a href="#company" className={`text-sm font-medium tracking-widest hover:text-secondary transition-colors ${isScrolled ? 'text-primary' : 'text-white/90'}`}>
              法人案内
            </a>
            <a href="#contact" className={`text-sm font-medium tracking-widest hover:text-secondary transition-colors ${isScrolled ? 'text-primary' : 'text-white/90'}`}>
              お問い合わせ/お申込み
            </a>
          </nav>

          {/* Mobile Menu Toggle */}
          <button 
            className="lg:hidden z-50 transition-colors duration-500"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? (
              <X className={isScrolled || isMobileMenuOpen ? 'text-primary' : 'text-white'} />
            ) : (
              <Menu className={isScrolled ? 'text-primary' : 'text-white'} />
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
        <a href="#top" onClick={() => setIsMobileMenuOpen(false)} className="text-2xl font-light tracking-widest text-primary hover:text-secondary transition-colors">
          TOP
        </a>
        <a href="#services" onClick={() => setIsMobileMenuOpen(false)} className="text-2xl font-light tracking-widest text-primary hover:text-secondary transition-colors">
          事業案内
        </a>
        <a href="#membership" onClick={() => setIsMobileMenuOpen(false)} className="text-2xl font-light tracking-widest text-primary hover:text-secondary transition-colors">
          会員制度
        </a>
        <a href="#company" onClick={() => setIsMobileMenuOpen(false)} className="text-2xl font-light tracking-widest text-primary hover:text-secondary transition-colors">
          法人案内
        </a>
        <a href="#contact" onClick={() => setIsMobileMenuOpen(false)} className="text-2xl font-light tracking-widest text-primary hover:text-secondary transition-colors">
          お問い合わせ/お申込み
        </a>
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
            <div className="flex flex-col items-center justify-center mb-16">
              <h2 className="text-sm font-bold tracking-[0.2em] text-secondary uppercase mb-4">About Us</h2>
              <h3 className="text-3xl md:text-4xl font-medium text-primary mb-6">理念とビジョン</h3>
              <div className="w-12 h-[1px] bg-secondary/50"></div>
            </div>
          </FadeIn>
          <FadeIn delay={0.2}>
            <div className="text-lg md:text-xl leading-loose text-ink/80 font-light text-balance space-y-12">
              <div className="space-y-8">
                <p className="text-2xl md:text-3xl font-medium text-primary tracking-[0.15em] leading-relaxed">
                  <span className="text-xl md:text-2xl text-secondary tracking-[0.2em] mb-3 inline-block">心からの・・・</span><br />
                  人とひとの繋がり
                </p>
                <p>
                  会員様が主役になり、新しいビジネスに挑戦する<br className="hidden md:block" />
                  わたしたちはそんな方々を応援しています。
                </p>
              </div>
              <div className="space-y-8 text-left inline-block">
                <div>
                  <h4 className="font-medium text-primary text-xl mb-2">1．耕作放棄地と里山</h4>
                  <p className="text-base md:text-lg text-ink/70">
                    耕作放棄地、空き家の再生<br className="hidden md:block" />
                    森林浴に連なる里山づくりにより<br className="hidden md:block" />
                    地域社会に新たな価値を生みす。
                  </p>
                </div>
                <div>
                  <h4 className="font-medium text-primary text-xl mb-2">2．技術と人材の融合</h4>
                  <p className="text-base md:text-lg text-ink/70">
                    ドローン、コーティング技術、人材支援など、<br className="hidden md:block" />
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
          <FadeIn delay={0.4}>
            <div className="mt-16 text-center">
              <a href="#contact" className="inline-block bg-primary text-white px-10 py-4 tracking-widest text-sm hover:bg-primary/90 transition-colors">
                お問い合わせ
              </a>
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
              <h3 className="text-3xl md:text-4xl font-medium text-primary">事業案内</h3>
              <p className="mt-4 text-ink/60 tracking-wider">会員事業とコーティング・サービス</p>
            </div>
          </FadeIn>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {[
              {
                title: "耕作放棄地の活用",
                desc: "有機農法で始める1区間からの米・野菜作り\n使われなくなった田んぼや畑を\n農業をやりたい個人や企業で活用できます。\n農機具、肥料無料貸出し",
                img: "https://images.unsplash.com/photo-1500937386664-56d1dfef3854?q=80&w=2070&auto=format&fit=crop",
                icon: <Leaf className="w-6 h-6" />
              },
              {
                title: "ドローン事業",
                desc: "ライセンス習得後のビジネス・マッチング\n実践に必要な法令座学と実技の指導\n初めての方には、\n個別指導のライセンス習得講座",
                img: "https://images.unsplash.com/photo-1508614589041-895b88991e3e?q=80&w=2000&auto=format&fit=crop",
                icon: <Cpu className="w-6 h-6" />
              },
              {
                title: "森林浴 / 里山事業",
                desc: "森林ウオーキングの先で\n森の中で木々を見上げ、森の中で寝る\n自然との調和、ストレスから開放\nそんなひとときの休憩地",
                img: "https://images.unsplash.com/photo-1511497584788-876760111969?q=80&w=2000&auto=format&fit=crop",
                icon: <Leaf className="w-6 h-6" />
              },
              {
                title: "STEP UP支援",
                desc: "悩み相談\nヒューマン・サポート\nビジネス・トライアル",
                img: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=2000&auto=format&fit=crop",
                icon: <Users className="w-6 h-6" />
              },
              {
                title: "経営コンサルタント",
                desc: "現場の組織マネジメント\nビジネス・コンサル、法務を\nそれぞれ年1回の訪問サポートいたします。",
                img: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=2000&auto=format&fit=crop",
                icon: <Briefcase className="w-6 h-6" />
              },
              {
                title: "コーティング事業の\n連携・提携",
                desc: "自社開発のコーティング素材\n車の定期メンテナンス・サブスクサービス\n空間バリア、消臭、抗菌",
                img: "/coting.png",
                icon: <Car className="w-6 h-6" />
              }
            ].map((service, idx) => (
              <FadeIn key={idx} delay={idx * 0.1}>
                <div className="group cursor-pointer h-full flex flex-col">
                  <ParallaxImage 
                    src={service.img} 
                    alt={service.title} 
                    className="aspect-[4/3] mb-6 rounded-sm" 
                    overlayClass={(service as any).overlayClass}
                  />
                  <div className="flex items-start gap-4 flex-1 flex-col sm:flex-row">
                    <div className="text-secondary mt-1 hidden sm:block">{service.icon}</div>
                    <div className="flex flex-col flex-1 h-full">
                      <div className="flex items-center gap-3 mb-3">
                        <div className="text-secondary sm:hidden">{service.icon}</div>
                        <h4 className="text-xl font-medium text-primary">{service.title}</h4>
                      </div>
                      <p className="text-ink/70 leading-relaxed text-sm whitespace-pre-line mb-6">{service.desc}</p>
                      {(service as any).link && (
                        <div className="mt-auto pt-2">
                          <a href={(service as any).link} className="inline-flex items-center gap-2 text-sm font-medium text-secondary hover:text-primary transition-colors">
                            詳細を見る <ArrowRight className="w-4 h-4" />
                          </a>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>

          <FadeIn delay={0.4}>
            <div className="mt-16 text-center">
              <a 
                href="https://docs.google.com/forms/d/e/1FAIpQLScI_lJlyRhmI0pZbG3t_X-Et3u3D_2dDr6ONtUKeMDmqw-iVQ/viewform?usp=sharing&ouid=114321986410928329798" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="inline-block bg-primary text-white px-10 py-4 tracking-widest text-sm hover:bg-primary/90 transition-colors"
              >
                入会申し込み
              </a>
            </div>
          </FadeIn>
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
                title: "三者連携",
                desc: "行政・地元・専門家・実働部隊が揃った「実行可能な体制」である\n地主・地域住民、\n行政・自治体、\n学校・教育機関",
                icon: <Globe className="w-8 h-8" />
              },
              {
                title: "一般社団法人曙会\n静岡支部",
                desc: "全国規模で活動する\n地域・社会貢献活動を行っている団体です。\n当法人は曙会の静岡支部として活動しています\n詳しくはお問い合わせください。",
                icon: <Users className="w-8 h-8" />
              },
              {
                title: "評議会との連携",
                desc: "評議会名「新嘗祭」のメンバーとして\n地域の米づくりや空き家を活用した活動を\n共に進めていきます。",
                icon: <Landmark className="w-8 h-8" />
              }
            ].map((strength, idx) => (
              <FadeIn key={idx} delay={idx * 0.1} className="h-full">
                <div className="bg-white p-10 h-full rounded-sm shadow-sm border border-ink/5 hover:border-secondary/30 transition-colors group">
                  <div className="text-secondary mb-6 bg-secondary/10 w-16 h-16 flex items-center justify-center rounded-full group-hover:scale-110 transition-transform">
                    {strength.icon}
                  </div>
                  <h4 className="text-xl font-medium text-primary mb-4 whitespace-pre-line">{strength.title}</h4>
                  <p className="text-ink/70 leading-relaxed text-sm whitespace-pre-line">{strength.desc}</p>
                </div>
              </FadeIn>
            ))}
          </div>

          <FadeIn delay={0.4}>
            <div className="mt-16 text-center">
              <a 
                href="#contact" 
                className="inline-block bg-primary text-white px-12 py-4 tracking-widest text-sm hover:bg-primary/90 transition-colors"
              >
                お問い合わせ
              </a>
            </div>
          </FadeIn>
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
                { title: "IDカード発行・オリジナルグッズ", desc: "" },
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
        </div>
      </section>

      {/* Company Profile */}
      <section id="company" className="py-32 px-6 bg-white">
        <div className="max-w-5xl mx-auto">
          <FadeIn>
            <div className="text-center mb-20">
              <h2 className="text-sm font-bold tracking-[0.2em] text-secondary uppercase mb-4">Company</h2>
              <h3 className="text-3xl md:text-4xl font-medium text-primary mb-8">法人案内</h3>
            </div>
          </FadeIn>

          <div className="grid lg:grid-cols-2 gap-16">
            <FadeIn delay={0.1}>
              <div className="bg-white p-8 md:p-12 rounded-sm shadow-sm border border-ink/5 h-full">
                <h4 className="text-xl font-medium text-primary mb-8 border-b border-ink/10 pb-4">法人概要</h4>
                <dl className="divide-y divide-ink/10">
                  <div className="py-5 flex flex-col sm:flex-row sm:gap-4">
                    <dt className="w-32 font-medium text-ink/70 shrink-0">法人名</dt>
                    <dd className="text-ink">一般社団法人コーディアス・コーポレーティブ</dd>
                  </div>
                  <div className="py-5 flex flex-col sm:flex-row sm:gap-4">
                    <dt className="w-32 font-medium text-ink/70 shrink-0">代表理事</dt>
                    <dd className="text-ink">横井一樹</dd>
                  </div>
                  <div className="py-5 flex flex-col sm:flex-row sm:gap-4">
                    <dt className="w-32 font-medium text-ink/70 shrink-0">設立年月日</dt>
                    <dd className="text-ink">2026年2月6日</dd>
                  </div>
                  <div className="py-5 flex flex-col sm:flex-row sm:gap-4">
                    <dt className="w-32 font-medium text-ink/70 shrink-0">所在地</dt>
                    <dd className="text-ink">〒410-0007 静岡県沼津市西沢田 724-1</dd>
                  </div>
                  <div className="py-5 flex flex-col sm:flex-row sm:gap-4">
                    <dt className="w-32 font-medium text-ink/70 shrink-0">メール</dt>
                    <dd className="text-ink">info@cordias.com</dd>
                  </div>
                </dl>
              </div>
            </FadeIn>

            <FadeIn delay={0.2}>
              <div className="bg-white p-8 md:p-12 rounded-sm shadow-sm border border-ink/5 h-full">
                <h4 className="text-xl font-medium text-primary mb-8 border-b border-ink/10 pb-4">アクセス</h4>
                <div className="space-y-8">
                  <div>
                    <h5 className="font-bold text-ink mb-2 flex items-center gap-2">
                      <MapPin className="w-5 h-5 text-secondary" />
                      所在地
                    </h5>
                    <p className="text-ink/80 text-sm pl-7 mb-4">〒410-0007 静岡県沼津市西沢田 724-1</p>
                    <div className="w-full h-64 bg-ink/5 rounded-sm overflow-hidden mt-4">
                      <iframe 
                        src="https://maps.google.com/maps?q=静岡県沼津市西沢田724-1&t=&z=15&ie=UTF8&iwloc=&output=embed" 
                        width="100%" 
                        height="100%" 
                        style={{ border: 0 }} 
                        allowFullScreen 
                        loading="lazy" 
                        referrerPolicy="no-referrer-when-downgrade"
                        title="Google Maps - 所在地"
                      ></iframe>
                    </div>
                  </div>
                  
                  <div>
                    <h5 className="font-bold text-ink mb-3 flex items-center gap-2">
                      <Train className="w-5 h-5 text-secondary" />
                      公共交通機関をご利用の場合
                    </h5>
                    <ul className="space-y-3 text-sm text-ink/80 pl-7">
                      <li className="flex flex-col gap-1">
                        <span className="font-medium text-ink">JR 沼津駅よりバス利用</span>
                        <span className="text-ink/60">→ 「西沢田」または周辺停留所で下車、徒歩圏内</span>
                      </li>
                      <li className="flex flex-col gap-1">
                        <span className="font-medium text-ink">JR 片浜駅からタクシー利用</span>
                        <span className="text-ink/60">→ 約 10〜15 分程度</span>
                      </li>
                    </ul>
                    <p className="text-xs text-ink/60 mt-4 pl-7 leading-relaxed">
                      ※周辺は住宅地・農地が混在するエリアのため、<br className="hidden sm:block" />
                      初めてお越しの際は地図アプリの利用をおすすめします。
                    </p>
                  </div>

                  <div>
                    <h5 className="font-bold text-ink mb-3 flex items-center gap-2">
                      <Car className="w-5 h-5 text-secondary" />
                      自動車でお越しの場合
                    </h5>
                    <ul className="space-y-2 text-sm text-ink/80 list-disc list-inside pl-7">
                      <li>東名高速「沼津 IC」より約 20 分</li>
                      <li>新東名「長泉沼津 IC」より約 25 分</li>
                      <li>国道 1 号線・国道 414 号線からアクセス良好</li>
                      <li>敷地内に駐車スペースあり（大型車両も相談可）</li>
                    </ul>
                  </div>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-32 px-6">
        <div className="max-w-3xl mx-auto">
          <FadeIn>
            <div className="text-center mb-16">
              <h2 className="text-sm font-bold tracking-[0.2em] text-secondary uppercase mb-4">Contact</h2>
              <h3 className="text-3xl md:text-4xl font-medium text-primary">お問い合わせ</h3>
            </div>
          </FadeIn>

          <FadeIn delay={0.2}>
            {formStatus === 'success' ? (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-center py-16"
              >
                <div className="w-20 h-20 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-8">
                  <Mail className="w-10 h-10 text-secondary" />
                </div>
                <p className="text-xl font-medium text-primary mb-4 whitespace-pre-line">{formMessage}</p>
                <button
                  onClick={() => { setFormStatus('idle'); setFormMessage(''); }}
                  className="mt-8 text-sm text-secondary hover:text-primary transition-colors tracking-widest inline-flex items-center gap-2"
                >
                  新しいお問い合わせ
                  <ArrowRight className="w-4 h-4" />
                </button>
              </motion.div>
            ) : (
              <form className="space-y-8" onSubmit={handleSubmit}>
                <input type="hidden" name="access_key" value="471622a4-08fa-4a78-8f8d-a7f74564ff9b" />
                {/* Web3Forms スパム対策用ハニーポット */}
                <input type="checkbox" name="botcheck" className="hidden" style={{ display: 'none' }} />
                <div className="grid md:grid-cols-2 gap-8">
                  <div className="space-y-2">
                    <label className="text-xs tracking-widest text-ink/60 uppercase">Name</label>
                    <input type="text" name="name" required className="w-full border-b border-ink/20 py-2 bg-transparent focus:outline-none focus:border-primary transition-colors" placeholder="お名前 / 貴社名" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs tracking-widest text-ink/60 uppercase">Email</label>
                    <input type="email" name="email" required className="w-full border-b border-ink/20 py-2 bg-transparent focus:outline-none focus:border-primary transition-colors" placeholder="メールアドレス" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-xs tracking-widest text-ink/60 uppercase">Subject</label>
                  <select name="subject" required className="w-full border-b border-ink/20 py-2 bg-transparent focus:outline-none focus:border-primary transition-colors text-ink/80">
                    <option>事業に関するお問い合わせ</option>
                    <option>入会に関するお問い合わせ</option>
                    <option>その他のお問い合わせ</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-xs tracking-widest text-ink/60 uppercase">Message</label>
                  <textarea name="message" required rows={4} className="w-full border-b border-ink/20 py-2 bg-transparent focus:outline-none focus:border-primary transition-colors resize-none" placeholder="お問い合わせ内容をご記入ください"></textarea>
                </div>

                {formStatus === 'error' && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-red-50 border border-red-200 text-red-700 px-6 py-4 rounded-sm text-sm text-center"
                  >
                    {formMessage}
                  </motion.div>
                )}

                <div className="pt-4 text-center">
                  <button
                    type="submit"
                    disabled={formStatus === 'submitting'}
                    className="bg-primary text-white px-12 py-4 tracking-widest text-sm hover:bg-primary/90 transition-colors inline-flex items-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed"
                  >
                    {formStatus === 'submitting' ? (
                      <>
                        <svg className="animate-spin w-4 h-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        送信中...
                      </>
                    ) : (
                      <>
                        送信する
                        <ArrowRight className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}
          </FadeIn>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-ink text-white/60 py-16 px-6">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-end">
          <div>
            <div className="flex items-center gap-3 mb-6">
              <img 
                src="/logo.png" 
                alt="コーディアス・コーポレーティブログ" 
                className="w-12 h-12 object-contain brightness-0 invert"
                onError={(e) => {
                  (e.target as HTMLImageElement).style.display = 'none';
                }}
              />
              <div className="flex flex-col">
                <span className="text-xs font-medium tracking-widest leading-tight text-white/80">一般社団法人</span>
                <span className="text-xl font-bold tracking-widest text-white leading-tight">コーディアス・コーポレーティブ</span>
              </div>
            </div>
            <p className="text-sm leading-loose mb-6">
              一般社団法人コーディアス・コーポレーティブ<br />
              
            </p>
            <div className="flex gap-6 text-sm tracking-widest">
              <Link to="/company-profile" className="hover:text-white transition-colors"></Link>
              <Link to="/privacy-policy" className="hover:text-white transition-colors">Privacy Policy</Link>
              <Link to="/terms" className="hover:text-white transition-colors">Terms of Service</Link>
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
