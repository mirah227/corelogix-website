import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Box3D } from './Box3D';
import { WhatsAppIcon } from './WhatsAppIcon';
import { BRAND_INFO } from '../data/corelogixData';

interface PromoBannerProps {
  onGetStarted?: () => void;
}

export const PromoBanner: React.FC<PromoBannerProps> = ({ onGetStarted }) => {
  return (
    <section className="py-16 sm:py-20 bg-[#FFFBEA] dark:bg-[#141414] transition-colors duration-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-[32px] bg-[#D8B337] px-6 py-12 sm:px-12 sm:py-16 border border-[#292929]/12 dark:border-[#D8B337]/40">
          <div
            className="pointer-events-none absolute -top-24 -right-24 w-96 h-96 rounded-full opacity-45"
            style={{
              background:
                'radial-gradient(circle, #FFF2B8 0%, rgba(255, 242, 184, 0) 70%)',
            }}
            aria-hidden="true"
          />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-8 space-y-5">
              <p className="text-sm font-bold tracking-wide text-[#292929]/80">
                {BRAND_INFO.messaging}
              </p>
              <h2
                className="font-display font-extrabold text-[#292929] tracking-tight leading-[1.08]"
                style={{
                  fontSize: 'clamp(2rem, 3.8vw, 3.25rem)',
                  textWrap: 'balance',
                }}
              >
                Your Belongings Deserve Better.
              </h2>
              <p className="text-base sm:text-lg text-[#292929]/85 leading-relaxed max-w-[54ch]">
                Whether you&apos;re moving, travelling, or simply need extra
                storage space and reliable delivery, CORELOGIX makes things easier
                for students, individuals, and the general public.
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-3.5">
                {onGetStarted ? (
                  <button
                    type="button"
                    onClick={onGetStarted}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#292929] hover:bg-[#141414] text-white font-display font-semibold text-sm sm:text-base transition-all duration-150 active:scale-[0.98] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#292929] focus-visible:ring-offset-2 focus-visible:ring-offset-[#D8B337]"
                  >
                    Get Started
                    <ArrowRight className="w-4 h-4 text-[#D8B337]" />
                  </button>
                ) : (
                  <Link
                    to="/contact"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#292929] hover:bg-[#141414] text-white font-display font-semibold text-sm sm:text-base transition-all duration-150 active:scale-[0.98] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#292929] focus-visible:ring-offset-2 focus-visible:ring-offset-[#D8B337]"
                  >
                    Get Started
                    <ArrowRight className="w-4 h-4 text-[#D8B337]" />
                  </Link>
                )}

                <a
                  href={BRAND_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Chat with CORELOGIX on WhatsApp"
                  className="inline-flex items-center justify-center gap-2.5 px-5 py-3 rounded-xl bg-white hover:bg-[#FFFBEA] text-[#292929] font-display font-semibold text-sm sm:text-base border border-[#292929]/15 transition-colors whitespace-nowrap shrink-0"
                >
                  <span className="w-7 h-7 rounded-full bg-[#292929] text-[#D8B337] flex items-center justify-center shrink-0">
                    <WhatsAppIcon className="w-3.5 h-3.5" />
                  </span>
                  <span>Chat on WhatsApp</span>
                </a>
              </div>
            </div>

            <div
              className="lg:col-span-4 flex items-center justify-center gap-4 py-4"
              aria-hidden="true"
            >
              <div className="animate-float-slow">
                <Box3D
                  size={104}
                  label="CORELOGIX"
                  rotateX={-22}
                  rotateY={-36}
                  tapeColor="#292929"
                />
              </div>
              <div className="hidden sm:block -ml-4 mt-10 animate-float-slow-alt">
                <Box3D
                  size={74}
                  label="STORE"
                  rotateX={-24}
                  rotateY={32}
                  tapeColor="#FFFBEA"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
