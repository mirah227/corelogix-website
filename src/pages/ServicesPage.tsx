import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { CheckCircle2, ArrowRight } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { ServicesSection } from '../components/ServicesSection';
import { ServiceVisual3D } from '../components/ServiceVisual3D';
import { PromoBanner } from '../components/PromoBanner';
import { SERVICES, ServiceItem, BRAND_INFO } from '../data/corelogixData';
import { WhatsAppIcon } from '../components/WhatsAppIcon';

export const ServicesPage: React.FC = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [selectedServiceModal, setSelectedServiceModal] =
    useState<ServiceItem | null>(null);

  useEffect(() => {
    const highlight = searchParams.get('highlight');
    if (highlight) {
      const found = SERVICES.find((s) => s.id === highlight);
      if (found) {
        setSelectedServiceModal(found);
      }
    }
  }, [searchParams]);

  const handleRequestService = (serviceTitle: string) => {
    navigate(`/contact?service=${encodeURIComponent(serviceTitle)}`);
  };

  return (
    <>
      <PageHeader
        kicker="Our Services"
        title="Storage, Package Handling and Logistics Services."
        description="Whether you need safe temporary storage, reliable parcel receiving, scheduled pickup and delivery, or moving assistance, choose the service that fits your needs."
      />

      {/* Interactive Overview Grid + Modal */}
      <ServicesSection
        selectedService={selectedServiceModal}
        onSelectService={setSelectedServiceModal}
        onRequestService={handleRequestService}
      />

      {/* Detailed Service Breakdown Presentations */}
      <section className="py-16 sm:py-20 bg-white dark:bg-[#1C1C1C] border-t border-[#292929]/8 dark:border-white/10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          <div className="max-w-2xl space-y-2">
            <p className="text-sm font-semibold tracking-wide text-[#9E7C14] dark:text-[#D8B337]">
              Detailed Breakdown
            </p>
            <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-[#292929] dark:text-[#FFFBEA] tracking-tight">
              What Each Service Includes
            </h2>
          </div>

          <div className="space-y-10">
            {SERVICES.map((service, idx) => (
              <div
                key={service.id}
                className="rounded-3xl bg-[#FFFBEA] dark:bg-[#242424] border border-[#292929]/10 dark:border-white/10 p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
              >
                <div
                  className={`lg:col-span-5 ${
                    idx % 2 === 1 ? 'lg:order-2' : ''
                  }`}
                >
                  <ServiceVisual3D serviceId={service.id} />
                </div>

                <div
                  className={`lg:col-span-7 space-y-4 ${
                    idx % 2 === 1 ? 'lg:order-1' : ''
                  }`}
                >
                  <span className="font-display font-bold text-xs tracking-wider text-[#9E7C14] dark:text-[#D8B337] tabular-nums">
                    Service {service.index}
                  </span>
                  <h3 className="font-display font-extrabold text-2xl sm:text-3xl text-[#292929] dark:text-[#FFFBEA] tracking-tight">
                    {service.title}
                  </h3>
                  <p className="text-sm sm:text-base text-[#292929]/80 dark:text-[#FFFBEA]/80 leading-relaxed">
                    {service.fullDescription}
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                    <div className="space-y-2">
                      <h4 className="font-display font-bold text-sm text-[#292929] dark:text-[#FFFBEA]">
                        Ideal For
                      </h4>
                      <ul className="space-y-1.5">
                        {service.idealFor.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2 text-xs sm:text-sm text-[#292929]/80 dark:text-[#FFFBEA]/75"
                          >
                            <CheckCircle2 className="w-4 h-4 text-[#9E7C14] dark:text-[#D8B337] shrink-0 mt-0.5" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="space-y-2">
                      <h4 className="font-display font-bold text-sm text-[#292929] dark:text-[#FFFBEA]">
                        Included
                      </h4>
                      <ul className="space-y-1.5">
                        {service.includes.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2 text-xs sm:text-sm text-[#292929]/80 dark:text-[#FFFBEA]/75"
                          >
                            <CheckCircle2 className="w-4 h-4 text-[#9E7C14] dark:text-[#D8B337] shrink-0 mt-0.5" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="pt-3 flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() => handleRequestService(service.title)}
                      className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#292929] hover:bg-[#141414] dark:bg-[#D8B337] dark:hover:bg-[#e5c24a] text-white dark:text-[#161616] font-display font-semibold text-sm transition-colors cursor-pointer"
                    >
                      {service.ctaLabel}
                      <ArrowRight className="w-4 h-4 text-[#D8B337] dark:text-[#161616]" />
                    </button>

                    <a
                      href={BRAND_INFO.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-3 rounded-xl bg-white dark:bg-[#1A1A1A] hover:bg-[#FFF2B8] dark:hover:bg-[#302B1C] text-[#292929] dark:text-[#FFFBEA] border border-[#292929]/15 dark:border-white/15 font-display font-semibold text-sm transition-colors"
                    >
                      <span className="w-6 h-6 rounded-full bg-[#D8B337] text-[#292929] flex items-center justify-center shrink-0">
                        <WhatsAppIcon className="w-3.5 h-3.5" />
                      </span>
                      Chat on WhatsApp
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <PromoBanner />
    </>
  );
};
