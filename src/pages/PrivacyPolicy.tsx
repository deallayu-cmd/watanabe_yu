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
          <div className="bg-white p-8 md:p-12 rounded-sm shadow-sm border border-ink/5 space-y-10 text-ink/80 leading-relaxed">
            <div className="space-y-4">
              <h4 className="text-xl font-medium text-primary border-b border-ink/10 pb-2">個人情報保護方針</h4>
              <p>
                一般社団法人コーディアス・コーポレーティブ（以下「当法人」）は、会員・利用者・事業者・関係者の皆様からお預かりする個人情報および肖像に関する情報を適切に保護し、安心してサービスをご利用いただくため、以下の方針を定め、これを遵守します。
              </p>
            </div>

            <section className="space-y-4">
              <h4 className="text-xl font-medium text-primary border-b border-ink/10 pb-2">1. 法令等の遵守</h4>
              <p>
                当法人は、個人情報の保護に関する法律その他関連法令、ガイドラインを遵守し、適切な管理と運用を行います。
              </p>
            </section>

            <section className="space-y-4">
              <h4 className="text-xl font-medium text-primary border-b border-ink/10 pb-2">2. 取得する情報と利用目的</h4>
              <div className="space-y-6">
                <div>
                  <h5 className="font-medium text-ink mb-2">（1）取得する情報</h5>
                  <p className="mb-2">当法人は、以下の情報を必要な範囲で取得します。</p>
                  <ul className="list-disc pl-5 space-y-1 text-sm">
                    <li>氏名、住所、電話番号、メールアドレス、生年月日、所属、資格情報</li>
                    <li>事業者の設備・スタッフ情報、サービス利用履歴、申込書記載内容</li>
                    <li>イベント・講習会等で撮影された写真・動画、その他サービス提供に必要な情報</li>
                  </ul>
                </div>
                <div>
                  <h5 className="font-medium text-ink mb-2">（2）利用目的</h5>
                  <p className="mb-2">取得した情報は、以下の目的のために利用します。</p>
                  <ul className="list-disc pl-5 space-y-1 text-sm">
                    <li>当法人サービスの提供・運営、会員管理、事業者登録、本人確認</li>
                    <li>連絡、通知、請求、支払い処理、事業改善、統計資料の作成</li>
                    <li>イベント・講習会等の記録、広報活動、法令に基づく対応</li>
                  </ul>
                </div>
              </div>
            </section>

            <section className="space-y-4">
              <h4 className="text-xl font-medium text-primary border-b border-ink/10 pb-2">3. 写真・動画の撮影および利用について</h4>
              <div className="space-y-6">
                <div>
                  <h5 className="font-medium text-ink mb-2">（1）イベント・講習会等での撮影</h5>
                  <p className="mb-2">
                    当法人が主催するイベント、講習会、農地体験、ドローン講習、炭化実演等において、記録・広報・安全管理のために写真・動画を撮影する場合があります。<br />
                    撮影の際は、以下のいずれかの方法で参加者に明示します。
                  </p>
                  <ul className="list-disc pl-5 space-y-1 text-sm">
                    <li>会場掲示、受付での説明</li>
                    <li>申込書での事前同意、口頭での案内</li>
                  </ul>
                </div>
                <div>
                  <h5 className="font-medium text-ink mb-2">（2）オプトイン（事前同意が必要な場合）</h5>
                  <p className="mb-2">以下の用途では、本人の明確な同意（オプトイン）を得た場合のみ利用します。</p>
                  <ul className="list-decimal pl-5 space-y-1 text-sm">
                    <li>個人が特定できる形での広告・販促物への掲載</li>
                    <li>Webサイト・SNSでの個別紹介</li>
                    <li>メディア取材への協力</li>
                  </ul>
                </div>
                <div>
                  <h5 className="font-medium text-ink mb-2">（3）オプトアウト（拒否できる権利）</h5>
                  <p className="mb-2">
                    以下の用途では、参加者は事前または当日その場で撮影拒否（オプトアウト）ができます。<br />
                    <span className="text-sm bg-base px-3 py-2 rounded mt-2 inline-block border border-ink/5">
                      対象例：イベント全体の記録写真、背景として映り込む可能性のある撮影、会員向け報告資料等の内部利用
                    </span>
                  </p>
                  <p className="text-sm mt-3">
                    オプトアウトを希望する場合は、①受付での申告 ②撮影スタッフへの直接の申し出 ③事前メールでの連絡、などによりスタッフが対応し、会場での案内などを行います。オプトアウト者が識別できるよう、名札・リストバンド等で配慮する場合があります。
                  </p>
                </div>
                <div>
                  <h5 className="font-medium text-ink mb-2">（4）肖像権への配慮</h5>
                  <ul className="list-decimal pl-5 space-y-1 text-sm">
                    <li>本人が特定される写真・動画は、目的外利用を行いません。</li>
                    <li>不適切な利用が判明した場合、速やかに削除・非公開措置を行います。</li>
                    <li>未成年者の撮影・利用には、保護者の同意を必須とします。</li>
                  </ul>
                </div>
              </div>
            </section>

            <section className="space-y-4">
              <h4 className="text-xl font-medium text-primary border-b border-ink/10 pb-2">4. 個人情報の第三者提供</h4>
              <p className="mb-2">当法人は、以下の場合を除き、本人の同意なく第三者に提供しません。</p>
              <ul className="list-decimal pl-5 space-y-1 text-sm">
                <li>法令に基づく場合</li>
                <li>生命・身体・財産の保護のために必要な場合</li>
                <li>業務委託先に必要な範囲で提供する場合（秘密保持契約を締結）</li>
              </ul>
            </section>

            <section className="space-y-4">
              <h4 className="text-xl font-medium text-primary border-b border-ink/10 pb-2">5. 安全管理措置</h4>
              <p className="mb-2">当法人は、個人情報の漏えい、滅失、毀損を防止するため、以下の措置を講じます。</p>
              <ul className="list-disc pl-5 space-y-1 text-sm">
                <li>アクセス権限の管理、パスワード管理の徹底</li>
                <li>セキュリティ対策済みサーバーの利用、業務委託先の監督</li>
                <li>紙媒体の施錠管理・廃棄ルールの徹底</li>
              </ul>
            </section>

            <section className="space-y-4">
              <h4 className="text-xl font-medium text-primary border-b border-ink/10 pb-2">6. 個人情報の開示・訂正・削除</h4>
              <p className="mb-2">本人からの請求に応じ、法令に基づき以下の対応を行います。</p>
              <ul className="list-disc pl-5 space-y-1 text-sm">
                <li>開示、訂正・追加・削除</li>
                <li>利用停止・消去、第三者提供の停止</li>
              </ul>
            </section>

            <section className="space-y-4">
              <h4 className="text-xl font-medium text-primary border-b border-ink/10 pb-2">7. 継続的改善</h4>
              <p>
                当法人は、個人情報保護の取り組みを継続的に見直し、改善します。
              </p>
            </section>

            <section className="space-y-4">
              <h4 className="text-xl font-medium text-primary border-b border-ink/10 pb-2">8. お問い合わせ窓口</h4>
              <p>
                当法人の個人情報の取扱に関するお問い合せは下記までご連絡ください。<br /><br />
                一般社団法人コーディアス・コーポレーティブ<br />
                <Link to="/#contact" className="text-secondary hover:underline">お問い合わせフォーム</Link>よりご連絡ください。
              </p>
            </section>
          </div>
        </FadeIn>
      </div>
    </div>
  );
}
