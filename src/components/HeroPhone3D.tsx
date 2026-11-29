import React, { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Package,
  Truck,
  Boxes,
  Archive,
  ArrowUpRight,
  MapPin,
  Check,
} from 'lucide-react';
import { CorelogixLogo } from './CorelogixLogo';
import { Box3D } from './Box3D';
import { WhatsAppIcon } from './WhatsAppIcon';
import { BRAND_INFO, SERVICES } from '../data/corelogixData';
import handSmartphonePhoto from '../assets/images/hand_holding_smartphone_1795948348790.jpg';

interface HeroPhone3DProps {
  onSelectService?: (serviceId: string) => void;
}

type PhoneTab = 'services' | 'steps' | 'book';

const BASE_STAGE_SIZE = 1024;
const SCREEN_WIDTH = 320;
const SCREEN_HEIGHT = 748;

/**
 * Exact perspective homography computed for the tilted titanium smartphone screen
 * inside the 1024x1024 studio photograph, mapping the 320x748 live CORELOGIX
 * interface directly onto the dark OLED display plane.
 */
const SCREEN_MATRIX3D =
  'matrix3d(0.80562113, -0.11599387, 0, -0.00010335, -0.22159032, 1.02717787, 0, 0.00006603, 0, 0, 1, 0, 596, 216, 0, 1)';

export const HeroPhone3D: React.FC<HeroPhone3DProps> = ({
  onSelectService,
}) => {
  const stageRef = useRef<HTMLDivElement>(null);
  const [stageScale, setStageScale] = useState(520 / BASE_STAGE_SIZE);
  const [photoLoaded, setPhotoLoaded] = useState(true);
  const [activeTab, setActiveTab] = useState<PhoneTab>('services');
  const [selectedServiceIndex, setSelectedServiceIndex] = useState(0);

  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;

    const updateScale = () => {
      const width = el.clientWidth;
      if (width > 0) {
        setStageScale(width / BASE_STAGE_SIZE);
      }
    };

    updateScale();

    if (typeof ResizeObserver !== 'undefined') {
      const observer = new ResizeObserver(updateScale);
      observer.observe(el);
      return () => observer.disconnect();
    }

    window.addEventListener('resize', updateScale);
    return () => window.removeEventListener('resize', updateScale);
  }, []);

  const serviceIcons = [Archive, Package, Truck, Boxes];
  const activeService = SERVICES[selectedServiceIndex];

  return (
    <div className="relative w-full max-w-[580px] mx-auto">
      {/* Soft warm studio glow behind the hand & floating boxes */}
      <div
        className="pointer-events-none absolute -inset-4 rounded-full opacity-80 dark:opacity-20"
        style={{
          background:
            'radial-gradient(circle at 55% 48%, rgba(255, 242, 184, 0.9) 0%, rgba(216, 179, 55, 0.14) 48%, rgba(255, 251, 234, 0) 74%)',
        }}
        aria-hidden="true"
      />

      {/* Responsive Commercial Studio Stage tightly cropped top & bottom */}
      <div
        ref={stageRef}
        className="relative w-full overflow-hidden dark:rounded-t-[32px] dark:bg-[#FFFBEA] dark:border-x dark:border-t dark:border-[#D8B337]/25 dark:shadow-[0_24px_60px_-12px_rgba(0,0,0,0.65)]"
        style={{ aspectRatio: '1024 / 970' }}
      >
        <div
          className="relative origin-top-left"
          style={{
            width: `${BASE_STAGE_SIZE}px`,
            height: `${BASE_STAGE_SIZE}px`,
            transform: `scale(${stageScale}) translateY(-48px)`,
          }}
        >
          {/* Layer 1: Photorealistic Studio Hand Holding Tilted Titanium Smartphone */}
          <div className="relative w-full h-full overflow-hidden">
            {photoLoaded ? (
              <img
                src={handSmartphonePhoto}
                alt="Realistic human hand holding a 3D titanium smartphone showing the CORELOGIX website"
                referrerPolicy="no-referrer"
                onError={() => setPhotoLoaded(false)}
                className="w-[1024px] h-[1024px] object-cover block select-none pointer-events-none"
              />
            ) : (
              <div className="w-full h-full bg-[#FFFBEA]" />
            )}

            {/* Seamless warm cream studio edge feathering on top & sides while keeping wrist solid at bottom edge */}
            <div
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  'linear-gradient(180deg, #FFFBEA 0%, rgba(255,251,234,0) 14%), linear-gradient(90deg, #FFFBEA 0%, rgba(255,251,234,0) 14%, rgba(255,251,234,0) 88%, #FFFBEA 100%)',
              }}
              aria-hidden="true"
            />
          </div>

          {/* Layer 2: Live Perspective-Mapped CORELOGIX Website Homepage Screen */}
          <div
            className="absolute left-0 top-0 overflow-hidden rounded-[44px] bg-[#FFFBEA] dark:bg-[#161616] text-[#292929] dark:text-[#FFFBEA] flex flex-col justify-between shadow-inner"
            style={{
              width: `${SCREEN_WIDTH}px`,
              height: `${SCREEN_HEIGHT}px`,
              transformOrigin: '0 0',
              transform: SCREEN_MATRIX3D,
            }}
          >
            {/* Subtle OLED Glass Studio Reflection Sheen */}
            <div
              className="pointer-events-none absolute inset-0 z-30"
              style={{
                background:
                  'linear-gradient(118deg, rgba(255,255,255,0.24) 0%, rgba(255,255,255,0.05) 26%, transparent 46%)',
              }}
              aria-hidden="true"
            />

            {/* Status Bar & Dynamic Island Pill */}
            <div className="relative z-20 px-6 pt-2.5 pb-1.5 flex items-center justify-between text-[11px] font-semibold text-[#292929]/80 dark:text-[#FFFBEA]/80 tabular-nums shrink-0">
              <span>9:41</span>
              <div className="w-[94px] h-[24px] rounded-full bg-[#111111] flex items-center justify-end px-2.5 shadow-inner">
                <span className="w-2.5 h-2.5 rounded-full bg-[#1f2937] ring-1 ring-[#374151]" />
              </div>
              <span>5G</span>
            </div>

            {/* CORELOGIX Mobile Header & Navigation */}
            <div className="px-4 py-2.5 border-b border-[#292929]/10 dark:border-white/10 flex items-center justify-between gap-2 bg-[#FFFBEA] dark:bg-[#161616] shrink-0">
              <CorelogixLogo size="sm" variant="auto" />
              <div className="flex items-center gap-2.5 text-[10px] font-semibold text-[#292929]/75 dark:text-[#FFFBEA]/75">
                <Link to="/about" className="hover:text-[#292929] dark:hover:text-[#FFFBEA]">
                  About
                </Link>
                <Link to="/services" className="hover:text-[#292929] dark:hover:text-[#FFFBEA]">
                  Services
                </Link>
                <Link
                  to="/contact"
                  className="px-2.5 py-1 rounded-lg bg-[#292929] dark:bg-[#D8B337] text-white dark:text-[#161616] text-[10px] font-semibold hover:bg-[#141414] dark:hover:bg-[#e4c043] transition-colors"
                >
                  Contact
                </Link>
              </div>
            </div>

            {/* CORELOGIX Hero Block inside Phone */}
            <div className="px-4 pt-4 pb-3.5 bg-gradient-to-b from-[#FFFBEA] to-[#FFF2B8]/60 dark:from-[#161616] dark:to-[#221F15] border-b border-[#292929]/8 dark:border-white/10 shrink-0">
              <p className="text-[10px] font-semibold tracking-wide text-[#8C6D11] dark:text-[#D8B337]">
                We Store It. We Move It. We Deliver It.
              </p>
              <h2 className="mt-1 font-display font-extrabold text-[22px] leading-[1.12] tracking-tight text-[#292929] dark:text-[#FFFBEA]">
                Store Smart.{' '}
                <span className="relative inline-block text-[#9E7C14] dark:text-[#D8B337]">
                  Move Easy.
                </span>
              </h2>
              <p className="mt-1.5 text-[11.5px] leading-snug text-[#292929]/75 dark:text-[#FFFBEA]/75">
                Safe storage, package handling, and pickup and delivery for
                students, individuals, and the general public.
              </p>

              {/* Interactive Miniature Tab Controls */}
              <div className="mt-3 grid grid-cols-3 gap-1 p-1 rounded-xl bg-white/95 dark:bg-[#222222] border border-[#292929]/10 dark:border-white/10">
                {(
                  [
                    { id: 'services', label: 'Services' },
                    { id: 'steps', label: '3 Steps' },
                    { id: 'book', label: 'Quick Book' },
                  ] as const
                ).map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={`py-1.5 px-1 rounded-lg text-[10.5px] font-semibold transition-colors cursor-pointer ${
                      activeTab === tab.id
                        ? 'bg-[#292929] dark:bg-[#D8B337] text-white dark:text-[#161616]'
                        : 'text-[#292929]/70 dark:text-[#FFFBEA]/70 hover:text-[#292929] dark:hover:text-[#FFFBEA]'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Interactive Service Previews / Steps / Quick Book Area */}
            <div className="flex-1 px-4 py-3.5 flex flex-col justify-between gap-3 bg-[#FFFBEA] dark:bg-[#161616]">
              {activeTab === 'services' && (
                <div className="space-y-2.5">
                  {SERVICES.map((svc, idx) => {
                    const Icon = serviceIcons[idx];
                    const isSelected = idx === selectedServiceIndex;
                    return (
                      <button
                        key={svc.id}
                        type="button"
                        onClick={() => {
                          setSelectedServiceIndex(idx);
                          if (onSelectService) onSelectService(svc.id);
                        }}
                        className={`w-full text-left p-2.5 rounded-xl border transition-all duration-150 flex items-center justify-between gap-2 cursor-pointer ${
                          isSelected
                            ? 'bg-white dark:bg-[#242424] border-[#D8B337] shadow-xs'
                            : 'bg-white/80 dark:bg-[#1E1E1E] border-[#292929]/8 dark:border-white/10 hover:bg-white dark:hover:bg-[#242424]'
                        }`}
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          <div
                            className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
                              isSelected
                                ? 'bg-[#D8B337] text-[#292929]'
                                : 'bg-[#FFF2B8] dark:bg-[#2E2714] text-[#292929] dark:text-[#D8B337]'
                            }`}
                          >
                            <Icon className="w-4 h-4" />
                          </div>
                          <div className="min-w-0">
                            <div className="font-display font-bold text-[12px] text-[#292929] dark:text-[#FFFBEA] truncate">
                              {svc.title}
                            </div>
                            <div className="text-[10px] text-[#292929]/65 dark:text-[#FFFBEA]/65 truncate">
                              {svc.shortDescription}
                            </div>
                          </div>
                        </div>
                        <ArrowUpRight className="w-3.5 h-3.5 text-[#292929]/55 dark:text-[#D8B337] shrink-0" />
                      </button>
                    );
                  })}
                </div>
              )}

              {activeTab === 'steps' && (
                <div className="space-y-2.5">
                  {[
                    {
                      num: '01',
                      title: 'Contact Us',
                      sub: 'Tell us what you need stored or moved.',
                    },
                    {
                      num: '02',
                      title: 'Arrange Your Service',
                      sub: 'Confirm pickup or delivery details.',
                    },
                    {
                      num: '03',
                      title: "Relax, We've Got It",
                      sub: 'Safe handling and timely delivery.',
                    },
                  ].map((st) => (
                    <div
                      key={st.num}
                      className="p-3 rounded-xl bg-white dark:bg-[#202020] border border-[#292929]/8 dark:border-white/10 flex items-start gap-2.5"
                    >
                      <span className="w-7 h-7 rounded-lg bg-[#D8B337] text-[#292929] font-display font-bold text-[11px] flex items-center justify-center shrink-0 tabular-nums">
                        {st.num}
                      </span>
                      <div>
                        <div className="font-display font-bold text-[12px] text-[#292929] dark:text-[#FFFBEA]">
                          {st.title}
                        </div>
                        <div className="text-[10.5px] text-[#292929]/70 dark:text-[#FFFBEA]/70 leading-snug">
                          {st.sub}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {activeTab === 'book' && (
                <div className="p-3.5 rounded-2xl bg-white dark:bg-[#202020] border border-[#292929]/10 dark:border-white/10 space-y-3">
                  <div className="text-[11px] font-semibold text-[#292929]/65 dark:text-[#FFFBEA]/65">
                    Selected Service
                  </div>
                  <div className="grid grid-cols-2 gap-1.5">
                    {SERVICES.map((svc, idx) => (
                      <button
                        key={svc.id}
                        type="button"
                        onClick={() => setSelectedServiceIndex(idx)}
                        className={`px-2 py-2 rounded-lg text-[10.5px] font-semibold border text-left truncate cursor-pointer flex items-center justify-between ${
                          idx === selectedServiceIndex
                            ? 'bg-[#FFF2B8] dark:bg-[#D8B337] border-[#D8B337] text-[#292929]'
                            : 'bg-[#FFFBEA]/60 dark:bg-[#181818] border-[#292929]/10 dark:border-white/10 text-[#292929]/75 dark:text-[#FFFBEA]/75'
                        }`}
                      >
                        <span className="truncate">{svc.title}</span>
                        {idx === selectedServiceIndex && (
                          <Check className="w-3 h-3 shrink-0 ml-1" />
                        )}
                      </button>
                    ))}
                  </div>
                  <p className="text-[11px] text-[#292929]/75 dark:text-[#FFFBEA]/75 leading-snug">
                    Ready to book{' '}
                    <strong className="text-[#292929] dark:text-[#FFFBEA]">
                      {activeService.title}
                    </strong>
                    ? Start a WhatsApp chat directly with our Campus Gate desk.
                  </p>
                  <a
                    href={BRAND_INFO.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-2.5 px-3 rounded-xl bg-[#D8B337] hover:bg-[#c9a42c] text-[#292929] font-display font-bold text-[11.5px] flex items-center justify-center gap-1.5 transition-colors"
                  >
                    <WhatsAppIcon className="w-3.5 h-3.5" />
                    Book via WhatsApp
                  </a>
                </div>
              )}

              {/* Bottom Campus Location & WhatsApp Anchor Card */}
              <div className="rounded-2xl bg-[#292929] dark:bg-[#242424] dark:border dark:border-white/10 text-white p-3.5 flex items-center justify-between gap-2">
                <div className="min-w-0">
                  <div className="flex items-center gap-1 text-[10px] text-[#D8B337] font-semibold">
                    <MapPin className="w-3 h-3 shrink-0" />
                    <span className="truncate">Opposite Campus Gate</span>
                  </div>
                  <div className="text-[11px] font-medium text-white/85 truncate mt-0.5">
                    Chat on WhatsApp
                  </div>
                </div>
                <a
                  href={BRAND_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Chat with CORELOGIX on WhatsApp"
                  title="Chat on WhatsApp"
                  className="w-9 h-9 rounded-full bg-[#D8B337] text-[#292929] flex items-center justify-center hover:bg-[#e4c14a] transition-colors shrink-0"
                >
                  <WhatsAppIcon className="w-4 h-4" />
                </a>
              </div>

              {/* iPhone Home Indicator */}
              <div className="pt-0.5 flex justify-center">
                <div className="w-28 h-1 rounded-full bg-[#292929]/25 dark:bg-white/25" />
              </div>
            </div>
          </div>

          {/* Layer 3: Balanced Floating 3D Branded Cardboard Boxes with Studio Depth */}
          {/* Top-Left Hero Depth Box */}
          <div
            className="absolute z-30 animate-float-slow pointer-events-none"
            style={{ left: '76px', top: '148px' }}
            aria-hidden="true"
          >
            <Box3D
              size={146}
              label="CORELOGIX"
              rotateX={-22}
              rotateY={32}
              rotateZ={-4}
            />
          </div>

          {/* Upper-Center Accent Box */}
          <div
            className="absolute z-10 animate-float-slow-alt pointer-events-none"
            style={{ left: '348px', top: '62px' }}
            aria-hidden="true"
          >
            <Box3D
              size={92}
              label="SAFE"
              rotateX={-24}
              rotateY={-30}
              rotateZ={5}
            />
          </div>

          {/* Mid-Left Floating Box */}
          <div
            className="absolute z-30 animate-float-slow pointer-events-none"
            style={{ left: '46px', top: '435px' }}
            aria-hidden="true"
          >
            <Box3D
              size={108}
              label="STORE"
              rotateX={-20}
              rotateY={38}
              rotateZ={4}
            />
          </div>

          {/* Lower-Right Floating Box */}
          <div
            className="absolute z-30 animate-float-slow-alt pointer-events-none"
            style={{ left: '842px', top: '760px' }}
            aria-hidden="true"
          >
            <Box3D
              size={128}
              label="MOVE"
              rotateX={-24}
              rotateY={-38}
              rotateZ={-3}
            />
          </div>
        </div>
      </div>
    </div>
  );
};
