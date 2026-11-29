import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, Archive, Package, Truck, Boxes, MapPin } from 'lucide-react';
import { HeroSection } from '../components/HeroSection';
import { WhyChooseSection } from '../components/WhyChooseSection';
import { PromoBanner } from '../components/PromoBanner';
import { TestimonialCard } from '../components/TestimonialCard';
import { BRAND_INFO, SERVICES } from '../data/corelogixData';
import { CUSTOMER_REVIEWS } from '../data/testimonialsData';

const serviceIcons = {
  'storage-services': Archive,
  'package-handling': Package,
  'pickup-delivery': Truck,
  'moving-assistance': Boxes,
} as const;

export const HomePage: React.FC = () => {
  const navigate = useNavigate();

  const handleSelectServiceFromPhone = (serviceId: string) => {
    navigate(`/services?highlight=${serviceId}`);
  };

  const previewReviews = CUSTOMER_REVIEWS.slice(0, 3);

  return (
    <>
      {/* 1 & 2. Hero Section & 3D Smartphone Presentation */}
      <HeroSection onSelectService={handleSelectServiceFromPhone} />

      {/* 3. Brief Introduction to CORELOGIX with Official Delivery Specialist Photo */}
      <section className="py-12 sm:py-16 bg-white dark:bg-[#1C1C1C] border-y border-[#292929]/8 dark:border-white/10 transition-colors duration-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-[#FFFBEA] dark:bg-[#242424] border border-[#292929]/10 dark:border-white/10 p-6 sm:p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-5">
              <div className="relative w-full max-w-[380px] mx-auto aspect-square rounded-3xl overflow-hidden border border-[#292929]/10 dark:border-white/15 bg-[#E6E4DF] dark:bg-[#1A1A1A] card-elevated">
                <img
                  src="/assets/aistudio/IMG-20261129-WA0017_cac10b91.jpg"
                  alt="CORELOGIX delivery specialist wearing golden yellow and black uniform holding a CORELOGIX branded package"
                  className="w-full h-full object-cover object-top"
                />
              </div>
            </div>

            <div className="lg:col-span-7 space-y-5">
              <div className="space-y-3">
                <p className="text-sm font-semibold tracking-wide text-[#9E7C14] dark:text-[#D8B337]">
                  Meet CORELOGIX
                </p>
                <h2
                  className="font-display font-extrabold text-[#292929] dark:text-[#FFFBEA] tracking-tight leading-[1.15]"
                  style={{
                    fontSize: 'clamp(1.65rem, 2.8vw, 2.25rem)',
                    textWrap: 'balance',
                  }}
                >
                  Reliable Storage and Logistics for Everyday Life.
                </h2>
                <p className="text-base text-[#292929]/80 dark:text-[#FFFBEA]/78 leading-relaxed max-w-[60ch]">
                  CORELOGIX helps students, individuals, and the general public
                  store belongings safely, receive parcels without worry, and
                  arrange dependable pickup and delivery from our base at{' '}
                  <strong className="font-semibold text-[#292929] dark:text-[#FFFBEA]">
                    {BRAND_INFO.location}
                  </strong>
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-1">
                <Link
                  to="/about"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#292929] dark:bg-[#D8B337] hover:bg-[#141414] dark:hover:bg-[#e4c043] text-white dark:text-[#161616] font-display font-semibold text-sm transition-colors whitespace-nowrap shrink-0"
                >
                  About CORELOGIX
                  <ArrowRight className="w-4 h-4 text-[#D8B337] dark:text-[#161616]" />
                </Link>
                <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-[#292929]/70 dark:text-[#FFFBEA]/70">
                  <MapPin className="w-4 h-4 text-[#9E7C14] dark:text-[#D8B337] shrink-0" />
                  {BRAND_INFO.location}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Short Service Previews */}
      <section className="py-16 sm:py-20 bg-[#FFFBEA] dark:bg-[#141414] transition-colors duration-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div className="space-y-2.5 max-w-2xl">
              <p className="text-sm font-semibold tracking-wide text-[#9E7C14] dark:text-[#D8B337]">
                What We Offer
              </p>
              <h2
                className="font-display font-extrabold text-[#292929] dark:text-[#FFFBEA] tracking-tight leading-[1.12]"
                style={{
                  fontSize: 'clamp(1.85rem, 3.2vw, 2.75rem)',
                  textWrap: 'balance',
                }}
              >
                Services Built Around Your Schedule.
              </h2>
            </div>

            <Link
              to="/services"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white dark:bg-[#222222] hover:bg-[#FFF2B8] dark:hover:bg-[#2E291A] text-[#292929] dark:text-[#FFFBEA] border border-[#292929]/15 dark:border-white/15 font-display font-semibold text-sm transition-colors whitespace-nowrap shrink-0"
            >
              Explore All Services
              <ArrowRight className="w-4 h-4 text-[#9E7C14] dark:text-[#D8B337]" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {SERVICES.map((service) => {
              const Icon = serviceIcons[service.id];
              return (
                <Link
                  key={service.id}
                  to={`/services?highlight=${service.id}`}
                  className="group rounded-3xl bg-white dark:bg-[#222222] p-6 border border-[#292929]/10 dark:border-white/10 card-elevated hover:card-elevated-hover hover:-translate-y-1 transition-all duration-200 flex flex-col justify-between gap-5"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="w-11 h-11 rounded-2xl bg-[#FFF2B8] dark:bg-[#2B2616] text-[#292929] dark:text-[#D8B337] flex items-center justify-center group-hover:bg-[#D8B337] group-hover:text-[#292929] transition-colors">
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="font-display font-bold text-xs text-[#9E7C14] dark:text-[#D8B337] tabular-nums">
                        {service.index}
                      </span>
                    </div>
                    <h3 className="font-display font-extrabold text-lg text-[#292929] dark:text-[#FFFBEA] tracking-tight">
                      {service.title}
                    </h3>
                    <p className="text-sm text-[#292929]/75 dark:text-[#FFFBEA]/75 leading-relaxed">
                      {service.shortDescription}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-[#292929]/8 dark:border-white/10 inline-flex items-center gap-1.5 text-xs font-display font-bold text-[#292929] dark:text-[#FFFBEA] group-hover:text-[#9E7C14] dark:group-hover:text-[#D8B337] transition-colors">
                    <span>View details</span>
                    <ArrowRight className="w-3.5 h-3.5 text-[#D8B337] transition-transform duration-150 group-hover:translate-x-0.5" />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. Why Choose Us Highlights */}
      <WhyChooseSection />

      {/* 6. Small Customer Review Preview */}
      <section className="py-16 sm:py-20 bg-[#FFFBEA] dark:bg-[#141414] border-t border-[#292929]/8 dark:border-white/10 transition-colors duration-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div className="space-y-2.5 max-w-2xl">
              <p className="text-sm font-semibold tracking-wide text-[#9E7C14] dark:text-[#D8B337]">
                Customer Reviews
              </p>
              <h2
                className="font-display font-extrabold text-[#292929] dark:text-[#FFFBEA] tracking-tight leading-[1.12]"
                style={{
                  fontSize: 'clamp(1.85rem, 3.2vw, 2.75rem)',
                  textWrap: 'balance',
                }}
              >
                What Our Customers Say
              </h2>
              <p className="text-base text-[#292929]/75 dark:text-[#FFFBEA]/75 leading-relaxed">
                Read honest words from people who have used CORELOGIX.
              </p>
            </div>

            <Link
              to="/reviews"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white dark:bg-[#222222] hover:bg-[#FFF2B8] dark:hover:bg-[#2E291A] text-[#292929] dark:text-[#FFFBEA] border border-[#292929]/15 dark:border-white/15 font-display font-semibold text-sm transition-colors whitespace-nowrap shrink-0"
            >
              Read All Reviews
              <ArrowRight className="w-4 h-4 text-[#9E7C14] dark:text-[#D8B337]" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {previewReviews.map((review) => (
              <TestimonialCard key={review.id} review={review} />
            ))}
          </div>
        </div>
      </section>

      {/* 7. Contact CTA */}
      <PromoBanner />
    </>
  );
};
