import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { motion } from 'motion/react';
import { CUSTOMER_REVIEWS, CustomerReview } from '../data/testimonialsData';
import { TestimonialCard } from './TestimonialCard';

interface TestimonialsSectionProps {
  mode?: 'carousel' | 'grid';
  showHeader?: boolean;
}

export const TestimonialsSection: React.FC<TestimonialsSectionProps> = ({
  mode = 'carousel',
  showHeader = true,
}) => {
  const [itemsPerPage, setItemsPerPage] = useState(3);
  const [pageIndex, setPageIndex] = useState(0);
  const [activeScreenshot, setActiveScreenshot] = useState<CustomerReview | null>(
    null
  );

  useEffect(() => {
    const updateItemsPerPage = () => {
      if (window.innerWidth < 768) {
        setItemsPerPage(1);
      } else if (window.innerWidth < 1024) {
        setItemsPerPage(2);
      } else {
        setItemsPerPage(3);
      }
    };
    updateItemsPerPage();
    window.addEventListener('resize', updateItemsPerPage);
    return () => window.removeEventListener('resize', updateItemsPerPage);
  }, []);

  const totalPages = Math.max(
    1,
    Math.ceil(CUSTOMER_REVIEWS.length / itemsPerPage)
  );

  useEffect(() => {
    if (pageIndex >= totalPages) {
      setPageIndex(0);
    }
  }, [pageIndex, totalPages]);

  const handlePrev = () => {
    setPageIndex((prev) => (prev - 1 + totalPages) % totalPages);
  };

  const handleNext = () => {
    setPageIndex((prev) => (prev + 1) % totalPages);
  };

  const startIdx = pageIndex * itemsPerPage;
  const visibleReviews = CUSTOMER_REVIEWS.slice(
    startIdx,
    startIdx + itemsPerPage
  );

  const displayReviews =
    mode === 'grid'
      ? CUSTOMER_REVIEWS
      : visibleReviews.length < itemsPerPage &&
        CUSTOMER_REVIEWS.length >= itemsPerPage
      ? CUSTOMER_REVIEWS.slice(CUSTOMER_REVIEWS.length - itemsPerPage)
      : visibleReviews;

  return (
    <section className="py-16 sm:py-20 bg-[#FFFBEA] dark:bg-[#141414] border-t border-[#292929]/8 dark:border-white/10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {showHeader && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12"
          >
            <div className="space-y-3 max-w-2xl">
              <p className="text-sm font-semibold tracking-wide text-[#9E7C14] dark:text-[#D8B337]">
                Customer Experiences
              </p>
              <h2
                className="font-display font-extrabold text-[#292929] dark:text-[#FFFBEA] tracking-tight leading-[1.12]"
                style={{
                  fontSize: 'clamp(1.85rem, 3.2vw, 2.75rem)',
                  textWrap: 'balance',
                }}
              >
                What Our Customers Say
              </h2>
              <p className="text-base text-[#292929]/75 dark:text-[#FFFBEA]/75 leading-relaxed">
                Don&apos;t just take our word for it. Here&apos;s what customers
                have to say about their experience with CORELOGIX.
              </p>
            </div>

            {mode === 'carousel' && totalPages > 1 && (
              <div className="flex items-center gap-3 shrink-0">
                <button
                  type="button"
                  onClick={handlePrev}
                  className="w-11 h-11 rounded-xl bg-white dark:bg-[#222222] border border-[#292929]/12 dark:border-white/15 flex items-center justify-center text-[#292929] dark:text-[#FFFBEA] hover:bg-[#FFF2B8] dark:hover:bg-[#2E2A1A] hover:border-[#D8B337] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D8B337]"
                  aria-label="Previous customer reviews"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <span className="text-xs font-semibold text-[#292929]/70 dark:text-[#FFFBEA]/70 tabular-nums px-1">
                  {pageIndex + 1} / {totalPages}
                </span>
                <button
                  type="button"
                  onClick={handleNext}
                  className="w-11 h-11 rounded-xl bg-[#292929] dark:bg-[#D8B337] text-white dark:text-[#161616] flex items-center justify-center hover:bg-[#141414] dark:hover:bg-[#e5c24a] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D8B337]"
                  aria-label="Next customer reviews"
                >
                  <ChevronRight className="w-5 h-5 text-[#D8B337] dark:text-[#161616]" />
                </button>
              </div>
            )}
          </motion.div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {displayReviews.map((review) => (
            <TestimonialCard
              key={review.id}
              review={review}
              onViewScreenshot={setActiveScreenshot}
            />
          ))}
        </div>

        {mode === 'carousel' && totalPages > 1 && (
          <div className="mt-8 flex items-center justify-center gap-2">
            {Array.from({ length: totalPages }).map((_, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setPageIndex(idx)}
                className={`h-2.5 rounded-full transition-all duration-200 cursor-pointer ${
                  pageIndex === idx
                    ? 'w-7 bg-[#292929] dark:bg-[#D8B337]'
                    : 'w-2.5 bg-[#292929]/20 dark:bg-white/25 hover:bg-[#D8B337]'
                }`}
                aria-label={`Show review page ${idx + 1}`}
                aria-current={pageIndex === idx ? 'true' : undefined}
              />
            ))}
          </div>
        )}
      </div>

      {/* Original WhatsApp Review Screenshot Modal */}
      {activeScreenshot && activeScreenshot.screenshotPath && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-[#292929]/60 dark:bg-black/75 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-label="Customer review screenshot"
          onClick={() => setActiveScreenshot(null)}
        >
          <div
            className="relative w-full max-w-lg rounded-3xl bg-[#FFFBEA] dark:bg-[#1E1E1E] border border-[#292929]/15 dark:border-white/15 p-5 sm:p-6 shadow-2xl space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-xs font-semibold text-[#9E7C14] dark:text-[#D8B337]">
                  {activeScreenshot.source || 'Customer Feedback'}
                </p>
                <h3 className="font-display font-bold text-lg text-[#292929] dark:text-[#FFFBEA]">
                  {activeScreenshot.customerName || 'Verified Customer'}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveScreenshot(null)}
                className="w-9 h-9 rounded-xl bg-white dark:bg-[#2A2A2A] border border-[#292929]/12 dark:border-white/15 flex items-center justify-center text-[#292929] dark:text-[#FFFBEA] hover:bg-[#FFF2B8] dark:hover:bg-[#333333] transition-colors cursor-pointer"
                aria-label="Close review screenshot"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="rounded-2xl overflow-hidden bg-[#181818] border border-[#292929]/15 dark:border-white/15">
              <img
                src={activeScreenshot.screenshotPath}
                alt={`Customer review message: ${activeScreenshot.quote}`}
                referrerPolicy="no-referrer"
                className="w-full h-auto max-h-[60vh] object-contain"
              />
            </div>

            <p className="text-sm text-[#292929]/80 dark:text-[#FFFBEA]/80 leading-relaxed">
              &ldquo;{activeScreenshot.quote}&rdquo;
            </p>
          </div>
        </div>
      )}
    </section>
  );
};
