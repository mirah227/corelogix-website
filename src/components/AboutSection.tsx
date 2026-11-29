import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, MapPin, Package } from 'lucide-react';
import { motion } from 'motion/react';
import { BRAND_INFO, LIFESTYLE_PHOTOS } from '../data/corelogixData';
import { VehiclePlaceholder } from './VehiclePlaceholder';
import { Box3D } from './Box3D';

export const AboutSection: React.FC = () => {
  const [imgError, setImgError] = useState(false);

  return (
    <section className="py-20 sm:py-24 bg-white dark:bg-[#1C1C1C] border-y border-[#292929]/8 dark:border-white/10 transition-colors duration-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-stretch">
          {/* Left Column: Clean Photography, Vehicle Slot & 3D Package Accent */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 flex flex-col justify-between gap-4"
          >
            <div className="relative rounded-3xl overflow-hidden bg-[#FFF2B8]/50 border border-[#292929]/10 card-elevated aspect-[4/3] lg:flex-1 group">
              {!imgError ? (
                <img
                  src={LIFESTYLE_PHOTOS.cleanPackingPhoto}
                  alt="Customer smiling while holding a packed cardboard storage box"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="w-full h-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-[#FFFBEA] to-[#FFF2B8]">
                  <Package className="w-10 h-10 text-[#292929]/60 mb-3" />
                  <p className="font-display font-bold text-[#292929]">
                    Organized Storage &amp; Packing
                  </p>
                </div>
              )}

              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#292929]/85 via-[#292929]/40 to-transparent p-5 sm:p-6">
                <p className="text-xs sm:text-sm font-medium text-white/95 leading-snug">
                  Safe storage, organized packing, and reliable transport for students, individuals, and the general public.
                </p>
              </div>
            </div>

            {/* Pickup & Delivery Vehicle Slot + 3D Cardboard Box */}
            <div className="grid grid-cols-12 gap-4 items-stretch">
              <div className="col-span-7">
                <VehiclePlaceholder compact className="h-full" />
              </div>

              <div className="col-span-5 rounded-2xl bg-[#FFFBEA] dark:bg-[#242424] border border-[#292929]/10 dark:border-white/10 flex flex-col items-center justify-center p-3">
                <Box3D size={56} label="CARE" rotateX={-24} rotateY={-35} />
                <span className="mt-3 text-[11px] font-semibold text-[#292929]/75 dark:text-[#FFFBEA]/75 text-center leading-tight">
                  Organized Care
                </span>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Inclusive Brand Story */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 flex flex-col justify-center space-y-6"
          >
            <div className="space-y-3">
              <p className="text-sm font-semibold tracking-wide text-[#9E7C14] dark:text-[#D8B337]">
                About CORELOGIX
              </p>
              <h2
                className="font-display font-extrabold text-[#292929] dark:text-[#FFFBEA] tracking-tight leading-[1.12]"
                style={{
                  fontSize: 'clamp(1.85rem, 3.2vw, 2.75rem)',
                  textWrap: 'balance',
                }}
              >
                Storage and Logistics Made Simple.
              </h2>
            </div>

            <div className="space-y-4 text-base text-[#292929]/80 dark:text-[#FFFBEA]/78 leading-relaxed">
              <p>
                Whether you are relocating apartments, travelling out of town,
                decluttering your space, or a student preparing for a break,
                finding somewhere trustworthy to keep or move your belongings
                should never be a hassle.
              </p>
              <p>
                CORELOGIX is a convenient storage and logistics partner for
                students, individuals, and the general public. We help you
                keep, manage, and move your belongings with less stress.
              </p>
              <p>
                Positioned at{' '}
                <strong className="font-semibold text-[#292929] dark:text-[#FFFBEA]">
                  {BRAND_INFO.location}
                </strong>
                , we handle organized storage, package safekeeping, pickup &amp;
                delivery, and moving assistance from start to finish.
              </p>
            </div>

            <div className="pt-5 border-t border-[#292929]/10 dark:border-white/10 grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <div className="font-display font-bold text-sm text-[#292929] dark:text-[#FFFBEA]">
                  We Store It
                </div>
                <p className="mt-1 text-xs text-[#292929]/70 dark:text-[#FFFBEA]/70 leading-relaxed">
                  Clean, organized storage space whenever you need extra room.
                </p>
              </div>
              <div>
                <div className="font-display font-bold text-sm text-[#292929] dark:text-[#FFFBEA]">
                  We Move It
                </div>
                <p className="mt-1 text-xs text-[#292929]/70 dark:text-[#FFFBEA]/70 leading-relaxed">
                  Direct collection and relocation support scheduled around you.
                </p>
              </div>
              <div>
                <div className="font-display font-bold text-sm text-[#292929] dark:text-[#FFFBEA]">
                  We Deliver It
                </div>
                <p className="mt-1 text-xs text-[#292929]/70 dark:text-[#FFFBEA]/70 leading-relaxed">
                  Reliable deliveries right back when and where you need them.
                </p>
              </div>
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-5">
              <Link
                to="/services"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#292929] dark:bg-[#D8B337] hover:bg-[#141414] dark:hover:bg-[#e4c043] text-white dark:text-[#161616] font-display font-semibold text-sm transition-colors whitespace-nowrap shrink-0"
              >
                View Our Services
                <ArrowRight className="w-4 h-4 text-[#D8B337] dark:text-[#161616]" />
              </Link>

              <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm text-[#292929]/75 dark:text-[#FFFBEA]/75">
                <MapPin className="w-4 h-4 text-[#9E7C14] dark:text-[#D8B337] shrink-0" />
                {BRAND_INFO.location}
              </span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
