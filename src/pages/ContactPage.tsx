import React from 'react';
import { useSearchParams } from 'react-router-dom';
import { PageHeader } from '../components/PageHeader';
import { ContactSection } from '../components/ContactSection';

export const ContactPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const prefilledService = searchParams.get('service') || '';

  return (
    <>
      <PageHeader
        kicker="Contact CORELOGIX"
        title="Get in Touch With Our Team."
        description="Reach us directly via WhatsApp, email, or Instagram, visit our desk at Pizza Events, Opposite Campus Gate, or submit a service enquiry below."
      />

      <ContactSection prefilledService={prefilledService} />
    </>
  );
};
