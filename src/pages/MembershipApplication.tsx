import React from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, Send } from 'lucide-react';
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

export default function MembershipApplication() {
  return (
    <div className="min-h-screen bg-base text-ink font-sans selection:bg-secondary selection:text-white pt-24 pb-32 px-6">
      <div className="max-w-3xl mx-auto">
        <Link to="/" className="inline-flex items-center gap-2 text-sm tracking-widest text-ink/60 hover:text-primary transition-colors mb-12">
          <ArrowLeft className="w-4 h-4" />
          HOMEに戻る
        </Link>
        
        <FadeIn>
          <div className="text-center mb-16">
            <h2 className="text-sm font-bold tracking-[0.2em] text-secondary uppercase mb-4">Application</h2>
            <h3 className="text-3xl md:text-4xl font-medium text-primary">入会申し込み</h3>
            <p className="mt-6 text-ink/70 leading-relaxed">
              コーディアス・コーポレーティブへの入会をご希望の方は、<br className="hidden md:block" />
              以下のフォームよりお申し込みください。内容を確認後、担当者よりご連絡いたします。
            </p>
          </div>
        </FadeIn>

        <FadeIn delay={0.2}>
          <div className="bg-white p-8 md:p-12 rounded-sm shadow-sm border border-ink/5">
            <form className="space-y-8" action="https://api.web3forms.com/submit" method="POST">
              <input type="hidden" name="access_key" value="471622a4-08fa-4a78-8f8d-a7f74564ff9b" />
              <input type="hidden" name="subject" value="入会申し込み" />
              <div className="space-y-4">
                <h4 className="text-lg font-medium text-primary border-b border-ink/10 pb-2">希望プラン</h4>
                <div className="grid grid-cols-2 gap-4">
                  {['耕作放棄地', 'ドローン', 'STEP UP支援', '経営コンサル'].map((plan) => (
                    <label key={plan} className="flex items-center gap-3 p-4 border border-ink/10 rounded-sm cursor-pointer hover:border-secondary/50 transition-colors">
                      <input type="radio" name="plan" value={plan} className="text-secondary focus:ring-secondary" />
                      <span className="text-sm">{plan}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-8 pt-4">
                <div className="space-y-2">
                  <label className="text-xs tracking-widest text-ink/60 uppercase">Name <span className="text-secondary">*</span></label>
                  <input type="text" name="name" required className="w-full border-b border-ink/20 py-2 bg-transparent focus:outline-none focus:border-primary transition-colors" placeholder="お名前 / 貴社名" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs tracking-widest text-ink/60 uppercase">Email <span className="text-secondary">*</span></label>
                  <input type="email" name="email" required className="w-full border-b border-ink/20 py-2 bg-transparent focus:outline-none focus:border-primary transition-colors" placeholder="メールアドレス" />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs tracking-widest text-ink/60 uppercase">Phone</label>
                <input type="tel" name="phone" className="w-full border-b border-ink/20 py-2 bg-transparent focus:outline-none focus:border-primary transition-colors" placeholder="電話番号" />
              </div>

              <div className="space-y-2">
                <label className="text-xs tracking-widest text-ink/60 uppercase">Message</label>
                <textarea name="message" rows={4} className="w-full border-b border-ink/20 py-2 bg-transparent focus:outline-none focus:border-primary transition-colors resize-none" placeholder="その他、ご質問やご要望がございましたらご記入ください"></textarea>
              </div>

              <div className="pt-8 text-center">
                <button type="submit" className="bg-primary text-white px-12 py-4 tracking-widest text-sm hover:bg-primary/90 transition-colors inline-flex items-center gap-2">
                  申し込む
                  <Send className="w-4 h-4" />
                </button>
              </div>
            </form>
          </div>
        </FadeIn>
      </div>
    </div>
  );
}
