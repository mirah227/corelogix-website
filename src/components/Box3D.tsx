import React from 'react';

interface Box3DProps {
  size?: number;
  label?: string;
  className?: string;
  rotateX?: number;
  rotateY?: number;
  rotateZ?: number;
  tapeColor?: string;
  showEmblem?: boolean;
}

/**
 * Photorealistic CSS 3D Studio Cardboard Box constructed with 6 preserve-3d planes,
 * subtle corrugated kraft fiber texture, beveled flap creases, golden packing tape,
 * subtle CORELOGIX emblem & stencil branding, and soft multi-layer studio shadows.
 */
export const Box3D: React.FC<Box3DProps> = ({
  size = 84,
  label = 'CORELOGIX',
  className = '',
  rotateX = -24,
  rotateY = -36,
  rotateZ = 0,
  tapeColor = '#D8B337',
  showEmblem = true,
}) => {
  const half = size / 2;

  return (
    <div
      className={`relative select-none pointer-events-none ${className}`}
      style={{
        width: `${size}px`,
        height: `${size}px`,
        perspective: '1000px',
      }}
      aria-hidden="true"
    >
      {/* Multi-layered soft commercial studio shadow */}
      <div
        className="absolute left-1/2 top-1/2 -translate-x-1/2 rounded-full blur-xl opacity-30"
        style={{
          width: `${size * 1.15}px`,
          height: `${size * 0.44}px`,
          marginTop: `${size * 0.48}px`,
          background:
            'radial-gradient(ellipse at center, rgba(41, 41, 41, 0.72) 0%, rgba(41, 41, 41, 0.18) 52%, transparent 76%)',
        }}
      />
      <div
        className="absolute left-1/2 top-1/2 -translate-x-1/2 rounded-full blur-md opacity-22"
        style={{
          width: `${size * 0.78}px`,
          height: `${size * 0.24}px`,
          marginTop: `${size * 0.44}px`,
          background:
            'radial-gradient(ellipse at center, rgba(41, 41, 41, 0.85) 0%, transparent 72%)',
        }}
      />

      {/* 3D Cube Container */}
      <div
        className="w-full h-full preserve-3d relative"
        style={{
          transform: `rotateX(${rotateX}deg) rotateY(${rotateY}deg) rotateZ(${rotateZ}deg)`,
        }}
      >
        {/* Front Face */}
        <div
          className="absolute inset-0 flex flex-col justify-between p-2 border border-[#A57842]/45 overflow-hidden"
          style={{
            transform: `translateZ(${half}px)`,
            backgroundImage:
              'repeating-linear-gradient(0deg, rgba(41,41,41,0.025) 0px, rgba(41,41,41,0.025) 1px, transparent 1px, transparent 3px), linear-gradient(155deg, #E7C693 0%, #D9B077 52%, #C99C60 100%)',
            boxShadow:
              'inset 0 1px 0 rgba(255, 250, 236, 0.48), inset 0 -6px 14px rgba(102, 66, 26, 0.12)',
          }}
        >
          {/* Top tape wrap overhang with subtle gloss */}
          <div
            className="mx-auto -mt-2 rounded-b-[1px] relative overflow-hidden"
            style={{
              width: `${Math.max(14, Math.round(size * 0.2))}px`,
              height: `${Math.max(10, Math.round(size * 0.15))}px`,
              background: `linear-gradient(180deg, ${tapeColor} 0%, #c8a229 100%)`,
              boxShadow: '0 1px 2px rgba(41,41,41,0.18)',
            }}
          >
            <div className="absolute inset-0 bg-gradient-to-r from-white/25 via-transparent to-black/10" />
          </div>

          {/* Subtle CORELOGIX Emblem Center Watermark Stamp */}
          {showEmblem && size >= 68 && (
            <div className="flex items-center justify-center my-auto opacity-30">
              <svg
                viewBox="0 0 40 40"
                fill="none"
                style={{
                  width: `${Math.round(size * 0.28)}px`,
                  height: `${Math.round(size * 0.28)}px`,
                }}
              >
                <path
                  d="M27.5 11.2A11.5 11.5 0 1 0 27.5 28.8"
                  stroke="#292929"
                  strokeWidth="3.4"
                  strokeLinecap="square"
                />
                <circle cx="20" cy="20" r="2.2" fill="#292929" />
              </svg>
            </div>
          )}

          {/* Bottom Stencil Seal & Handling Arrows */}
          <div className="flex items-end justify-between gap-1">
            <span
              className="font-display font-bold tracking-wider uppercase text-[#292929]/70 border border-[#292929]/25 px-1 py-0.5 leading-none bg-[#FFFBEA]/12"
              style={{ fontSize: `${Math.max(6, Math.round(size * 0.082))}px` }}
            >
              {label}
            </span>
            <svg
              viewBox="0 0 16 16"
              className="text-[#292929]/50 shrink-0"
              style={{
                width: `${Math.max(9, size * 0.135)}px`,
                height: `${Math.max(9, size * 0.135)}px`,
              }}
              fill="currentColor"
            >
              <path d="M5 3L2 7h2v5h2V7h2L5 3zm6 0L8 7h2v5h2V7h2l-3-4z" />
            </svg>
          </div>
        </div>

        {/* Right Side Face (shaded side) */}
        <div
          className="absolute inset-0 border border-[#8F6533]/40 overflow-hidden"
          style={{
            transform: `rotateY(90deg) translateZ(${half}px)`,
            backgroundImage:
              'repeating-linear-gradient(0deg, rgba(41,41,41,0.03) 0px, rgba(41,41,41,0.03) 1px, transparent 1px, transparent 3px), linear-gradient(175deg, #C79A5E 0%, #B38449 58%, #9D7139 100%)',
            boxShadow: 'inset 1px 0 0 rgba(255, 245, 224, 0.22)',
          }}
        >
          <div className="w-full h-full flex flex-col items-center justify-center gap-1.5 px-2">
            <div className="w-3/5 h-[3px] rounded-full bg-[#292929]/18" />
            {size >= 84 && (
              <span
                className="font-display font-bold tracking-widest uppercase text-[#292929]/35"
                style={{ fontSize: `${Math.max(5, Math.round(size * 0.065))}px` }}
              >
                CORELOGIX
              </span>
            )}
          </div>
        </div>

        {/* Left Side Face (studio rim lit) */}
        <div
          className="absolute inset-0 border border-[#9E733E]/35 overflow-hidden"
          style={{
            transform: `rotateY(-90deg) translateZ(${half}px)`,
            backgroundImage:
              'repeating-linear-gradient(0deg, rgba(41,41,41,0.025) 0px, rgba(41,41,41,0.025) 1px, transparent 1px, transparent 3px), linear-gradient(175deg, #DFB980 0%, #CA9D61 60%, #B5874B 100%)',
            boxShadow: 'inset -1px 0 0 rgba(255, 250, 236, 0.42)',
          }}
        >
          <div className="w-full h-full flex items-center justify-center">
            <div className="w-1/2 h-[2.5px] rounded-full bg-[#292929]/14" />
          </div>
        </div>

        {/* Back Face */}
        <div
          className="absolute inset-0"
          style={{
            transform: `rotateY(180deg) translateZ(${half}px)`,
            backgroundColor: '#AD8247',
          }}
        />

        {/* Top Face with Flap Seam & Studio Lit Golden Tape */}
        <div
          className="absolute inset-0 border border-[#C69B60]/55 flex items-center justify-center overflow-hidden"
          style={{
            transform: `rotateX(90deg) translateZ(${half}px)`,
            backgroundImage:
              'repeating-linear-gradient(90deg, rgba(41,41,41,0.02) 0px, rgba(41,41,41,0.02) 1px, transparent 1px, transparent 3px), linear-gradient(135deg, #F4DAB0 0%, #E7C48B 55%, #D7AC6D 100%)',
            boxShadow: 'inset 0 0 10px rgba(255, 250, 236, 0.4)',
          }}
        >
          {/* Flap crease shadow */}
          <div className="absolute inset-x-0 top-1/2 h-[1px] bg-[#8E6431]/40" />
          {/* Golden packing tape with subtle specular sheen */}
          <div
            className="w-full relative"
            style={{
              height: `${Math.max(10, Math.round(size * 0.2))}px`,
              background: `linear-gradient(90deg, ${tapeColor} 0%, #EAD06B 48%, ${tapeColor} 100%)`,
              boxShadow: '0 1px 2px rgba(41,41,41,0.14)',
              opacity: 0.94,
            }}
          />
        </div>

        {/* Bottom Face */}
        <div
          className="absolute inset-0"
          style={{
            transform: `rotateX(-90deg) translateZ(${half}px)`,
            backgroundColor: '#8B6230',
          }}
        />
      </div>
    </div>
  );
};
