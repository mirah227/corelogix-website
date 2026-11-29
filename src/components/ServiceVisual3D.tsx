import React, { useState } from 'react';
import { PackageCheck, ShieldCheck, MapPin, Archive } from 'lucide-react';
import { Box3D } from './Box3D';
import { VehiclePlaceholder } from './VehiclePlaceholder';
import { LIFESTYLE_PHOTOS, ServiceItem } from '../data/corelogixData';

interface ServiceVisual3DProps {
  serviceId: ServiceItem['id'];
}

export const ServiceVisual3D: React.FC<ServiceVisual3DProps> = ({ serviceId }) => {
  const [imgError, setImgError] = useState(false);

  if (serviceId === 'storage-services') {
    return (
      <div className="relative h-56 w-full rounded-2xl overflow-hidden bg-gradient-to-br from-[#FFF2B8]/80 via-[#FFFBEA] to-white dark:from-[#2B2616] dark:via-[#222222] dark:to-[#1A1A1A] border border-[#292929]/8 dark:border-white/10 flex items-center justify-center">
        <div
          className="absolute inset-x-8 bottom-8 h-[2px] bg-[#292929]/12 dark:bg-white/15"
          aria-hidden="true"
        />
        <div
          className="absolute inset-x-12 top-10 h-[1px] bg-[#292929]/8 dark:bg-white/10"
          aria-hidden="true"
        />
        <div className="relative flex items-end justify-center gap-3 pt-4 transition-transform duration-300 group-hover:scale-[1.03]">
          <div className="transform translate-y-1">
            <Box3D size={74} label="SPACE" rotateX={-22} rotateY={-36} />
          </div>
          <div className="flex flex-col items-center -ml-3">
            <div className="-mb-3 z-20">
              <Box3D size={54} label="SAFE" rotateX={-24} rotateY={-32} />
            </div>
            <div className="z-10">
              <Box3D size={66} label="STORE" rotateX={-22} rotateY={-38} />
            </div>
          </div>
        </div>
        <div className="absolute top-3.5 right-4 flex items-center gap-1.5 text-[11px] font-semibold text-[#292929]/70 dark:text-[#FFFBEA]/80">
          <ShieldCheck className="w-3.5 h-3.5 text-[#9E7C14] dark:text-[#D8B337]" />
          <span>Clean &amp; Monitored Space</span>
        </div>
      </div>
    );
  }

  if (serviceId === 'package-handling') {
    return (
      <div className="relative h-56 w-full rounded-2xl overflow-hidden bg-gradient-to-br from-[#292929] to-[#1a1a1a] border border-[#292929]/10 dark:border-white/10 flex items-center justify-center px-5">
        <div
          className="absolute inset-0 opacity-35"
          style={{
            background:
              'radial-gradient(circle at 45% 48%, #D8B337 0%, transparent 65%)',
          }}
          aria-hidden="true"
        />
        <div className="relative z-10 flex items-center gap-6">
          <div className="transition-transform duration-300 group-hover:-translate-y-1">
            <Box3D size={80} label="PARCEL" rotateX={-20} rotateY={-34} />
          </div>
          <div className="space-y-2.5 text-left">
            <div className="w-32 rounded-xl bg-white/10 border border-white/15 px-3 py-2.5 backdrop-blur-xs">
              <div className="flex items-center gap-1.5 text-[11px] font-semibold text-[#D8B337]">
                <PackageCheck className="w-3.5 h-3.5 shrink-0" />
                <span>Safe Keeping</span>
              </div>
              <p className="mt-1 text-[10px] text-white/75 leading-snug">
                Logged &amp; held securely until pickup
              </p>
            </div>
            <div className="w-32 rounded-xl bg-white/10 border border-white/15 px-3 py-2 text-[10px] text-white/85 font-medium flex items-center gap-1.5">
              <MapPin className="w-3 h-3 text-[#D8B337] shrink-0" />
              <span>Opposite Campus Gate</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (serviceId === 'pickup-delivery') {
    return <VehiclePlaceholder />;
  }

  // moving-assistance (uses clean unbranded packing photo + CORELOGIX 3D box)
  return (
    <div className="relative h-56 w-full rounded-2xl overflow-hidden bg-gradient-to-br from-[#FFF2B8] to-[#FFFBEA] dark:from-[#2B2616] dark:to-[#1C1C1C] border border-[#292929]/8 dark:border-white/10">
      {!imgError ? (
        <img
          src={LIFESTYLE_PHOTOS.cleanPackingPhoto}
          alt="Customer holding a neatly packed cardboard box ready for moving and storage"
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          className="w-full h-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.03]"
        />
      ) : (
        <div className="w-full h-full flex items-center justify-center">
          <Archive className="w-10 h-10 text-[#292929]/40 dark:text-[#FFFBEA]/40" />
        </div>
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-[#292929]/60 via-transparent to-transparent" />
      <div className="absolute bottom-3.5 left-4 z-10 text-xs font-medium text-white/95">
        Packing, Loading &amp; Relocation Support
      </div>
      <div className="absolute bottom-3 right-4 z-10 transition-transform duration-300 group-hover:-translate-y-1">
        <Box3D size={52} label="MOVE" rotateX={-24} rotateY={-36} />
      </div>
    </div>
  );
};
