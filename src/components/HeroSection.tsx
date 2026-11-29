import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, MapPin } from 'lucide-react';
import { CorelogixLogo } from './CorelogixLogo';
import { HeroPhone3D } from './HeroPhone3D';
import { WhatsAppIcon } from './WhatsAppIcon';
import { BRAND_INFO } from '../data/corelogixData';

interface HeroSectionProps {
  onSelectService?: (serviceId: string) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onSelectService }) => {
  return (
    <section className="relative overflow-hidden bg-[#FFFBEA] dark:bg-[#141414] pt-6 pb-0 sm:pt-10 lg:pt-12 lg:pb-0 transition-colors duration-200">
      {/* Subtle architectural warm surface gradient */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-[520px] opacity-65 dark:opacity-20"
        style={{
          background:
            'radial-gradient(ellipse 80% 60% at 75% 30%, #FFF2B8 0%, rgba(255, 251, 234, 0) 75%)',
        }}
        aria-hidden="true"
      />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-end">
          {/* Left Side: Brand Identity, Headline, Supporting Copy & CTAs */}
          <div className="lg:col-span-6 space-y-6 pb-2 lg:pb-16 lg:self-center">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-3">
                <CorelogixLogo size="lg" variant="auto" />
              </div>

              <p className="text-sm font-semibold tracking-wide text-[#8C6D11] dark:text-[#D8B337]">
                {BRAND_INFO.messaging}
              </p>

              <h1
                className="font-display font-extrabold text-[#292929] dark:text-[#FFFBEA] tracking-tight leading-[1.06]"
                style={{
                  fontSize: 'clamp(2.5rem, 4.4vw, 4.15rem)',
                  textWrap: 'balance',
                }}
              >
                Store Smart.{' '}
                <span className="relative inline-block">
                  Move Easy.
                  <span
                    className="absolute left-0 right-0 bottom-1.5 h-3 bg-[#D8B337]/45 dark:bg-[#D8B337]/30 -z-10 rounded-sm"
                    aria-hidden="true"
                  />
                </span>
              </h1>
            </div>

            <p className="text-base sm:text-lg text-[#292929]/80 dark:text-[#FFFBEA]/78 leading-relaxed max-w-[54ch]">
              Whether you need a safe place for your belongings, reliable package
              handling or convenient pickup and delivery, CORELOGIX makes storage
              and logistics easier.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <Link
                to="/services"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#292929] dark:bg-[#D8B337] hover:bg-[#141414] dark:hover:bg-[#e4c043] text-white dark:text-[#161616] font-display font-semibold text-sm sm:text-base transition-all duration-150 active:scale-[0.98] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D8B337] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FFFBEA] dark:focus-visible:ring-offset-[#141414]"
              >
                Explore Our Services
                <ArrowRight className="w-4 h-4 text-[#D8B337] dark:text-[#161616]" />
              </Link>

              <Link
                to="/contact"
                className="inline-flex items-center justify-center px-6 py-3.5 rounded-xl bg-white dark:bg-[#222222] hover:bg-[#FFF2B8] dark:hover:bg-[#2E291A] text-[#292929] dark:text-[#FFFBEA] border border-[#292929]/15 dark:border-white/15 font-display font-semibold text-sm sm:text-base transition-all duration-150 active:scale-[0.98] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D8B337] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FFFBEA] dark:focus-visible:ring-offset-[#141414]"
              >
                Get in Touch
              </Link>
            </div>

            {/* Clean unboxed metadata & official WhatsApp contact */}
            <div className="pt-4 border-t border-[#292929]/10 dark:border-white/10 flex flex-wrap items-center justify-between gap-x-6 gap-y-3 text-xs sm:text-sm text-[#292929]/75 dark:text-[#FFFBEA]/75">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-[#9E7C14] dark:text-[#D8B337] shrink-0" />
                {BRAND_INFO.location}
              </span>

              <a
                href={BRAND_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat with CORELOGIX on WhatsApp"
                className="group inline-flex items-center gap-2.5 text-sm font-semibold text-[#292929] dark:text-[#FFFBEA] hover:text-[#9E7C14] dark:hover:text-[#D8B337] transition-colors"
              >
                <span className="w-9 h-9 rounded-full bg-[#D8B337] group-hover:bg-[#292929] dark:group-hover:bg-[#FFFBEA] text-[#292929] group-hover:text-[#D8B337] dark:group-hover:text-[#161616] border border-[#292929]/15 flex items-center justify-center transition-all duration-150 group-hover:-translate-y-0.5 shadow-xs shrink-0">
                  <WhatsAppIcon className="w-4 h-4" />
                </span>
                <span>Chat on WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Right Side: Realistic 3D Smartphone Product Presentation */}
          <div className="lg:col-span-6 lg:self-end">
            <HeroPhone3D onSelectService={onSelectService} />
          </div>
        </div>
      </div>
    </section>
  );
};
