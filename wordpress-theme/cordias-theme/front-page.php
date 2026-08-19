<?php
/**
 * The front page template file
 */

get_header();
?>

<!-- Hero Section -->
<section id="top" class="relative h-screen flex items-center justify-center overflow-hidden bg-black">
    <div class="absolute inset-0 z-0">
        <img 
            src="https://images.unsplash.com/photo-1473448912268-2022ce9509d8?q=80&w=2041&auto=format&fit=crop" 
            alt="Forest Landscape" 
            class="w-full h-full object-cover"
        />
        <div class="absolute inset-0 bg-primary/40 mix-blend-multiply"></div>
        <div class="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-base"></div>
    </div>
    
    <div class="relative z-10 text-center px-6 max-w-5xl mx-auto mt-20" data-aos="fade-up" data-aos-delay="200">
        <h1 class="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight tracking-tight mb-6 text-balance whitespace-pre-line">
            人とひとを繋ぐ拠点
        </h1>
        <p class="text-white/90 text-lg md:text-xl tracking-widest font-light mt-8 whitespace-pre-line" data-aos="fade-in" data-aos-delay="800">
            一般社団法人コーディアス・コーポレーティブ
        </p>
    </div>
    
    <div class="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/70" data-aos="fade-in" data-aos-delay="1500">
        <span class="text-xs tracking-widest uppercase">Scroll</span>
        <div class="w-[1px] h-12 bg-white/30 overflow-hidden relative">
            <div class="w-full h-1/2 bg-white absolute top-0 animate-[scroll_1.5s_linear_infinite]"></div>
        </div>
    </div>
</section>

<!-- About Us -->
<section id="about" class="py-32 px-6">
    <div class="max-w-4xl mx-auto text-center">
        <div data-aos="fade-up">
            <div class="flex flex-col items-center justify-center mb-16">
                <h2 class="text-sm font-bold tracking-[0.2em] text-secondary uppercase mb-4">About Us</h2>
                <h3 class="text-3xl md:text-4xl font-medium text-primary mb-6">理念とビジョン</h3>
                <div class="w-12 h-[1px] bg-secondary/50"></div>
            </div>
        </div>
        
        <div data-aos="fade-up" data-aos-delay="200">
            <div class="text-lg md:text-xl leading-loose text-ink/80 font-light text-balance space-y-12">
                <div class="space-y-12">
                    <p class="text-2xl md:text-3xl font-medium text-primary tracking-[0.15em] leading-relaxed whitespace-pre-line">
                        <span class="text-xl md:text-2xl text-secondary tracking-[0.2em] mb-3 inline-block">心からの・・・</span><br />
                        <span class="text-3xl md:text-4xl tracking-[0.15em]">人とひとの繋がり</span>
                    </p>
                    <div class="whitespace-pre-line">
                        <div class="font-medium text-primary text-xl md:text-2xl mb-12 tracking-wider">
                            <p>を理念とする社団法人（志を同じくする人の集まり）です。</p>
                        </div>
                        <div class="bg-white p-8 md:p-12 rounded-sm shadow-md border-t-4 border-secondary text-left relative">
                            <h4 class="text-xl md:text-2xl font-bold text-primary mb-6 tracking-widest">地域の和と新しい価値を共に創る共同体</h4>
                            <p class="text-lg md:text-xl text-ink/80 leading-loose">私たちは、集まった人たちが事業を広げていけるよう、
土台づくりと、活動を支える柱となるよう努めています。
里山や、耕作放棄地を復活させ、
技術と人を繋ぎ、地域と共に育つ、経済モデルの創出に取り組みます。</p>
                        </div>
                    </div>
                </div>
                
                <div class="space-y-8 text-left inline-block">
                    <div>
                        <h4 class="font-medium text-primary text-xl mb-2">1．里山事業</h4>
                        <p class="text-base md:text-lg text-ink/70 whitespace-pre-line">里山の復活
広大な自然との調和
耕作放棄地、空き家の再生など
地域社会に新たな価値を生み出す。</p>
                    </div>
                    <div>
                        <h4 class="font-medium text-primary text-xl mb-2">2．技術と人材の融合</h4>
                        <p class="text-base md:text-lg text-ink/70 whitespace-pre-line">ドローン、コーティング技術、人材支援など、
多様な専門性を持つメンバーが協働し、地域課題を技術で解決する。</p>
                    </div>
                    <div>
                        <h4 class="font-medium text-primary text-xl mb-2">3．地域とともに育つ経済モデルの創出</h4>
                        <p class="text-base md:text-lg text-ink/70 whitespace-pre-line">地域の人々が参加し、学び、働き、
地域全体が豊かになる仕組みをつくる。</p>
                    </div>
                </div>
            </div>
        </div>
        
        <div data-aos="fade-up" data-aos-delay="400">
            <div class="mt-16 text-center">
                <a href="#contact" class="inline-block bg-primary text-white px-10 py-4 tracking-widest text-sm hover:bg-primary/90 transition-colors">
                    お問い合わせ
                </a>
            </div>
        </div>
    </div>
</section>

<!-- Core Services -->
<section id="services" class="py-32 px-6 bg-white">
    <div class="max-w-7xl mx-auto">
        <div data-aos="fade-up">
            <div class="text-center mb-20">
                <h2 class="text-sm font-bold tracking-[0.2em] text-secondary uppercase mb-4">Core Services</h2>
                <h3 class="text-3xl md:text-4xl font-medium text-primary">事業案内</h3>
                <p class="mt-4 text-ink/60 tracking-wider">里山・技術・地域を未来につなぐ</p>
            </div>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            
            <!-- Service 1 -->
            <div data-aos="fade-up" data-aos-delay="0">
                <div class="group cursor-pointer h-full flex flex-col">
                    <div class="relative overflow-hidden aspect-[4/3] mb-6 rounded-sm">
                        <img src="https://images.unsplash.com/photo-1511497584788-876760111969?q=80&w=2000&auto=format&fit=crop" alt="里山" class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                        <div class="absolute inset-0 transition-colors duration-500 bg-primary/10 group-hover:bg-transparent"></div>
                    </div>
                    <div class="flex items-start gap-4 flex-1 flex-col sm:flex-row">
                        <div class="text-secondary mt-1 hidden sm:block">
                            <!-- Leaf Icon -->
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-6 h-6"><path d="M11 20A7 7 0 0 1 14 6h7v7a7 7 0 0 1-7 7h-3Z"></path><path d="M14 15a4 4 0 1 1-4-4"></path></svg>
                        </div>
                        <div class="flex flex-col flex-1 h-full">
                            <div class="flex items-center gap-3 mb-3">
                                <h4 class="text-xl font-medium text-primary whitespace-pre-line">里山
(里山、耕作放棄地、リトリート)</h4>
                            </div>
                            <p class="text-ink/70 leading-relaxed text-sm whitespace-pre-line mb-6">・ウッドチップの遊歩道を整備し、はだしで歩ける散策路を人の手で整備。自然への影響を最小限に抑えつつ、新たな滞在価値を創出します。
・地域祭事の復活祭や地域行事の運営を通じ、多世代が自然に里山に関われるコミュニティを形成します。
・耕作放棄地、放置された田畑を復活させ管理が困難な農地等を一括受託。仲間と共に持続可能な整備・耕作を実現します。空き家等の管理、活用も連携されます。
・リトリート、森林の中を歩き五感で感じる体験を通して、心と身体を整えていきます。</p>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Service 2 -->
            <div data-aos="fade-up" data-aos-delay="100">
                <div class="group cursor-pointer h-full flex flex-col">
                    <div class="relative overflow-hidden aspect-[4/3] mb-6 rounded-sm">
                        <img src="https://images.unsplash.com/photo-1508614589041-895b88991e3e?q=80&w=2000&auto=format&fit=crop" alt="技術" class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                        <div class="absolute inset-0 transition-colors duration-500 bg-primary/10 group-hover:bg-transparent"></div>
                    </div>
                    <div class="flex items-start gap-4 flex-1 flex-col sm:flex-row">
                        <div class="text-secondary mt-1 hidden sm:block">
                            <!-- Cpu Icon -->
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-6 h-6"><rect x="4" y="4" width="16" height="16" rx="2" ry="2"></rect><rect x="9" y="9" width="6" height="6"></rect><line x1="9" y1="1" x2="9" y2="4"></line><line x1="15" y1="1" x2="15" y2="4"></line><line x1="9" y1="20" x2="9" y2="23"></line><line x1="15" y1="20" x2="15" y2="23"></line><line x1="20" y1="9" x2="23" y2="9"></line><line x1="20" y1="14" x2="23" y2="14"></line><line x1="1" y1="9" x2="4" y2="9"></line><line x1="1" y1="14" x2="4" y2="14"></line></svg>
                        </div>
                        <div class="flex flex-col flex-1 h-full">
                            <div class="flex items-center gap-3 mb-3">
                                <h4 class="text-xl font-medium text-primary whitespace-pre-line">技術</h4>
                            </div>
                            <p class="text-ink/70 leading-relaxed text-sm whitespace-pre-line mb-6">【ドローン活用】
ドローン、ライセンスをお持ちの方、より活躍できる場を作りませんか？
産業用ドローンから、空撮、建物の点検。最新の法令相談のサポートも行います。

【コーティング技術】
先端技術を活用したコーティングによって、施設、設備、様々な素材を保護し、耐久性・安全性・衛生の向上を目指します。</p>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Service 3 -->
            <div data-aos="fade-up" data-aos-delay="200">
                <div class="group cursor-pointer h-full flex flex-col">
                    <div class="relative overflow-hidden aspect-[4/3] mb-6 rounded-sm">
                        <img src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=2000&auto=format&fit=crop" alt="地域活性" class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                        <div class="absolute inset-0 transition-colors duration-500 bg-primary/10 group-hover:bg-transparent"></div>
                    </div>
                    <div class="flex items-start gap-4 flex-1 flex-col sm:flex-row">
                        <div class="text-secondary mt-1 hidden sm:block">
                            <!-- Users Icon -->
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-6 h-6"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M22 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg>
                        </div>
                        <div class="flex flex-col flex-1 h-full">
                            <div class="flex items-center gap-3 mb-3">
                                <h4 class="text-xl font-medium text-primary whitespace-pre-line">地域活性
(みんなの公園)</h4>
                            </div>
                            <p class="text-ink/70 leading-relaxed text-sm whitespace-pre-line mb-6">皆がつながる新しい居場所づくりをしています。

※沼津市子どもの居場所づくり後援制度認定</p>
                        </div>
                    </div>
                </div>
            </div>

        </div>

        <div data-aos="fade-up" data-aos-delay="400">
            <div class="mt-16 text-center">
                <a href="https://docs.google.com/forms/d/e/1FAIpQLScI_lJlyRhmI0pZbG3t_X-Et3u3D_2dDr6ONtUKeMDmqw-iVQ/viewform?usp=sharing&ouid=114321986410928329798" target="_blank" rel="noopener noreferrer" class="inline-block bg-primary text-white px-10 py-4 tracking-widest text-sm hover:bg-primary/90 transition-colors">
                    入会申し込み
                </a>
            </div>
        </div>
    </div>
</section>

<!-- Strengths -->
<section id="strengths" class="py-32 px-6 bg-ink/5">
    <div class="max-w-7xl mx-auto">
        <div class="text-center mb-20" data-aos="fade-up">
            <h2 class="text-sm font-bold tracking-[0.2em] text-secondary uppercase mb-4">Our Strengths</h2>
            <h3 class="text-3xl md:text-4xl font-medium text-primary">当団体の強み</h3>
            <p class="mt-4 text-ink/60 tracking-wider">地域と全国を結ぶ、確かなネットワークと実績</p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div data-aos="fade-up" data-aos-delay="0" class="h-full">
                <div class="bg-white p-10 h-full rounded-sm shadow-sm border border-ink/5 hover:border-secondary/30 transition-colors group">
                    <div class="text-secondary mb-6 bg-secondary/10 w-16 h-16 flex items-center justify-center rounded-full group-hover:scale-110 transition-transform">
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-8 h-8"><circle cx="12" cy="12" r="10"></circle><line x1="2" y1="12" x2="22" y2="12"></line><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path></svg>
                    </div>
                    <h4 class="text-xl font-medium text-primary mb-4 whitespace-pre-line">三者連携</h4>
                    <p class="text-ink/70 leading-relaxed text-sm whitespace-pre-line">行政・地元・専門家・実働部隊が揃った「実行可能な体制」である
地主・地域住民、
行政・自治体、
学校・教育機関</p>
                </div>
            </div>
            
            <div data-aos="fade-up" data-aos-delay="100" class="h-full">
                <div class="bg-white p-10 h-full rounded-sm shadow-sm border border-ink/5 hover:border-secondary/30 transition-colors group">
                    <div class="text-secondary mb-6 bg-secondary/10 w-16 h-16 flex items-center justify-center rounded-full group-hover:scale-110 transition-transform">
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-8 h-8"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M22 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg>
                    </div>
                    <h4 class="text-xl font-medium text-primary mb-4 whitespace-pre-line">一般社団法人曙会
静岡支部</h4>
                    <p class="text-ink/70 leading-relaxed text-sm whitespace-pre-line">全国規模で活動する
地域・社会貢献活動を行っている団体です。
当法人は曙会の静岡支部として活動しています
詳しくはお問い合わせください。</p>
                </div>
            </div>

            <div data-aos="fade-up" data-aos-delay="200" class="h-full">
                <div class="bg-white p-10 h-full rounded-sm shadow-sm border border-ink/5 hover:border-secondary/30 transition-colors group">
                    <div class="text-secondary mb-6 bg-secondary/10 w-16 h-16 flex items-center justify-center rounded-full group-hover:scale-110 transition-transform">
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-8 h-8"><line x1="3" y1="22" x2="21" y2="22"></line><line x1="6" y1="18" x2="6" y2="11"></line><line x1="10" y1="18" x2="10" y2="11"></line><line x1="14" y1="18" x2="14" y2="11"></line><line x1="18" y1="18" x2="18" y2="11"></line><polygon points="12 2 20 7 4 7"></polygon></svg>
                    </div>
                    <h4 class="text-xl font-medium text-primary mb-4 whitespace-pre-line">評議会との連携</h4>
                    <p class="text-ink/70 leading-relaxed text-sm whitespace-pre-line">当社団法人が立ち上げる評議会で
地域の米づくりや空き家を活用した活動を
共に進めていきます。</p>
                </div>
            </div>
        </div>

        <div data-aos="fade-up" data-aos-delay="400">
            <div class="mt-16 text-center">
                <a href="#contact" class="inline-block bg-primary text-white px-12 py-4 tracking-widest text-sm hover:bg-primary/90 transition-colors">
                    お問い合わせ
                </a>
            </div>
        </div>
    </div>
</section>

<!-- Membership -->
<section id="membership" class="py-32 px-6">
    <div class="max-w-4xl mx-auto text-center">
        <div data-aos="fade-up">
            <h2 class="text-sm font-bold tracking-[0.2em] text-secondary uppercase mb-4">Membership</h2>
            <h3 class="text-3xl md:text-4xl font-medium text-primary mb-8">会員・協賛・寄付のご案内</h3>
            <p class="text-ink/70 leading-relaxed mb-16 max-w-2xl mx-auto whitespace-pre-line">農地里山や未来の「担い手」に
なってみませんか？
個人・企業問わず、仲間として参加してくれる方を募集しています。

一般社団法人コーディアス・コーポレーティブでは、農地、里山、空き家や未利用地の活用以外にも、子どもの居場所事業なども展開しており、皆様の支援を必要としております。
会員や協賛以外でも、各種機材や、たとえば食品の寄付なども、子ども食堂など適切な用途で活用させていただきます。</p>
        </div>

        <div class="mb-10">
            <div class="grid gap-6 text-left md:grid-cols-2 lg:grid-cols-4">
                
                <div data-aos="fade-up" data-aos-delay="0">
                    <div class="bg-white p-8 rounded-sm shadow-sm border border-ink/10 h-full flex flex-col hover:border-secondary/50 transition-colors text-center">
                        <h5 class="text-xl font-bold text-primary mb-6 pb-6 border-b border-ink/5 whitespace-pre-line">個人会員</h5>
                        <div class="mt-auto flex flex-col items-center justify-center space-y-2">
                            <span class="text-sm font-medium text-ink/60 tracking-widest">月額</span>
                            <span class="text-2xl md:text-3xl font-bold text-secondary tracking-tight">3,000円</span>
                        </div>
                    </div>
                </div>

                <div data-aos="fade-up" data-aos-delay="100">
                    <div class="bg-white p-8 rounded-sm shadow-sm border border-ink/10 h-full flex flex-col hover:border-secondary/50 transition-colors text-center">
                        <h5 class="text-xl font-bold text-primary mb-6 pb-6 border-b border-ink/5 whitespace-pre-line">企業会員</h5>
                        <div class="mt-auto flex flex-col items-center justify-center space-y-2">
                            <span class="text-sm font-medium text-ink/60 tracking-widest">月額</span>
                            <span class="text-2xl md:text-3xl font-bold text-secondary tracking-tight">（未定）</span>
                        </div>
                    </div>
                </div>

                <div data-aos="fade-up" data-aos-delay="200">
                    <div class="bg-white p-8 rounded-sm shadow-sm border border-ink/10 h-full flex flex-col hover:border-secondary/50 transition-colors text-center">
                        <h5 class="text-xl font-bold text-primary mb-6 pb-6 border-b border-ink/5 whitespace-pre-line">協賛</h5>
                        <div class="mt-auto flex flex-col items-center justify-center space-y-2">
                            <span class="text-sm font-medium text-ink/60 tracking-widest">一口</span>
                            <span class="text-2xl md:text-3xl font-bold text-secondary tracking-tight">30,000円</span>
                        </div>
                    </div>
                </div>

                <div data-aos="fade-up" data-aos-delay="300">
                    <div class="bg-white p-8 rounded-sm shadow-sm border border-ink/10 h-full flex flex-col hover:border-secondary/50 transition-colors text-center">
                        <h5 class="text-xl font-bold text-primary mb-6 pb-6 border-b border-ink/5 whitespace-pre-line">寄付</h5>
                        <div class="mt-auto flex flex-col items-center justify-center space-y-2">
                            <span class="text-sm font-medium text-ink/60 tracking-widest">寄付</span>
                            <span class="text-2xl md:text-3xl font-bold text-secondary tracking-tight">まずはご相談ください</span>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    </div>
</section>

<!-- Company Profile -->
<section id="company" class="py-32 px-6 bg-white">
    <div class="max-w-5xl mx-auto">
        <div data-aos="fade-up">
            <div class="text-center mb-20">
                <h2 class="text-sm font-bold tracking-[0.2em] text-secondary uppercase mb-4">Company</h2>
                <h3 class="text-3xl md:text-4xl font-medium text-primary mb-8">法人案内</h3>
            </div>
        </div>

        <div class="grid lg:grid-cols-2 gap-16">
            <div data-aos="fade-up" data-aos-delay="100">
                <div class="bg-white p-8 md:p-12 rounded-sm shadow-sm border border-ink/5 h-full">
                    <h4 class="text-xl font-medium text-primary mb-8 border-b border-ink/10 pb-4">法人概要</h4>
                    <dl class="divide-y divide-ink/10">
                        <div class="py-5 flex flex-col sm:flex-row sm:gap-4">
                            <dt class="w-32 font-medium text-ink/70 shrink-0">法人名</dt>
                            <dd class="text-ink whitespace-pre-line">一般社団法人コーディアス・コーポレーティブ</dd>
                        </div>
                        <div class="py-5 flex flex-col sm:flex-row sm:gap-4">
                            <dt class="w-32 font-medium text-ink/70 shrink-0">代表理事</dt>
                            <dd class="text-ink whitespace-pre-line">横井一樹</dd>
                        </div>
                        <div class="py-5 flex flex-col sm:flex-row sm:gap-4">
                            <dt class="w-32 font-medium text-ink/70 shrink-0">設立年月日</dt>
                            <dd class="text-ink whitespace-pre-line">2026年2月6日</dd>
                        </div>
                        <div class="py-5 flex flex-col sm:flex-row sm:gap-4">
                            <dt class="w-32 font-medium text-ink/70 shrink-0">所在地</dt>
                            <dd class="text-ink whitespace-pre-line">〒410-0007 静岡県沼津市西沢田 724-1</dd>
                        </div>
                        <div class="py-5 flex flex-col sm:flex-row sm:gap-4">
                            <dt class="w-32 font-medium text-ink/70 shrink-0">メール</dt>
                            <dd class="text-ink whitespace-pre-line">info@cordias.com</dd>
                        </div>
                    </dl>
                </div>
            </div>

            <div data-aos="fade-up" data-aos-delay="200">
                <div class="bg-white p-8 md:p-12 rounded-sm shadow-sm border border-ink/5 h-full">
                    <h4 class="text-xl font-medium text-primary mb-8 border-b border-ink/10 pb-4">アクセス</h4>
                    <div class="space-y-8">
                        <div>
                            <h5 class="font-bold text-ink mb-2 flex items-center gap-2">
                                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-5 h-5 text-secondary"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>
                                所在地
                            </h5>
                            <p class="text-ink/80 text-sm pl-7 mb-4">〒410-0007 静岡県沼津市西沢田 724-1</p>
                            <div class="w-full h-64 bg-ink/5 rounded-sm overflow-hidden mt-4">
                                <iframe 
                                    src="https://maps.google.com/maps?q=静岡県沼津市西沢田724-1&t=&z=15&ie=UTF8&iwloc=&output=embed" 
                                    width="100%" 
                                    height="100%" 
                                    style="border: 0;" 
                                    allowfullscreen="" 
                                    loading="lazy" 
                                    referrerpolicy="no-referrer-when-downgrade"
                                    title="Google Maps - 所在地"
                                ></iframe>
                            </div>
                        </div>
                        
                        <div>
                            <h5 class="font-bold text-ink mb-3 flex items-center gap-2">
                                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-5 h-5 text-secondary"><rect x="4" y="3" width="16" height="16" rx="2" ry="2"></rect><path d="M4 11h16"></path><path d="M12 3v8"></path><path d="M8 19l-2 3"></path><path d="M18 22l-2-3"></path><path d="M8 15h0"></path><path d="M16 15h0"></path></svg>
                                公共交通機関をご利用の場合
                            </h5>
                            <ul class="space-y-3 text-sm text-ink/80 pl-7">
                                <li class="flex flex-col gap-1">
                                    <span class="font-medium text-ink">JR 沼津駅よりバス利用</span>
                                    <span class="text-ink/60">→ 「西沢田」または周辺停留所で下車、徒歩圏内</span>
                                </li>
                                <li class="flex flex-col gap-1">
                                    <span class="font-medium text-ink">JR 片浜駅からタクシー利用</span>
                                    <span class="text-ink/60">→ 約 10〜15 分程度</span>
                                </li>
                            </ul>
                            <p class="text-xs text-ink/60 mt-4 pl-7 leading-relaxed">
                                ※周辺は住宅地・農地が混在するエリアのため、<br class="hidden sm:block" />
                                初めてお越しの際は地図アプリの利用をおすすめします。
                            </p>
                        </div>

                        <div>
                            <h5 class="font-bold text-ink mb-3 flex items-center gap-2">
                                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-5 h-5 text-secondary"><path d="M14 16H9m10 0h3v-3.15a1 1 0 0 0-.84-.99L16 11l-2.7-3.6a2 2 0 0 0-1.6-.8H6a2 2 0 0 0-2 2v7.55a1 1 0 0 0 .84.99L6 16m8 0a2 2 0 1 0-4 0m8 0a2 2 0 1 0-4 0"></path></svg>
                                自動車でお越しの場合
                            </h5>
                            <ul class="space-y-2 text-sm text-ink/80 list-disc list-inside pl-7">
                                <li>東名高速「沼津 IC」より約 20 分</li>
                                <li>新東名「長泉沼津 IC」より約 25 分</li>
                                <li>国道 1 号線・国道 414 号線からアクセス良好</li>
                                <li>敷地内に駐車スペースあり（大型車両も相談可）</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</section>

<!-- Sponsorship Banner -->
<section class="py-20 px-6 bg-secondary/5 relative overflow-hidden">
    <div class="absolute inset-0 z-0 opacity-10">
        <img src="https://images.unsplash.com/photo-1473448912268-2022ce9509d8?q=80&w=2041&auto=format&fit=crop" alt="Nature" class="w-full h-full object-cover" />
    </div>
    <div class="max-w-4xl mx-auto relative z-10 text-center">
        <div data-aos="fade-up">
            <h3 class="text-2xl md:text-3xl font-bold text-primary mb-4 tracking-widest">協賛募集中</h3>
            <p class="text-ink/80 mb-8 text-lg font-medium">みんなで地域のふるさとづくりをしませんか？</p>
            <button id="sponsor-btn" class="inline-block bg-secondary text-white px-12 py-4 rounded-sm font-bold shadow-sm hover:shadow-md hover:bg-secondary/90 transition-all hover:-translate-y-1 tracking-widest">
                詳細を見る
            </button>
        </div>
    </div>
</section>

<!-- Contact -->
<section id="contact" class="py-32 px-6">
    <div class="max-w-3xl mx-auto">
        <div data-aos="fade-up">
            <div class="text-center mb-16">
                <h2 class="text-sm font-bold tracking-[0.2em] text-secondary uppercase mb-4">Contact</h2>
                <h3 class="text-3xl md:text-4xl font-medium text-primary">お問い合わせ</h3>
            </div>
        </div>

        <div data-aos="fade-up" data-aos-delay="200">
            <!-- Note: This form is hardcoded to Web3Forms for simplicity -->
            <form class="space-y-8" action="https://api.web3forms.com/submit" method="POST">
                <input type="hidden" name="access_key" value="471622a4-08fa-4a78-8f8d-a7f74564ff9b" />
                <input type="checkbox" name="botcheck" class="hidden" style="display: none;" />
                <input type="hidden" name="redirect" value="<?php echo esc_url( home_url( '/#contact' ) ); ?>" />
                
                <div class="grid md:grid-cols-2 gap-8">
                    <div class="space-y-2">
                        <label class="text-xs tracking-widest text-ink/60 uppercase">Name</label>
                        <input type="text" name="name" required class="w-full border-b border-ink/20 py-2 bg-transparent focus:outline-none focus:border-primary transition-colors" placeholder="お名前 / 貴社名" />
                    </div>
                    <div class="space-y-2">
                        <label class="text-xs tracking-widest text-ink/60 uppercase">Email</label>
                        <input type="email" name="email" required class="w-full border-b border-ink/20 py-2 bg-transparent focus:outline-none focus:border-primary transition-colors" placeholder="メールアドレス" />
                    </div>
                </div>
                <div class="space-y-2">
                    <label class="text-xs tracking-widest text-ink/60 uppercase">Subject</label>
                    <select name="subject" required class="w-full border-b border-ink/20 py-2 bg-transparent focus:outline-none focus:border-primary transition-colors text-ink/80">
                        <option>事業に関するお問い合わせ</option>
                        <option>入会に関するお問い合わせ</option>
                        <option>協賛の申し込み</option>
                        <option>その他のお問い合わせ</option>
                    </select>
                </div>
                <div class="space-y-2">
                    <label class="text-xs tracking-widest text-ink/60 uppercase">Message</label>
                    <textarea name="message" required rows="4" class="w-full border-b border-ink/20 py-2 bg-transparent focus:outline-none focus:border-primary transition-colors resize-none" placeholder="お問い合わせ内容をご記入ください"></textarea>
                </div>

                <div class="pt-4 text-center">
                    <button type="submit" class="bg-primary text-white px-12 py-4 tracking-widest text-sm hover:bg-primary/90 transition-colors inline-flex items-center gap-2">
                        送信する
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-4 h-4"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
                    </button>
                </div>
            </form>
        </div>
    </div>
</section>

<?php
get_footer();
