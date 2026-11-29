import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { HowItWorksSection } from '../components/HowItWorksSection';
import { PromoBanner } from '../components/PromoBanner';
import { BRAND_INFO } from '../data/corelogixData';
import { WhatsAppIcon } from '../components/WhatsAppIcon';

export const HowItWorksPage: React.FC = () => {
  const prepTips = [
    'Pack loose items into sturdy boxes or zipped bags so everything stays together safely.',
    'Let us know if any items are fragile so our team handles and stores them properly.',
    'Share your preferred pickup or delivery date along with your address or our desk at Pizza Events, Opposite Campus Gate.',
  ];

  return (
    <>
      <PageHeader
        kicker="How It Works"
        title="Simple Steps From First Message to Safe Delivery."
        description="Getting started with CORELOGIX takes only a few minutes. Message our team, confirm your storage or transport schedule, and leave the handling to us."
      />

      <HowItWorksSection showHeader={false} />

      {/* Practical Preparation & Assistance Guide */}
      <section className="py-16 sm:py-20 bg-white dark:bg-[#1C1C1C] border-t border-[#292929]/8 dark:border-white/10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-[#FFFBEA] dark:bg-[#242424] border border-[#292929]/10 dark:border-white/10 p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <p className="text-sm font-semibold tracking-wide text-[#9E7C14] dark:text-[#D8B337]">
                Before Your Pickup or Delivery
              </p>
              <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-[#292929] dark:text-[#FFFBEA] tracking-tight">
                How to Get Ready for Smooth Service
              </h2>
              <ul className="space-y-3 pt-1">
                {prepTips.map((tip) => (
                  <li
                    key={tip}
                    className="flex items-start gap-3 text-sm sm:text-base text-[#292929]/80 dark:text-[#FFFBEA]/80"
                  >
                    <CheckCircle2 className="w-5 h-5 text-[#9E7C14] dark:text-[#D8B337] shrink-0 mt-0.5" />
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-5 flex flex-col gap-3">
              <Link
                to="/contact"
                className="w-full py-3.5 px-6 rounded-xl bg-[#292929] hover:bg-[#141414] dark:bg-[#D8B337] dark:hover:bg-[#e5c24a] text-white dark:text-[#161616] font-display font-semibold text-sm sm:text-base flex items-center justify-center gap-2 transition-colors"
              >
                Open Service Enquiry Form
                <ArrowRight className="w-4 h-4 text-[#D8B337] dark:text-[#161616]" />
              </Link>
              <a
                href={BRAND_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3.5 px-6 rounded-xl bg-[#D8B337] hover:bg-[#c9a42c] dark:bg-[#1A1A1A] dark:hover:bg-[#2F2A1A] text-[#292929] dark:text-[#FFFBEA] dark:border dark:border-white/15 font-display font-bold text-sm sm:text-base flex items-center justify-center gap-2.5 transition-colors"
              >
                <span className="w-6 h-6 rounded-full bg-[#292929] dark:bg-[#D8B337] text-[#D8B337] dark:text-[#161616] flex items-center justify-center shrink-0">
                  <WhatsAppIcon className="w-3.5 h-3.5" />
                </span>
                Chat on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>

      <PromoBanner />
    </>
  );
};
