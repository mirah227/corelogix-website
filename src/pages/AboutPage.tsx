import React from 'react';
import { Link } from 'react-router-dom';
import { Target, Eye, Users, ArrowRight, CheckCircle2 } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { AboutSection } from '../components/AboutSection';
import { VehiclePlaceholder } from '../components/VehiclePlaceholder';
import { PromoBanner } from '../components/PromoBanner';
import { BRAND_INFO } from '../data/corelogixData';

export const AboutPage: React.FC = () => {
  const audiences = [
    {
      title: 'University Students',
      description:
        'Convenient storage during holidays and breaks, safe package holding while in lectures, and smooth moves between accommodations.',
    },
    {
      title: 'Individuals & Professionals',
      description:
        'Flexible temporary storage between apartment leases, reliable parcel receiving while at work, and local deliveries.',
    },
    {
      title: 'General Public & Households',
      description:
        'Accessible space for seasonal belongings, home renovations, decluttering, and dependable pickup and delivery support.',
    },
  ];

  return (
    <>
      <PageHeader
        kicker="About CORELOGIX"
        title="Storage and Convenience Logistics Built for Everyone."
        description="CORELOGIX makes storing, managing, and moving your belongings simple. We serve students, individuals, and the general public from Pizza Events, Opposite Campus Gate."
      />

      {/* Company Introduction & Visuals */}
      <AboutSection />

      {/* Mission & Vision */}
      <section className="py-16 sm:py-20 bg-[#FFFBEA] dark:bg-[#141414]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            <div className="rounded-3xl bg-white dark:bg-[#222222] p-7 sm:p-8 border border-[#292929]/10 dark:border-white/10 card-elevated space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-[#D8B337] text-[#292929] flex items-center justify-center">
                <Target className="w-6 h-6" />
              </div>
              <h2 className="font-display font-extrabold text-2xl text-[#292929] dark:text-[#FFFBEA] tracking-tight">
                Our Mission
              </h2>
              <p className="text-base text-[#292929]/80 dark:text-[#FFFBEA]/80 leading-relaxed">
                To remove the friction from storing, receiving, and moving
                personal belongings by offering clean storage spaces,
                trustworthy package handling, and responsive pickup and delivery
                at an accessible location.
              </p>
            </div>

            <div className="rounded-3xl bg-[#292929] dark:bg-[#262626] text-white p-7 sm:p-8 border border-[#292929]/15 dark:border-white/15 card-elevated space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-[#D8B337] text-[#292929] flex items-center justify-center">
                <Eye className="w-6 h-6" />
              </div>
              <h2 className="font-display font-extrabold text-2xl text-white tracking-tight">
                Our Vision
              </h2>
              <p className="text-base text-white/80 leading-relaxed">
                To be the most trusted everyday storage and convenience
                logistics partner in our community, known for careful handling,
                calm customer service, and dependable delivery whenever people
                need space or support.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Who We Serve */}
      <section className="py-16 sm:py-20 bg-white dark:bg-[#1C1C1C] border-y border-[#292929]/8 dark:border-white/10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl space-y-3 mb-12">
            <p className="text-sm font-semibold tracking-wide text-[#9E7C14] dark:text-[#D8B337]">
              Who We Serve
            </p>
            <h2
              className="font-display font-extrabold text-[#292929] dark:text-[#FFFBEA] tracking-tight leading-[1.12]"
              style={{
                fontSize: 'clamp(1.75rem, 3vw, 2.5rem)',
                textWrap: 'balance',
              }}
            >
              Designed for Students, Individuals and the General Public.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {audiences.map((item) => (
              <div
                key={item.title}
                className="rounded-3xl bg-[#FFFBEA] dark:bg-[#242424] p-6 sm:p-7 border border-[#292929]/10 dark:border-white/10 space-y-3"
              >
                <div className="w-10 h-10 rounded-xl bg-[#292929] dark:bg-[#D8B337] text-[#D8B337] dark:text-[#161616] flex items-center justify-center">
                  <Users className="w-5 h-5" />
                </div>
                <h3 className="font-display font-bold text-xl text-[#292929] dark:text-[#FFFBEA]">
                  {item.title}
                </h3>
                <p className="text-sm text-[#292929]/80 dark:text-[#FFFBEA]/75 leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Business Operations & Transportation */}
      <section className="py-16 sm:py-20 bg-[#FFFBEA] dark:bg-[#141414]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-5">
              <p className="text-sm font-semibold tracking-wide text-[#9E7C14] dark:text-[#D8B337]">
                Operations &amp; Transportation
              </p>
              <h2
                className="font-display font-extrabold text-[#292929] dark:text-[#FFFBEA] tracking-tight leading-[1.12]"
                style={{
                  fontSize: 'clamp(1.75rem, 3vw, 2.5rem)',
                  textWrap: 'balance',
                }}
              >
                Pickup &amp; Delivery
              </h2>
              <p className="text-base text-[#292929]/80 dark:text-[#FFFBEA]/80 leading-relaxed">
                Our physical hub at <strong>{BRAND_INFO.location}</strong> works
                alongside our operational transport team to handle collections,
                storage arrangements, and timely deliveries across town.
              </p>
              <ul className="space-y-2.5 text-sm text-[#292929]/80 dark:text-[#FFFBEA]/80">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#9E7C14] dark:text-[#D8B337] shrink-0 mt-0.5" />
                  <span>Scheduled doorstep pickup for boxes, bags, and parcels</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#9E7C14] dark:text-[#D8B337] shrink-0 mt-0.5" />
                  <span>Careful loading and organized handling during transit</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#9E7C14] dark:text-[#D8B337] shrink-0 mt-0.5" />
                  <span>Clear WhatsApp updates before arrival and delivery</span>
                </li>
              </ul>
              <div className="pt-2">
                <Link
                  to="/services"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#292929] hover:bg-[#141414] dark:bg-[#D8B337] dark:hover:bg-[#e5c24a] text-white dark:text-[#161616] font-display font-semibold text-sm transition-colors"
                >
                  Explore Services
                  <ArrowRight className="w-4 h-4 text-[#D8B337] dark:text-[#161616]" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <VehiclePlaceholder />
            </div>
          </div>
        </div>
      </section>

      <PromoBanner />
    </>
  );
};
