import React, { useState } from 'react';
import { Truck, Camera } from 'lucide-react';
import { BRAND_INFO } from '../data/corelogixData';

interface VehiclePlaceholderProps {
  className?: string;
  compact?: boolean;
}

/**
 * Clean vehicle media frame under the "Pickup & Delivery" heading.
 * Automatically displays BRAND_INFO.vehiclePhotoUrl once an actual CORELOGIX
 * vehicle photograph is supplied; renders a clean editorial placeholder otherwise.
 */
export const VehiclePlaceholder: React.FC<VehiclePlaceholderProps> = ({
  className = '',
  compact = false,
}) => {
  const [imgError, setImgError] = useState(false);

  if (BRAND_INFO.vehiclePhotoUrl && !imgError) {
    return (
      <div
        className={`relative rounded-2xl overflow-hidden bg-[#FFFBEA] border border-[#292929]/10 ${
          compact ? 'aspect-[16/10]' : 'h-56 w-full'
        } ${className}`}
      >
        <img
          src={BRAND_INFO.vehiclePhotoUrl}
          alt="CORELOGIX transport vehicle for pickup and delivery"
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#292929]/70 via-[#292929]/25 to-transparent px-4 py-3">
          <p className="font-display font-bold text-xs sm:text-sm text-white">
            Pickup &amp; Delivery
          </p>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`relative rounded-2xl overflow-hidden bg-gradient-to-br from-[#FFFBEA] via-[#FFF2B8]/65 to-white dark:from-[#242424] dark:via-[#2B2616] dark:to-[#1C1C1C] border border-dashed border-[#292929]/25 dark:border-white/20 flex flex-col items-center justify-center text-center p-5 ${
        compact ? 'min-h-[132px]' : 'h-56 w-full'
      } ${className}`}
    >
      <div className="w-11 h-11 rounded-2xl bg-[#292929] dark:bg-[#D8B337] text-[#D8B337] dark:text-[#161616] flex items-center justify-center mb-3 shadow-xs">
        <Truck className="w-5 h-5" />
      </div>
      <div className="font-display font-bold text-sm sm:text-base text-[#292929] dark:text-[#FFFBEA]">
        Pickup &amp; Delivery
      </div>
      <div className="mt-1 inline-flex items-center gap-1.5 text-xs text-[#292929]/65 dark:text-[#FFFBEA]/65">
        <Camera className="w-3.5 h-3.5 text-[#9E7C14] dark:text-[#D8B337] shrink-0" />
        <span>Vehicle photograph slot</span>
      </div>
    </div>
  );
};
