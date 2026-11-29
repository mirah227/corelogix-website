import React from 'react';
import { Link } from 'react-router-dom';
import { Instagram, Mail, MapPin } from 'lucide-react';
import { CorelogixLogo } from './CorelogixLogo';
import { WhatsAppIcon } from './WhatsAppIcon';
import {
  BRAND_INFO,
  NAV_LINKS,
  SERVICES,
} from '../data/corelogixData';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#292929] dark:bg-[#101010] dark:border-t dark:border-white/10 text-white pt-16 pb-10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/12">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-4">
            <Link to="/" className="inline-block">
              <CorelogixLogo variant="light" size="md" />
            </Link>
            <p className="font-display font-bold text-base text-[#D8B337]">
              {BRAND_INFO.tagline}
            </p>
            <p className="text-sm text-white/75 leading-relaxed max-w-xs">
              {BRAND_INFO.messaging} Safe, convenient storage, package handling,
              pickup &amp; delivery, and moving assistance for students,
              individuals, and the general public.
            </p>
            <div className="pt-1 flex items-center gap-2.5">
              <a
                href={BRAND_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/8 hover:bg-[#D8B337] text-white hover:text-[#292929] text-xs font-semibold transition-colors"
                aria-label="Follow CORELOGIX on Instagram"
              >
                <Instagram className="w-4 h-4" />
                {BRAND_INFO.instagramHandle}
              </a>
              <a
                href={BRAND_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat with CORELOGIX on WhatsApp"
                title="Chat on WhatsApp"
                className="w-9 h-9 rounded-full bg-[#D8B337] hover:bg-white text-[#292929] flex items-center justify-center transition-colors"
              >
                <WhatsAppIcon className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Navigation */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="font-display font-bold text-sm text-white tracking-wide">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-sm text-white/70">
              {NAV_LINKS.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="hover:text-[#D8B337] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-display font-bold text-sm text-white tracking-wide">
              Our Services
            </h3>
            <ul className="space-y-2.5 text-sm text-white/70">
              {SERVICES.map((svc) => (
                <li key={svc.id}>
                  <Link
                    to="/services"
                    className="hover:text-[#D8B337] transition-colors"
                  >
                    {svc.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Information */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-display font-bold text-sm text-white tracking-wide">
              Contact Info
            </h3>
            <ul className="space-y-3 text-sm text-white/75">
              <li>
                <div className="text-xs font-semibold text-white/55 mb-2">
                  WhatsApp
                </div>
                <a
                  href={BRAND_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Chat with CORELOGIX on WhatsApp (0915 159 0199)"
                  className="inline-flex items-center gap-2.5 pr-4 pl-1.5 py-1.5 rounded-full bg-white/8 hover:bg-[#D8B337] text-white hover:text-[#292929] text-xs font-semibold transition-colors"
                >
                  <span className="w-7 h-7 rounded-full bg-[#D8B337] text-[#292929] flex items-center justify-center shrink-0">
                    <WhatsAppIcon className="w-3.5 h-3.5" />
                  </span>
                  <span>Chat on WhatsApp</span>
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="w-4 h-4 text-[#D8B337] shrink-0 mt-0.5" />
                <a
                  href={BRAND_INFO.emailHref}
                  className="hover:text-[#D8B337] transition-colors break-all"
                >
                  {BRAND_INFO.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#D8B337] shrink-0 mt-0.5" />
                <span>{BRAND_INFO.location}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-7 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/55">
          <p>
            &copy; {currentYear} {BRAND_INFO.name}. All rights reserved.
          </p>
          <p>{BRAND_INFO.tagline}</p>
        </div>
      </div>
    </footer>
  );
};
