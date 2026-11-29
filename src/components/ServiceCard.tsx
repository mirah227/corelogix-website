import React from 'react';
import { ArrowRight } from 'lucide-react';
import { ServiceItem } from '../data/corelogixData';
import { ServiceVisual3D } from './ServiceVisual3D';

interface ServiceCardProps {
  service: ServiceItem;
  onLearnMore?: (service: ServiceItem) => void;
  onQuickRequest?: (serviceTitle: string) => void;
  learnMoreHref?: string;
}

export const ServiceCard: React.FC<ServiceCardProps> = ({
  service,
  onLearnMore,
  onQuickRequest,
}) => {
  return (
    <article className="group bg-white dark:bg-[#222222] rounded-3xl p-5 sm:p-6 border border-[#292929]/10 dark:border-white/10 card-elevated hover:card-elevated-hover hover:-translate-y-1 transition-all duration-200 flex flex-col justify-between gap-5">
      <div className="space-y-5">
        <ServiceVisual3D serviceId={service.id} />

        <div className="space-y-2.5 px-1">
          <div className="flex items-center justify-between gap-4">
            <span className="font-display font-bold text-xs tracking-wider text-[#9E7C14] dark:text-[#D8B337] tabular-nums">
              {service.index}
            </span>
          </div>
          <h3 className="font-display font-extrabold text-xl sm:text-2xl text-[#292929] dark:text-[#FFFBEA] tracking-tight">
            {service.title}
          </h3>
          <p className="text-sm sm:text-base text-[#292929]/75 dark:text-[#FFFBEA]/75 leading-relaxed">
            {service.shortDescription}
          </p>
        </div>
      </div>

      <div className="px-1 pt-2 flex items-center justify-between border-t border-[#292929]/8 dark:border-white/10">
        {onLearnMore && (
          <button
            type="button"
            onClick={() => onLearnMore(service)}
            className="inline-flex items-center gap-2 py-2.5 px-4 rounded-xl bg-[#FFFBEA] dark:bg-[#2B2616] hover:bg-[#D8B337] dark:hover:bg-[#D8B337] text-[#292929] dark:text-[#FFFBEA] dark:hover:text-[#161616] font-display font-semibold text-sm border border-[#292929]/12 dark:border-white/15 transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D8B337]"
          >
            Learn More
            <ArrowRight className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5" />
          </button>
        )}

        {onQuickRequest && (
          <button
            type="button"
            onClick={() => onQuickRequest(service.title)}
            className="text-xs sm:text-sm font-semibold text-[#292929]/70 dark:text-[#FFFBEA]/75 hover:text-[#292929] dark:hover:text-[#D8B337] underline underline-offset-4 decoration-[#D8B337] cursor-pointer whitespace-nowrap shrink-0"
          >
            Request Service
          </button>
        )}
      </div>
    </article>
  );
};
