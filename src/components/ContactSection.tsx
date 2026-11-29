import React, { useState, useEffect } from 'react';
import {
  Mail,
  MapPin,
  Instagram,
  CheckCircle2,
  ArrowUpRight,
  Send,
} from 'lucide-react';
import {
  BRAND_INFO,
  SERVICES,
  buildWhatsAppEnquiryUrl,
} from '../data/corelogixData';
import { WhatsAppIcon } from './WhatsAppIcon';

interface ContactSectionProps {
  prefilledService?: string;
}

export const ContactSection: React.FC<ContactSectionProps> = ({
  prefilledService = '',
}) => {
  const [name, setName] = useState('');
  const [contactInput, setContactInput] = useState('');
  const [selectedService, setSelectedService] = useState(
    prefilledService || SERVICES[0].title
  );
  const [details, setDetails] = useState('');
  const [error, setError] = useState('');
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);

  useEffect(() => {
    if (prefilledService) {
      setSelectedService(prefilledService);
    }
  }, [prefilledService]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    const trimmedName = name.trim();
    const trimmedContact = contactInput.trim();
    if (!trimmedName) {
      setError('Please enter your name so our team knows how to address you.');
      return;
    }
    if (!trimmedContact || trimmedContact.length < 6) {
      setError('Please provide a valid phone number or email address.');
      return;
    }

    const composedMessage = [
      `Hello CORELOGIX, my name is ${trimmedName}.`,
      `Service needed: ${selectedService}`,
      `Contact: ${trimmedContact}`,
      details.trim() ? `Details: ${details.trim()}` : '',
    ]
      .filter(Boolean)
      .join('\n');

    setSubmittedUrl(buildWhatsAppEnquiryUrl(composedMessage));
  };

  const handleResetForm = () => {
    setSubmittedUrl(null);
    setName('');
    setContactInput('');
    setDetails('');
    setError('');
  };

  const mailtoSubject = encodeURIComponent(`CORELOGIX Inquiry: ${selectedService}`);
  const mailtoBody = encodeURIComponent(
    `Hello CORELOGIX,\n\nName: ${name || '[Your Name]'}\nContact: ${
      contactInput || '[Your Phone / Email]'
    }\nService: ${selectedService}\nDetails: ${details || '[Items / Pickup Date]'}\n`
  );

  return (
    <section className="py-16 sm:py-20 bg-white dark:bg-[#1C1C1C] border-t border-[#292929]/8 dark:border-white/10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Direct Contact Channels */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-3">
              <p className="text-sm font-semibold tracking-wide text-[#9E7C14] dark:text-[#D8B337]">
                Contact Us
              </p>
              <h2
                className="font-display font-extrabold text-[#292929] dark:text-[#FFFBEA] tracking-tight leading-[1.12]"
                style={{
                  fontSize: 'clamp(1.85rem, 3.2vw, 2.75rem)',
                  textWrap: 'balance',
                }}
              >
                Ready to Store or Move? Let&apos;s Talk.
              </h2>
              <p className="text-base text-[#292929]/75 dark:text-[#FFFBEA]/75 leading-relaxed">
                Whether you are booking storage, sending packages, or scheduling
                a pickup or move, reach us directly on WhatsApp, send an email,
                or visit our desk.
              </p>
            </div>

            {/* Official Single WhatsApp Contact Button */}
            <div className="space-y-3">
              <div className="text-xs font-semibold text-[#292929]/65 dark:text-[#FFFBEA]/65">
                WhatsApp Direct Contact
              </div>
              <a
                href={BRAND_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat with CORELOGIX on WhatsApp (0915 159 0199)"
                className="group flex items-center justify-between gap-4 p-4 rounded-2xl bg-[#D8B337] hover:bg-[#c9a42c] dark:hover:bg-[#e5c24a] text-[#292929] border border-[#292929]/12 dark:border-[#D8B337]/30 transition-all duration-150 hover:-translate-y-0.5 shadow-xs"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <span className="w-11 h-11 rounded-full bg-[#292929] text-[#D8B337] flex items-center justify-center shrink-0 transition-transform duration-150 group-hover:scale-105">
                    <WhatsAppIcon className="w-5 h-5" />
                  </span>
                  <div className="min-w-0">
                    <div className="font-display font-extrabold text-base leading-tight">
                      Chat on WhatsApp
                    </div>
                    <div className="text-xs font-medium text-[#292929]/80 truncate mt-0.5 tabular-nums">
                      {BRAND_INFO.whatsappDisplay} · Direct message with CORELOGIX
                    </div>
                  </div>
                </div>
                <ArrowUpRight className="w-5 h-5 shrink-0 text-[#292929]/80" />
              </a>
            </div>

            {/* Structured Contact Details List */}
            <div className="divide-y divide-[#292929]/10 dark:divide-white/10 border-y border-[#292929]/10 dark:border-white/10">
              {/* Email */}
              <div className="py-4 flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-[#FFFBEA] dark:bg-[#262626] border border-[#292929]/10 dark:border-white/12 flex items-center justify-center text-[#292929] dark:text-[#FFFBEA] shrink-0">
                  <Mail className="w-4 h-4 text-[#9E7C14] dark:text-[#D8B337]" />
                </div>
                <div className="space-y-1">
                  <div className="text-xs font-semibold text-[#292929]/60 dark:text-[#FFFBEA]/60">
                    Email Address
                  </div>
                  <a
                    href={BRAND_INFO.emailHref}
                    className="font-display font-bold text-base text-[#292929] dark:text-[#FFFBEA] hover:text-[#9E7C14] dark:hover:text-[#D8B337] transition-colors break-all"
                  >
                    {BRAND_INFO.email}
                  </a>
                </div>
              </div>

              {/* Instagram */}
              <div className="py-4 flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-[#FFFBEA] dark:bg-[#262626] border border-[#292929]/10 dark:border-white/12 flex items-center justify-center text-[#292929] dark:text-[#FFFBEA] shrink-0">
                  <Instagram className="w-4 h-4 text-[#9E7C14] dark:text-[#D8B337]" />
                </div>
                <div className="space-y-1">
                  <div className="text-xs font-semibold text-[#292929]/60 dark:text-[#FFFBEA]/60">
                    Instagram
                  </div>
                  <a
                    href={BRAND_INFO.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-display font-bold text-base text-[#292929] dark:text-[#FFFBEA] hover:text-[#9E7C14] dark:hover:text-[#D8B337] transition-colors"
                  >
                    {BRAND_INFO.instagramHandle}
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                </div>
              </div>

              {/* Location */}
              <div className="py-4 flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-[#FFFBEA] dark:bg-[#262626] border border-[#292929]/10 dark:border-white/12 flex items-center justify-center text-[#292929] dark:text-[#FFFBEA] shrink-0">
                  <MapPin className="w-4 h-4 text-[#9E7C14] dark:text-[#D8B337]" />
                </div>
                <div className="space-y-1">
                  <div className="text-xs font-semibold text-[#292929]/60 dark:text-[#FFFBEA]/60">
                    Business Location
                  </div>
                  <p className="font-display font-bold text-base text-[#292929] dark:text-[#FFFBEA]">
                    {BRAND_INFO.location}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Validated Service Enquiry Form */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl bg-[#FFFBEA] dark:bg-[#1E1E1E] border border-[#292929]/12 dark:border-white/12 p-6 sm:p-8 card-elevated">
              {!submittedUrl ? (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="space-y-1">
                    <h3 className="font-display font-extrabold text-xl sm:text-2xl text-[#292929] dark:text-[#FFFBEA] tracking-tight">
                      Service Enquiry Form
                    </h3>
                    <p className="text-sm text-[#292929]/70 dark:text-[#FFFBEA]/70">
                      Fill in your storage, handling, or delivery request below and
                      submit it directly to our WhatsApp desk or email.
                    </p>
                  </div>

                  {error && (
                    <div
                      role="alert"
                      className="rounded-xl bg-[#FFF2B8] dark:bg-[#2B2616] border border-[#292929]/20 dark:border-[#D8B337]/40 px-4 py-3 text-sm font-medium text-[#292929] dark:text-[#FFFBEA]"
                    >
                      {error}
                    </div>
                  )}

                  <div className="space-y-1.5">
                    <span className="block text-sm font-semibold text-[#292929] dark:text-[#FFFBEA]">
                      Service Needed
                    </span>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {SERVICES.map((svc) => {
                        const active = selectedService === svc.title;
                        return (
                          <button
                            key={svc.id}
                            type="button"
                            onClick={() => setSelectedService(svc.title)}
                            className={`px-4 py-2.5 rounded-xl text-left text-sm font-semibold border transition-colors cursor-pointer ${
                              active
                                ? 'bg-[#292929] dark:bg-[#D8B337] text-white dark:text-[#161616] border-[#292929] dark:border-[#D8B337]'
                                : 'bg-white dark:bg-[#262626] text-[#292929] dark:text-[#FFFBEA] border-[#292929]/12 dark:border-white/15 hover:bg-[#FFF2B8]/50 dark:hover:bg-[#302B1C]'
                            }`}
                          >
                            {svc.title}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label
                        htmlFor="contact-name"
                        className="block text-sm font-semibold text-[#292929] dark:text-[#FFFBEA]"
                      >
                        Your Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="e.g. Tunde Adeyemi"
                        className="w-full px-4 py-3 rounded-xl bg-white dark:bg-[#262626] border border-[#292929]/15 dark:border-white/15 text-sm text-[#292929] dark:text-[#FFFBEA] placeholder:text-[#292929]/40 dark:placeholder:text-[#FFFBEA]/40 focus:outline-none focus:ring-2 focus:ring-[#D8B337] focus:border-[#D8B337]"
                        required
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label
                        htmlFor="contact-phone-email"
                        className="block text-sm font-semibold text-[#292929] dark:text-[#FFFBEA]"
                      >
                        Phone or Email
                      </label>
                      <input
                        id="contact-phone-email"
                        type="text"
                        value={contactInput}
                        onChange={(e) => setContactInput(e.target.value)}
                        placeholder="e.g. 0803 123 4567"
                        className="w-full px-4 py-3 rounded-xl bg-white dark:bg-[#262626] border border-[#292929]/15 dark:border-white/15 text-sm text-[#292929] dark:text-[#FFFBEA] placeholder:text-[#292929]/40 dark:placeholder:text-[#FFFBEA]/40 focus:outline-none focus:ring-2 focus:ring-[#D8B337] focus:border-[#D8B337]"
                        required
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-details"
                      className="block text-sm font-semibold text-[#292929] dark:text-[#FFFBEA]"
                    >
                      What do you need stored, delivered, or moved?
                    </label>
                    <textarea
                      id="contact-details"
                      rows={4}
                      value={details}
                      onChange={(e) => setDetails(e.target.value)}
                      placeholder="Tell us your pickup or delivery address, approximate number of boxes or items, and preferred date..."
                      className="w-full px-4 py-3 rounded-xl bg-white dark:bg-[#262626] border border-[#292929]/15 dark:border-white/15 text-sm text-[#292929] dark:text-[#FFFBEA] placeholder:text-[#292929]/40 dark:placeholder:text-[#FFFBEA]/40 focus:outline-none focus:ring-2 focus:ring-[#D8B337] focus:border-[#D8B337] resize-y"
                    />
                  </div>

                  <div className="pt-1 flex flex-wrap items-center gap-3">
                    <button
                      type="submit"
                      className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#292929] hover:bg-[#141414] dark:bg-[#D8B337] dark:hover:bg-[#e5c24a] text-white dark:text-[#161616] font-display font-semibold text-sm sm:text-base transition-colors cursor-pointer whitespace-nowrap shrink-0"
                    >
                      <Send className="w-4 h-4 text-[#D8B337] dark:text-[#161616]" />
                      Submit Enquiry to WhatsApp
                    </button>

                    <a
                      href={`mailto:${BRAND_INFO.email}?subject=${mailtoSubject}&body=${mailtoBody}`}
                      className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-white dark:bg-[#262626] hover:bg-[#FFF2B8] dark:hover:bg-[#302B1C] text-[#292929] dark:text-[#FFFBEA] border border-[#292929]/15 dark:border-white/15 font-display font-semibold text-sm transition-colors whitespace-nowrap shrink-0"
                    >
                      <Mail className="w-4 h-4" />
                      Send via Email
                    </a>
                  </div>
                </form>
              ) : (
                <div className="py-6 space-y-5">
                  <div className="w-12 h-12 rounded-2xl bg-[#D8B337] text-[#292929] flex items-center justify-center">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <div className="space-y-2">
                    <h3 className="font-display font-extrabold text-2xl text-[#292929] dark:text-[#FFFBEA]">
                      Your Enquiry Is Ready to Send
                    </h3>
                    <p className="text-sm sm:text-base text-[#292929]/80 dark:text-[#FFFBEA]/80 leading-relaxed">
                      Thank you, <strong className="text-[#292929] dark:text-[#FFFBEA]">{name}</strong>.
                      Your request for{' '}
                      <strong className="text-[#292929] dark:text-[#FFFBEA]">{selectedService}</strong>{' '}
                      is formatted and ready. Tap below to send it straight to
                      CORELOGIX on WhatsApp.
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    <a
                      href={submittedUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2.5 px-5 py-3 rounded-xl bg-[#D8B337] hover:bg-[#c9a42c] dark:hover:bg-[#e5c24a] text-[#292929] font-display font-bold text-sm sm:text-base transition-colors whitespace-nowrap shrink-0"
                    >
                      <span className="w-6 h-6 rounded-full bg-[#292929] text-[#D8B337] flex items-center justify-center shrink-0">
                        <WhatsAppIcon className="w-3.5 h-3.5" />
                      </span>
                      Send on WhatsApp Now
                      <ArrowUpRight className="w-4 h-4" />
                    </a>

                    <a
                      href={`mailto:${BRAND_INFO.email}?subject=${mailtoSubject}&body=${mailtoBody}`}
                      className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-white dark:bg-[#262626] hover:bg-[#FFF2B8] dark:hover:bg-[#302B1C] text-[#292929] dark:text-[#FFFBEA] border border-[#292929]/15 dark:border-white/15 font-display font-semibold text-sm transition-colors whitespace-nowrap shrink-0"
                    >
                      <Mail className="w-4 h-4" />
                      Open Email App
                    </a>

                    <button
                      type="button"
                      onClick={handleResetForm}
                      className="text-sm font-semibold text-[#292929]/70 dark:text-[#FFFBEA]/70 hover:text-[#292929] dark:hover:text-[#FFFBEA] underline underline-offset-4 px-2 py-2 cursor-pointer"
                    >
                      Edit Enquiry
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
