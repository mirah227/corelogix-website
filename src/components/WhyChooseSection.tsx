import React, { useState } from 'react';
import { ShieldCheck, Zap, PackageCheck, Compass, Users } from 'lucide-react';
import { motion } from 'motion/react';
import {
  LIFESTYLE_PHOTOS,
  WHY_CHOOSE_ITEMS,
  WhyChooseItem,
} from '../data/corelogixData';
import { Box3D } from './Box3D';

const iconMap: Record<
  WhyChooseItem['iconName'],
  React.ComponentType<{ className?: string }>
> = {
  shield: ShieldCheck,
  zap: Zap,
  package: PackageCheck,
  compass: Compass,
  users: Users,
};

export const WhyChooseSection: React.FC = () => {
  const [photoError, setPhotoError] = useState(false);

  return (
    <section className="py-20 sm:py-24 bg-white dark:bg-[#1C1C1C] border-y border-[#292929]/8 dark:border-white/10 transition-colors duration-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Sticky Editorial Column */}
          <div className="lg:col-span-5 space-y-6 lg:sticky lg:top-28">
            <div className="space-y-3">
              <p className="text-sm font-semibold tracking-wide text-[#9E7C14] dark:text-[#D8B337]">
                Why Choose CORELOGIX
              </p>
              <h2
                className="font-display font-extrabold text-[#292929] dark:text-[#FFFBEA] tracking-tight leading-[1.12]"
                style={{
                  fontSize: 'clamp(1.85rem, 3.2vw, 2.75rem)',
                  textWrap: 'balance',
                }}
              >
                Dependable Care for Every Box, Bag and Parcel.
              </h2>
            </div>

            <p className="text-base text-[#292929]/75 dark:text-[#FFFBEA]/75 leading-relaxed">
              Students, individuals, and everyday customers trust CORELOGIX
              because we combine accessible storage space, careful handling,
              and dependable pickup and delivery from start to finish.
            </p>

            {/* Lifestyle Visual Proof Card */}
            <div className="rounded-3xl overflow-hidden bg-[#FFFBEA] dark:bg-[#242424] border border-[#292929]/10 dark:border-white/10 card-elevated">
              {!photoError && (
                <div className="relative aspect-[16/10] w-full overflow-hidden">
                  <img
                    src={LIFESTYLE_PHOTOS.cleanPackingPhoto}
                    alt="Customer carrying a neatly packed cardboard box ready for safe CORELOGIX storage"
                    referrerPolicy="no-referrer"
                    onError={() => setPhotoError(true)}
                    className="w-full h-full object-cover object-center"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#292929]/55 via-transparent to-transparent" />
                </div>
              )}

              <div className="p-5 flex items-center justify-between gap-4">
                <div className="space-y-1">
                  <div className="font-display font-bold text-base text-[#292929] dark:text-[#FFFBEA]">
                    Accessible Location &amp; Pickup &amp; Delivery
                  </div>
                  <p className="text-xs sm:text-sm text-[#292929]/75 dark:text-[#FFFBEA]/75 leading-relaxed">
                    Drop off at Pizza Events, Opposite Campus Gate, or book a direct pickup.
                  </p>
                </div>
                <div className="shrink-0">
                  <Box3D size={56} label="TRUST" rotateX={-24} rotateY={-36} />
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: 5 Clean Value Pillars */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {WHY_CHOOSE_ITEMS.map((item, idx) => {
              const Icon = iconMap[item.iconName];
              const isFullSpan = idx === WHY_CHOOSE_ITEMS.length - 1;
              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: 0.4,
                    delay: idx * 0.05,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className={`rounded-2xl p-6 border border-[#292929]/10 dark:border-white/10 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#D8B337] ${
                    isFullSpan
                      ? 'sm:col-span-2 bg-[#FFF2B8]/45 dark:bg-[#2B2616]'
                      : 'bg-[#FFFBEA]/75 dark:bg-[#242424] hover:bg-white dark:hover:bg-[#2A2A2A]'
                  }`}
                >
                  <div className="flex items-start gap-4">
                    <div className="w-11 h-11 rounded-xl bg-[#292929] dark:bg-[#D8B337] text-[#D8B337] dark:text-[#161616] flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div className="space-y-1.5">
                      <h3 className="font-display font-bold text-lg text-[#292929] dark:text-[#FFFBEA]">
                        {item.title}
                      </h3>
                      <p className="text-sm text-[#292929]/75 dark:text-[#FFFBEA]/75 leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
