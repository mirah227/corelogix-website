import React from 'react';
import { ArrowRight, CheckCircle2, X } from 'lucide-react';
import { BRAND_INFO, SERVICES, ServiceItem } from '../data/corelogixData';
import { ServiceCard } from './ServiceCard';
import { WhatsAppIcon } from './WhatsAppIcon';

interface ServicesSectionProps {
  selectedService: ServiceItem | null;
  onSelectService: (service: ServiceItem | null) => void;
  onRequestService: (serviceTitle: string) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  selectedService,
  onSelectService,
  onRequestService,
}) => {
  return (
    <section className="py-16 sm:py-20 bg-[#FFFBEA] dark:bg-[#141414] transition-colors duration-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {SERVICES.map((service) => (
            <ServiceCard
              key={service.id}
              service={service}
              onLearnMore={onSelectService}
              onQuickRequest={onRequestService}
            />
          ))}
        </div>
      </div>

      {/* Service Detail Modal */}
      {selectedService && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-[#292929]/55 dark:bg-black/75 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="service-modal-title"
          onClick={() => onSelectService(null)}
        >
          <div
            className="relative w-full max-w-xl rounded-3xl bg-[#FFFBEA] dark:bg-[#1E1E1E] border border-[#292929]/15 dark:border-white/15 p-6 sm:p-8 shadow-2xl space-y-6 max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-bold tracking-wider text-[#9E7C14] dark:text-[#D8B337] tabular-nums">
                  Service {selectedService.index}
                </p>
                <h3
                  id="service-modal-title"
                  className="mt-1 font-display font-extrabold text-2xl sm:text-3xl text-[#292929] dark:text-[#FFFBEA] tracking-tight"
                >
                  {selectedService.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => onSelectService(null)}
                className="w-10 h-10 rounded-xl bg-white dark:bg-[#292929] border border-[#292929]/12 dark:border-white/15 flex items-center justify-center text-[#292929] dark:text-[#FFFBEA] hover:bg-[#FFF2B8] dark:hover:bg-[#333333] transition-colors cursor-pointer shrink-0"
                aria-label="Close service details"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="text-sm sm:text-base text-[#292929]/85 dark:text-[#FFFBEA]/80 leading-relaxed">
              {selectedService.fullDescription}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-2">
              <div className="rounded-2xl bg-white dark:bg-[#262626] p-4 border border-[#292929]/10 dark:border-white/10 space-y-2.5">
                <h4 className="font-display font-bold text-sm text-[#292929] dark:text-[#FFFBEA]">
                  Ideal For
                </h4>
                <ul className="space-y-2">
                  {selectedService.idealFor.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-xs sm:text-sm text-[#292929]/80 dark:text-[#FFFBEA]/78"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#9E7C14] dark:text-[#D8B337] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl bg-white dark:bg-[#262626] p-4 border border-[#292929]/10 dark:border-white/10 space-y-2.5">
                <h4 className="font-display font-bold text-sm text-[#292929] dark:text-[#FFFBEA]">
                  What You Get
                </h4>
                <ul className="space-y-2">
                  {selectedService.includes.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-xs sm:text-sm text-[#292929]/80 dark:text-[#FFFBEA]/78"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#9E7C14] dark:text-[#D8B337] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-3">
              <a
                href={BRAND_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 px-5 py-3 rounded-xl bg-[#D8B337] hover:bg-[#c9a42c] text-[#292929] font-display font-bold text-sm transition-colors whitespace-nowrap shrink-0"
              >
                <span className="w-6 h-6 rounded-full bg-[#292929] text-[#D8B337] flex items-center justify-center shrink-0">
                  <WhatsAppIcon className="w-3.5 h-3.5" />
                </span>
                Chat on WhatsApp
              </a>

              <button
                type="button"
                onClick={() => {
                  const title = selectedService.title;
                  onSelectService(null);
                  onRequestService(title);
                }}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#292929] dark:bg-white/12 hover:bg-[#141414] dark:hover:bg-white/20 text-white font-display font-semibold text-sm transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                {selectedService.ctaLabel}
                <ArrowRight className="w-4 h-4 text-[#D8B337]" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
