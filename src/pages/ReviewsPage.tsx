import React from 'react';
import { PageHeader } from '../components/PageHeader';
import { TestimonialsSection } from '../components/TestimonialsSection';
import { PromoBanner } from '../components/PromoBanner';

export const ReviewsPage: React.FC = () => {
  return (
    <>
      <PageHeader
        kicker="Customer Reviews"
        title="What Our Customers Say"
        description="Read real feedback from people who have trusted CORELOGIX with their storage, packages, and deliveries."
      />

      <TestimonialsSection mode="grid" showHeader={false} />

      <PromoBanner />
    </>
  );
};
