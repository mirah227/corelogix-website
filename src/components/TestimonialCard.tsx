import React from 'react';
import { Quote, Star, Image as ImageIcon } from 'lucide-react';
import { motion } from 'motion/react';
import { CustomerReview } from '../data/testimonialsData';

interface TestimonialCardProps {
  review: CustomerReview;
  onViewScreenshot?: (review: CustomerReview) => void;
}

export const TestimonialCard: React.FC<TestimonialCardProps> = ({
  review,
  onViewScreenshot,
}) => {
  return (
    <motion.article
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
      className="group bg-white dark:bg-[#222222] rounded-3xl p-6 sm:p-7 border border-[#292929]/10 dark:border-white/10 card-elevated hover:card-elevated-hover hover:-translate-y-1 transition-all duration-200 flex flex-col justify-between gap-6"
    >
      <div className="space-y-4">
        <div className="flex items-center justify-between gap-3">
          <div className="w-10 h-10 rounded-xl bg-[#FFF2B8] dark:bg-[#2B2616] text-[#292929] flex items-center justify-center shrink-0">
            <Quote className="w-4 h-4 text-[#9E7C14] dark:text-[#D8B337]" />
          </div>

          {/* Render star rating strictly when an actual rating is provided */}
          {typeof review.rating === 'number' && review.rating > 0 && (
            <div
              className="flex items-center gap-0.5 text-[#D8B337]"
              aria-label={`${review.rating} out of 5 stars`}
            >
              {Array.from({ length: Math.min(5, Math.round(review.rating)) }).map(
                (_, idx) => (
                  <Star
                    key={idx}
                    className="w-4 h-4 fill-[#D8B337] text-[#D8B337]"
                  />
                )
              )}
            </div>
          )}
        </div>

        <blockquote className="text-base text-[#292929] dark:text-[#FFFBEA] leading-relaxed font-normal">
          &ldquo;{review.quote}&rdquo;
        </blockquote>
      </div>

      <div className="pt-4 border-t border-[#292929]/8 dark:border-white/10 flex items-center justify-between gap-3">
        <div className="text-xs text-[#292929]/70 dark:text-[#FFFBEA]/70 flex items-center gap-2 flex-wrap">
          <span className="font-display font-bold text-[#292929] dark:text-[#FFFBEA]">
            {review.customerName || 'Verified Customer'}
          </span>
          {review.source && (
            <>
              <span aria-hidden="true">·</span>
              <span>{review.source}</span>
            </>
          )}
        </div>

        {review.screenshotPath && onViewScreenshot && (
          <button
            type="button"
            onClick={() => onViewScreenshot(review)}
            className="inline-flex items-center gap-1 text-xs font-semibold text-[#9E7C14] dark:text-[#D8B337] hover:text-[#292929] dark:hover:text-[#FFFBEA] transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <ImageIcon className="w-3.5 h-3.5" />
            Screenshot
          </button>
        )}
      </div>
    </motion.article>
  );
};
