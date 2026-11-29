import React from 'react';
import { motion } from 'motion/react';

interface PageHeaderProps {
  kicker: string;
  title: string;
  description: string;
  children?: React.ReactNode;
}

export const PageHeader: React.FC<PageHeaderProps> = ({
  kicker,
  title,
  description,
  children,
}) => {
  return (
    <section className="relative overflow-hidden bg-[#FFFBEA] dark:bg-[#141414] pt-12 pb-12 sm:pt-16 sm:pb-14 border-b border-[#292929]/8 dark:border-white/10">
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-72 opacity-60 dark:opacity-20"
        style={{
          background:
            'radial-gradient(ellipse 75% 60% at 80% 25%, #FFF2B8 0%, rgba(255, 251, 234, 0) 75%)',
        }}
        aria-hidden="true"
      />
      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-3xl space-y-4"
        >
          <p className="text-sm font-semibold tracking-wide text-[#9E7C14] dark:text-[#D8B337]">
            {kicker}
          </p>
          <h1
            className="font-display font-extrabold text-[#292929] dark:text-[#FFFBEA] tracking-tight leading-[1.08]"
            style={{
              fontSize: 'clamp(2.15rem, 4vw, 3.5rem)',
              textWrap: 'balance',
            }}
          >
            {title}
          </h1>
          <p className="text-base sm:text-lg text-[#292929]/80 dark:text-[#FFFBEA]/75 leading-relaxed max-w-[60ch]">
            {description}
          </p>
          {children && <div className="pt-2">{children}</div>}
        </motion.div>
      </div>
    </section>
  );
};
