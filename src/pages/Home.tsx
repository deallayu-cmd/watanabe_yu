import React, { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { Menu, X, ArrowRight, Leaf, Cpu, Users, Briefcase, Shield, Landmark, Globe, MapPin, Train, Car, Mail } from 'lucide-react';
import * as LucideIcons from 'lucide-react';
import { Link } from 'react-router-dom';
import AnnouncementSection from './AnnouncementSection';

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
  const [isSponsorModalOpen, setIsSponsorModalOpen] = useState(false);
  const [formStatus, setFormStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [formMessage, setFormMessage] = useState('');
  const { scrollY } = useScroll();
  const heroY = useTransform(scrollY, [0, 1000], [0, 400]);
  const heroOpacity = useTransform(scrollY, [0, 500], [1, 0]);

  const [pageData, setPageData] = useState<any>(null);



  const getSection = (type: string) => pageData?.sections?.find((s: any) => s.type === type);
  
  const heroData = getSection('hero')?.content || {
    title: "人とひとを繋ぐ拠点",
    subtitle: "一般社団法人コーディアス・コーポレーティブ",
    bgImage: "https://images.unsplash.com/photo-1473448912268-2022ce9509d8?q=80&w=2041&auto=format&fit=crop"
  };
  
  const aboutData = getSection('about')?.content || {
    heading: "About Us",
    title: "理念とビジョン",
    subtitle: "心からの・・・\n人とひとの繋がり",
    description: "を理念とする社団法人（志を同じくする人の集まり）です。\n\n地域の和と新しい価値を共に創る共同体\n私たちは、集まった人たちが事業を広げていけるよう、\n土台づくりと、活動を支える柱となるよう努めています。\n里山や、耕作放棄地を復活させ、\n技術と人を繋ぎ、地域と共に育つ、経済モデルの創出に取り組みます。"
  };
  const aboutItems = getSection('about')?.items || [
    { title: "1．里山事業", description: "里山の復活\n広大な自然との調和\n耕作放棄地、空き家の再生など\n地域社会に新たな価値を生み出す。" },
    { title: "2．技術と人材の融合", description: "ドローン、コーティング技術、人材支援など、\n多様な専門性を持つメンバーが協働し、地域課題を技術で解決する。" },
    { title: "3．地域とともに育つ経済モデルの創出", description: "地域の人々が参加し、学び、働き、\n地域全体が豊かになる仕組みをつくる。" }
  ];

  const servicesData = getSection('services')?.content || {
    heading: "Core Services",
    title: "事業案内",
    subtitle: "里山・技術・地域を未来につなぐ",
    linkUrl: "https://docs.google.com/forms/d/e/1FAIpQLScI_lJlyRhmI0pZbG3t_X-Et3u3D_2dDr6ONtUKeMDmqw-iVQ/viewform?usp=sharing&ouid=114321986410928329798",
    linkText: "入会申し込み",
    items: [
      {
        title: "里山\n(里山、耕作放棄地、リトリート)",
        desc: "・ウッドチップの遊歩道を整備し、はだしで歩ける散策路を人の手で整備。自然への影響を最小限に抑えつつ、新たな滞在価値を創出します。\n・地域祭事の復活祭や地域行事の運営を通じ、多世代が自然に里山に関われるコミュニティを形成します。\n・耕作放棄地、放置された田畑を復活させ管理が困難な農地等を一括受託。仲間と共に持続可能な整備・耕作を実現します。空き家等の管理、活用も連携されます。\n・リトリート、森林の中を歩き五感で感じる体験を通して、心と身体を整えていきます。",
        img: "https://images.unsplash.com/photo-1511497584788-876760111969?q=80&w=2000&auto=format&fit=crop",
        iconName: "Leaf"
      },
      {
        title: "技術",
        desc: "【ドローン活用】\nドローン、ライセンスをお持ちの方、より活躍できる場を作りませんか？\n産業用ドローンから、空撮、建物の点検。最新の法令相談のサポートも行います。\n\n【コーティング技術】\n先端技術を活用したコーティングによって、施設、設備、様々な素材を保護し、耐久性・安全性・衛生の向上を目指します。",
        img: "https://images.unsplash.com/photo-1508614589041-895b88991e3e?q=80&w=2000&auto=format&fit=crop",
        iconName: "Cpu"
      },
      {
        title: "地域活性\n(みんなの公園)",
        desc: "皆がつながる新しい居場所づくりをしています。\n\n※沼津市子どもの居場所づくり後援制度認定",
        img: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=2000&auto=format&fit=crop",
        iconName: "Users"
      }
    ]
  };

  const strengthsData = getSection('strengths')?.content || {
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
  };

  const membershipData = getSection('membership')?.content || {
    heading: "Membership",
    title: "会員・協賛・寄付のご案内",
    description: "農地里山や未来の「担い手」に\nなってみませんか？\n個人・企業問わず、仲間として参加してくれる方を募集しています。\n\n一般社団法人コーディアス・コーポレーティブでは、農地、里山、空き家や未利用地の活用以外にも、子どもの居場所事業なども展開しており、皆様の支援を必要としております。\n会員や協賛以外でも、各種機材や、たとえば食品の寄付なども、子ども食堂など適切な用途で活用させていただきます。",
    plans: [
      { 
        title: "個人会員", 
        priceLabel: "月額",
        price: "3,000円"
      },
      { 
        title: "企業会員", 
        priceLabel: "月額",
        price: "（未定）"
      },
      { 
        title: "協賛", 
        priceLabel: "一口",
        price: "30,000円"
      },
      { 
        title: "寄付", 
        priceLabel: "寄付",
        price: "まずはご相談ください"
      }
    ]
  };

  const companyData = getSection('company')?.content || {
    heading: "Company",
    title: "法人案内",
    companyName: "一般社団法人コーディアス・コーポレーティブ",
    director: "横井一樹",
    established: "2026年2月6日",
    address: "〒410-0007 静岡県沼津市西沢田 724-1",
    email: "info@cordias.com",
    mapUrl: "https://maps.google.com/maps?q=静岡県沼津市西沢田724-1&t=&z=15&ie=UTF8&iwloc=&output=embed"
  };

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
            src={heroData.bgImage} 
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
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight tracking-tight mb-6 text-balance whitespace-pre-line"
          >
            {heroData.title}
          </motion.h1>
          <motion.p 

            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.8 }}
            className="text-white/90 text-lg md:text-xl tracking-widest font-light mt-8 whitespace-pre-line"
          >
            {heroData.subtitle}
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
              <h2 className="text-sm font-bold tracking-[0.2em] text-secondary uppercase mb-4">{aboutData.heading}</h2>
              <h3 className="text-3xl md:text-4xl font-medium text-primary mb-6">{aboutData.title}</h3>
              <div className="w-12 h-[1px] bg-secondary/50"></div>
            </div>
          </FadeIn>
          <FadeIn delay={0.2}>
            <div className="text-lg md:text-xl leading-loose text-ink/80 font-light text-balance space-y-12">
              <div className="space-y-12">
                <p className="text-2xl md:text-3xl font-medium text-primary tracking-[0.15em] leading-relaxed whitespace-pre-line">
                  <span className="text-xl md:text-2xl text-secondary tracking-[0.2em] mb-3 inline-block">{(aboutData.subtitle || '').split('\n')[0]}</span><br />
                  <span className="text-3xl md:text-4xl tracking-[0.15em]">{(aboutData.subtitle || '').split('\n').slice(1).join('\n')}</span>
                </p>
                <div className="whitespace-pre-line">
                  {aboutData.description.split('\n\n').map((paragraph: string, i: number) => (
                    <div key={i} className={i === 0 ? "font-medium text-primary text-xl md:text-2xl mb-12 tracking-wider" : "bg-white p-8 md:p-12 rounded-sm shadow-md border-t-4 border-secondary text-left relative"}>
                      {i !== 0 ? (
                        <>
                          <h4 className="text-xl md:text-2xl font-bold text-primary mb-6 tracking-widest">{paragraph.split('\n')[0]}</h4>
                          <p className="text-lg md:text-xl text-ink/80 leading-loose">
                            {paragraph.split('\n').slice(1).join('\n')}
                          </p>
                        </>
                      ) : (
                        <p>{paragraph}</p>
                      )}
                    </div>
                  ))}
                </div>
              </div>
              <div className="space-y-8 text-left inline-block">
                {(aboutData.items || aboutItems).map((item: any, idx: number) => (
                  <div key={idx}>
                    <h4 className="font-medium text-primary text-xl mb-2">{item.title}</h4>
                    <p className="text-base md:text-lg text-ink/70 whitespace-pre-line">
                      {item.description}
                    </p>
                  </div>
                ))}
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
              <h2 className="text-sm font-bold tracking-[0.2em] text-secondary uppercase mb-4">{servicesData.heading}</h2>
              <h3 className="text-3xl md:text-4xl font-medium text-primary">{servicesData.title}</h3>
              <p className="mt-4 text-ink/60 tracking-wider">{servicesData.subtitle}</p>
            </div>
          </FadeIn>

          <div className={`grid grid-cols-1 md:grid-cols-2 gap-10 ${
            (servicesData.items || []).length % 3 === 0 ? 'lg:grid-cols-3' : 'lg:grid-cols-2 max-w-5xl mx-auto'
          }`}>
            {(servicesData.items || []).map((service: any, idx: number) => {
              const IconComponent = (LucideIcons as any)[service.iconName];
              const renderedIcon = IconComponent ? <IconComponent className="w-6 h-6" /> : null;
              return (
              <FadeIn key={idx} delay={idx * 0.1}>
                <div className="group cursor-pointer h-full flex flex-col">
                  <ParallaxImage 
                    src={service.img} 
                    alt={service.title} 
                    className="aspect-[4/3] mb-6 rounded-sm" 
                    overlayClass={(service as any).overlayClass}
                  />
                  <div className="flex items-start gap-4 flex-1 flex-col sm:flex-row">
                    <div className="text-secondary mt-1 hidden sm:block">{renderedIcon}</div>
                    <div className="flex flex-col flex-1 h-full">
                      <div className="flex items-center gap-3 mb-3">
                        <div className="text-secondary sm:hidden">{renderedIcon}</div>
                        <h4 className="text-xl font-medium text-primary whitespace-pre-line">{service.title}</h4>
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
            )})}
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

{/* Announcement Section */}
{getSection('announcement')?.content && (
  <AnnouncementSection content={getSection('announcement').content} />
)}

      {/* Strengths */}
      <section id="strengths" className="py-32 px-6 bg-ink/5">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <FadeIn>
              <h2 className="text-sm font-bold tracking-[0.2em] text-secondary uppercase mb-4">{strengthsData.heading}</h2>
              <h3 className="text-3xl md:text-4xl font-medium text-primary">{strengthsData.title}</h3>
              <p className="mt-4 text-ink/60 tracking-wider">{strengthsData.subtitle}</p>
            </FadeIn>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {(strengthsData.items || []).map((strength: any, idx: number) => {
              const IconComponent = (LucideIcons as any)[strength.iconName];
              const renderedIcon = IconComponent ? <IconComponent className="w-8 h-8" /> : null;
              return (
              <FadeIn key={idx} delay={idx * 0.1} className="h-full">
                <div className="bg-white p-10 h-full rounded-sm shadow-sm border border-ink/5 hover:border-secondary/30 transition-colors group">
                  <div className="text-secondary mb-6 bg-secondary/10 w-16 h-16 flex items-center justify-center rounded-full group-hover:scale-110 transition-transform">
                    {renderedIcon}
                  </div>
                  <h4 className="text-xl font-medium text-primary mb-4 whitespace-pre-line">{strength.title}</h4>
                  <p className="text-ink/70 leading-relaxed text-sm whitespace-pre-line">{strength.desc}</p>
                </div>
              </FadeIn>
            )})}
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
            <h2 className="text-sm font-bold tracking-[0.2em] text-secondary uppercase mb-4">{membershipData.heading}</h2>
            <h3 className="text-3xl md:text-4xl font-medium text-primary mb-8">{membershipData.title}</h3>
            <p className="text-ink/70 leading-relaxed mb-16 max-w-2xl mx-auto whitespace-pre-line">
              {membershipData.description}
            </p>
          </FadeIn>

          <div className="mb-10">
            <div className={`grid gap-6 text-left ${
              (membershipData.plans || []).length === 1 
                ? 'grid-cols-1 md:max-w-md mx-auto' 
                : 'md:grid-cols-2 lg:grid-cols-4'
            }`}>
              {(membershipData.plans || []).map((plan: any, idx: number) => (
                <FadeIn key={idx} delay={idx * 0.1}>
                  <div className="bg-white p-8 rounded-sm shadow-sm border border-ink/10 h-full flex flex-col hover:border-secondary/50 transition-colors text-center">
                    <h5 className="text-xl font-bold text-primary mb-6 pb-6 border-b border-ink/5 whitespace-pre-line">{plan.title}</h5>
                    <div className="mt-auto flex flex-col items-center justify-center space-y-2">
                      <span className="text-sm font-medium text-ink/60 tracking-widest">{plan.priceLabel}</span>
                      <span className="text-2xl md:text-3xl font-bold text-secondary tracking-tight">{plan.price}</span>
                    </div>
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
              <h2 className="text-sm font-bold tracking-[0.2em] text-secondary uppercase mb-4">{companyData.heading}</h2>
              <h3 className="text-3xl md:text-4xl font-medium text-primary mb-8">{companyData.title}</h3>
            </div>
          </FadeIn>

          <div className="grid lg:grid-cols-2 gap-16">
            <FadeIn delay={0.1}>
              <div className="bg-white p-8 md:p-12 rounded-sm shadow-sm border border-ink/5 h-full">
                <h4 className="text-xl font-medium text-primary mb-8 border-b border-ink/10 pb-4">法人概要</h4>
                <dl className="divide-y divide-ink/10">
                  <div className="py-5 flex flex-col sm:flex-row sm:gap-4">
                    <dt className="w-32 font-medium text-ink/70 shrink-0">法人名</dt>
                    <dd className="text-ink whitespace-pre-line">{companyData.companyName}</dd>
                  </div>
                  <div className="py-5 flex flex-col sm:flex-row sm:gap-4">
                    <dt className="w-32 font-medium text-ink/70 shrink-0">代表理事</dt>
                    <dd className="text-ink whitespace-pre-line">{companyData.director}</dd>
                  </div>
                  <div className="py-5 flex flex-col sm:flex-row sm:gap-4">
                    <dt className="w-32 font-medium text-ink/70 shrink-0">設立年月日</dt>
                    <dd className="text-ink whitespace-pre-line">{companyData.established}</dd>
                  </div>
                  <div className="py-5 flex flex-col sm:flex-row sm:gap-4">
                    <dt className="w-32 font-medium text-ink/70 shrink-0">所在地</dt>
                    <dd className="text-ink whitespace-pre-line">{companyData.address}</dd>
                  </div>
                  <div className="py-5 flex flex-col sm:flex-row sm:gap-4">
                    <dt className="w-32 font-medium text-ink/70 shrink-0">メール</dt>
                    <dd className="text-ink whitespace-pre-line">{companyData.email}</dd>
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

      {/* Sponsorship Banner */}
      <section className="py-20 px-6 bg-secondary/5 relative overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-10">
          <img src="https://images.unsplash.com/photo-1473448912268-2022ce9509d8?q=80&w=2041&auto=format&fit=crop" alt="Nature" className="w-full h-full object-cover" />
        </div>
        <div className="max-w-4xl mx-auto relative z-10 text-center">
          <FadeIn>
            <h3 className="text-2xl md:text-3xl font-bold text-primary mb-4 tracking-widest">協賛募集中</h3>
            <p className="text-ink/80 mb-8 text-lg font-medium">みんなで地域のふるさとづくりをしませんか？</p>
            <button 
              onClick={() => setIsSponsorModalOpen(true)}
              className="inline-block bg-secondary text-white px-12 py-4 rounded-sm font-bold shadow-sm hover:shadow-md hover:bg-secondary/90 transition-all hover:-translate-y-1 tracking-widest"
            >
              詳細を見る
            </button>
          </FadeIn>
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
                    <option>協賛の申し込み</option>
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

              <div className="flex flex-col">
                <span className="text-xs font-medium tracking-widest leading-tight text-white/80">一般社団法人</span>
                <span className="text-xl font-bold tracking-widest text-white leading-tight">コーディアス・コーポレーティブ</span>
              </div>
            </div>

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

      {/* Sponsorship Modal */}
      {isSponsorModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity" onClick={() => setIsSponsorModalOpen(false)}></div>
          <div className="relative w-full max-w-3xl bg-white rounded-sm shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
            <div className="p-4 sm:p-6 border-b border-ink/10 flex justify-between items-center bg-base/50">
              <h3 className="font-bold text-xl text-primary tracking-widest">協賛募集のご案内</h3>
              <button onClick={() => setIsSponsorModalOpen(false)} className="text-ink/50 hover:text-ink transition-colors p-2"><X className="w-6 h-6" /></button>
            </div>
            
            <div className="flex-1 overflow-y-auto p-6 sm:p-10 space-y-12">
              <div className="text-center">
                <h4 className="text-2xl sm:text-3xl font-bold text-primary mb-6 leading-relaxed">
                  みんなで<br />
                  地域のふるさとづくりを<br />
                  しませんか？
                </h4>
                <div className="inline-block bg-secondary/10 text-secondary font-bold text-xl sm:text-2xl px-8 py-4 rounded-sm mt-4 border border-secondary/20">
                  支援金 1口 30,000円 <span className="text-base font-normal">（年間）</span>
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-8">
                <div className="bg-base/50 p-8 rounded-sm border border-ink/5 hover:border-secondary/30 transition-colors">
                  <h5 className="font-bold text-lg text-primary mb-6 flex items-center gap-3">
                    <Leaf className="w-6 h-6 text-secondary" />
                    耕作放棄地の活用
                  </h5>
                  <ul className="space-y-4 text-ink/80 font-medium">
                    <li className="flex items-start gap-3">
                      <span className="text-secondary mt-1">✓</span>
                      <span>有機・自然農法の田畑に戻す</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-secondary mt-1">✓</span>
                      <span>元々の土地にある作物を育てる</span>
                    </li>
                  </ul>
                </div>
                
                <div className="bg-base/50 p-8 rounded-sm border border-ink/5 hover:border-secondary/30 transition-colors">
                  <h5 className="font-bold text-lg text-primary mb-6 flex items-center gap-3">
                    <MapPin className="w-6 h-6 text-secondary" />
                    里山のなかで
                  </h5>
                  <ul className="space-y-4 text-ink/80 font-medium">
                    <li className="flex items-start gap-3">
                      <span className="text-secondary mt-1">✓</span>
                      <span>心と身体を整える</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-secondary mt-1">✓</span>
                      <span>人間と動物の垣根を越えた原点づくり</span>
                    </li>
                  </ul>
                </div>
              </div>
              
              <div className="text-center pt-10 border-t border-ink/10">
                <div className="mb-8 flex justify-center items-center gap-4 text-ink/60">
                  <span className="font-bold tracking-widest">一般社団法人コーディアス・コーポレーティブ</span>
                </div>
                <button 
                  onClick={() => {
                    setIsSponsorModalOpen(false);
                    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
                    setTimeout(() => {
                      const select = document.querySelector('select[name="subject"]') as HTMLSelectElement;
                      if(select) {
                        select.value = '協賛の申し込み';
                      }
                    }, 500);
                  }}
                  className="bg-primary text-white px-12 py-4 rounded-sm tracking-widest text-sm hover:bg-primary/90 transition-colors inline-flex items-center gap-2"
                >
                  協賛に申し込む（お問い合わせへ） <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
