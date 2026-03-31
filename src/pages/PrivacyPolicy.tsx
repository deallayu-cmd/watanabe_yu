import React from 'react';
import { motion } from 'motion/react';
import { ArrowLeft } from 'lucide-react';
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

export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-base text-ink font-sans selection:bg-secondary selection:text-white pt-24 pb-32 px-6">
      <div className="max-w-3xl mx-auto">
        <Link to="/" className="inline-flex items-center gap-2 text-sm tracking-widest text-ink/60 hover:text-primary transition-colors mb-12">
          <ArrowLeft className="w-4 h-4" />
          HOMEに戻る
        </Link>
        
        <FadeIn>
          <div className="text-center mb-16">
            <h2 className="text-sm font-bold tracking-[0.2em] text-secondary uppercase mb-4">Privacy Policy</h2>
            <h3 className="text-3xl md:text-4xl font-medium text-primary">プライバシーポリシー</h3>
          </div>
        </FadeIn>

        <FadeIn delay={0.2}>
          <div className="bg-white p-8 md:p-12 rounded-sm shadow-sm border border-ink/5 space-y-8 text-ink/80 leading-relaxed">
            <p>
              一般社団法人コーディアス・コーポレィティブ（以下「当法人」）は、以下のとおり個人情報保護方針を定め、個人情報保護の仕組みを構築し、全従業員に個人情報保護の重要性の認識と取組みを徹底させることにより、個人情報の保護を推進致します。
            </p>

            <section className="space-y-4">
              <h4 className="text-xl font-medium text-primary border-b border-ink/10 pb-2">1. 個人情報の管理</h4>
              <p>
                当法人は、会員様およびお問い合わせいただいた皆様の個人情報を正確かつ最新の状態に保ち、個人情報への不正アクセス・紛失・破損・改ざん・漏洩などを防止するため、セキュリティシステムの維持・管理体制の整備・社員教育の徹底等の必要な措置を講じ、安全対策を実施し個人情報の厳重な管理を行ないます。
              </p>
            </section>

            <section className="space-y-4">
              <h4 className="text-xl font-medium text-primary border-b border-ink/10 pb-2">2. 個人情報の利用目的</h4>
              <p>
                お預かりした個人情報は、当法人からのご連絡や業務のご案内、ご質問に対する回答として、電子メールや資料のご送付に利用いたします。また、当法人が提供する各種事業（耕作放棄地再生、ドローン活用、コーティング事業等）の円滑な運営のために利用する場合があります。
              </p>
            </section>

            <section className="space-y-4">
              <h4 className="text-xl font-medium text-primary border-b border-ink/10 pb-2">3. 個人情報の第三者への開示・提供の禁止</h4>
              <p>
                当法人は、お預かりした個人情報を適切に管理し、次のいずれかに該当する場合を除き、個人情報を第三者に開示いたしません。
              </p>
              <ul className="list-disc pl-5 space-y-2">
                <li>ご本人の同意がある場合</li>
                <li>ご本人が希望されるサービスを行なうために当法人が業務を委託する業者に対して開示する場合</li>
                <li>法令に基づき開示することが必要である場合</li>
              </ul>
            </section>

            <section className="space-y-4">
              <h4 className="text-xl font-medium text-primary border-b border-ink/10 pb-2">4. 個人情報の安全対策</h4>
              <p>
                当法人は、個人情報の正確性及び安全性確保のために、セキュリティに万全の対策を講じています。
              </p>
            </section>

            <section className="space-y-4">
              <h4 className="text-xl font-medium text-primary border-b border-ink/10 pb-2">5. ご本人の照会</h4>
              <p>
                ご本人の個人情報の照会・修正・削除などをご希望される場合には、ご本人であることを確認の上、対応させていただきます。
              </p>
            </section>

            <section className="space-y-4">
              <h4 className="text-xl font-medium text-primary border-b border-ink/10 pb-2">6. 法令、規範の遵守と見直し</h4>
              <p>
                当法人は、保有する個人情報に関して適用される日本の法令、その他規範を遵守するとともに、本ポリシーの内容を適宜見直し、その改善に努めます。
              </p>
            </section>

            <section className="space-y-4">
              <h4 className="text-xl font-medium text-primary border-b border-ink/10 pb-2">お問い合わせ</h4>
              <p>
                当法人の個人情報の取扱に関するお問い合せは下記までご連絡ください。<br /><br />
                一般社団法人コーディアス・コーポレィティブ<br />
                <Link to="/#contact" className="text-secondary hover:underline">お問い合わせフォーム</Link>よりご連絡ください。
              </p>
            </section>
          </div>
        </FadeIn>
      </div>
    </div>
  );
}
