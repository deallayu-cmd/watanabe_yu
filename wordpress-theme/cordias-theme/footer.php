</div><!-- #page -->

<!-- Footer -->
<footer class="bg-ink text-white/60 py-16 px-6">
    <div class="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-end">
        <div>
            <div class="flex items-center gap-3 mb-6">
                <div class="flex flex-col">
                    <span class="text-xs font-medium tracking-widest leading-tight text-white/80">一般社団法人</span>
                    <span class="text-xl font-bold tracking-widest text-white leading-tight">コーディアス・コーポレーティブ</span>
                </div>
            </div>
            <div class="flex gap-6 text-sm tracking-widest">
                <a href="<?php echo esc_url( home_url( '/privacy-policy/' ) ); ?>" class="hover:text-white transition-colors">Privacy Policy</a>
                <a href="<?php echo esc_url( home_url( '/terms/' ) ); ?>" class="hover:text-white transition-colors">Terms of Service</a>
            </div>
        </div>
        <div class="md:text-right text-sm">
            <p>&copy; <?php echo date('Y'); ?> Cordias Cooperative. All Rights Reserved.</p>
        </div>
    </div>
</footer>

<!-- Sponsorship Modal -->
<div id="sponsor-modal" class="hidden fixed inset-0 z-[100] items-center justify-center p-4 sm:p-6">
    <div class="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity sponsor-close cursor-pointer"></div>
    <div class="relative w-full max-w-3xl bg-white rounded-sm shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        <div class="p-4 sm:p-6 border-b border-ink/10 flex justify-between items-center bg-base/50">
            <h3 class="font-bold text-xl text-primary tracking-widest">協賛募集のご案内</h3>
            <button class="text-ink/50 hover:text-ink transition-colors p-2 sponsor-close">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-6 h-6"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
            </button>
        </div>
        
        <div class="flex-1 overflow-y-auto p-6 sm:p-10 space-y-12">
            <div class="text-center">
                <h4 class="text-2xl sm:text-3xl font-bold text-primary mb-6 leading-relaxed">
                    みんなで<br />
                    地域のふるさとづくりをしませんか？
                </h4>
                <p class="text-ink/80 text-lg leading-loose text-balance">
                    一般社団法人コーディアス・コーポレーティブでは、<br class="hidden sm:block" />
                    地域の農地や里山、空き家の活用を通じて、持続可能なコミュニティづくりを目指しています。<br />
                    私たちの活動にご賛同いただき、共に地域の未来を創る「協賛パートナー」を募集しております。
                </p>
            </div>

            <div class="bg-base/50 p-6 sm:p-8 rounded-sm border border-ink/5 text-center">
                <h5 class="text-xl font-bold text-primary mb-4 border-b border-ink/10 pb-4 inline-block">協賛金のご案内</h5>
                <p class="text-3xl sm:text-4xl font-bold text-secondary tracking-widest mb-2">一口 30,000円</p>
                <p class="text-sm text-ink/60">※個人・法人問わず、複数口でのお申し込みも歓迎いたします。</p>
            </div>

            <div class="space-y-6">
                <h5 class="text-lg font-bold text-primary flex items-center gap-2">
                    <span class="w-1 h-6 bg-secondary inline-block"></span>
                    寄付についてのご相談
                </h5>
                <p class="text-ink/80 leading-relaxed">
                    資金面でのご協賛以外にも、以下のような形でのご支援も受け付けております。
                </p>
                <ul class="space-y-3 text-ink/80 bg-white border border-ink/5 p-6 rounded-sm">
                    <li class="flex items-start gap-3">
                        <span class="text-secondary mt-1">■</span>
                        <span><strong>各種機材の寄付：</strong>農機具、DIY工具、ドローン関連機材など</span>
                    </li>
                    <li class="flex items-start gap-3">
                        <span class="text-secondary mt-1">■</span>
                        <span><strong>食品の寄付：</strong>子ども食堂や地域イベントで活用させていただきます</span>
                    </li>
                    <li class="flex items-start gap-3">
                        <span class="text-secondary mt-1">■</span>
                        <span><strong>その他：</strong>「こんな形で支援できないか」といったご提案も大歓迎です</span>
                    </li>
                </ul>
                <p class="text-ink/80 leading-relaxed text-sm mt-4">
                    寄付につきましては、用途や受け入れ体制の確認のため、まずは一度ご相談ください。
                </p>
            </div>
            
            <div class="pt-8 border-t border-ink/10 text-center">
                <p class="text-ink/80 mb-6 font-medium">ご協賛・ご寄付に関するお問い合わせは、<br class="sm:hidden" />お問い合わせフォームよりお願いいたします。</p>
                <a href="#contact" class="inline-flex items-center justify-center bg-primary text-white px-10 py-4 tracking-widest text-sm hover:bg-primary/90 transition-colors sponsor-close">
                    お問い合わせフォームへ
                </a>
            </div>
        </div>
    </div>
</div>

<?php wp_footer(); ?>
</body>
</html>
