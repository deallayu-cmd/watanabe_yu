import React from 'react';
import { motion } from 'motion/react';

/**
 * Props for the AnnouncementSection component.
 * `content` is expected to have the shape:
 * {
 *   title?: string;
 *   items?: Array<{ id?: number; title: string; date?: string; body: string }>;
 * }
 */
interface AnnouncementSectionProps {
  content: {
    title?: string;
    items?: Array<{ id?: number; title: string; date?: string; body: string }>;
  };
}

const FadeIn: React.FC<{ children: React.ReactNode; delay?: number; className?: string }> = ({
  children,
  delay = 0,
  className = ''
}) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: '-100px' }}
    transition={{ duration: 0.8, delay, ease: [0.21, 0.47, 0.32, 0.98] }}
    className={className}
  >
    {children}
  </motion.div>
);

export default function AnnouncementSection({ content }: AnnouncementSectionProps) {
  const { title = 'お知らせ', items = [] } = content;

  return (
    <section id="announcement" className="py-32 px-6 bg-amber-50">
      <div className="max-w-4xl mx-auto text-center">
        <FadeIn>
          <h2 className="text-sm font-bold tracking-[0.2em] text-secondary uppercase mb-4">
            Announcement
          </h2>
          <h3 className="text-3xl md:text-4xl font-medium text-primary mb-6">
            {title}
          </h3>
          <div className="w-12 h-[1px] bg-secondary/50" />
        </FadeIn>
        <FadeIn delay={0.2}>
          <div className="grid md:grid-cols-2 gap-8 mt-12">
            {items.map((item, idx) => (
              <motion.article
                key={item.id ?? idx}
                className="bg-white p-6 rounded-sm shadow-sm border border-ink/10"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
              >
                <h4 className="text-lg font-medium text-primary mb-2">
                  {item.title}
                </h4>
                {item.date && (
                  <p className="text-xs text-ink/60 mb-3">{item.date}</p>
                )}
                <p className="text-ink/80 whitespace-pre-line">{item.body}</p>
              </motion.article>
            ))}
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
