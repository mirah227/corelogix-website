import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { PhoneCall, CalendarCheck2, Smile, ArrowRight } from 'lucide-react';
import { HOW_IT_WORKS_STEPS } from '../data/corelogixData';

interface HowItWorksSectionProps {
  onGetStarted?: () => void;
  showHeader?: boolean;
}

const stepIcons = [PhoneCall, CalendarCheck2, Smile];

export const HowItWorksSection: React.FC<HowItWorksSectionProps> = ({
  onGetStarted,
  showHeader = true,
}) => {
  const [activeStep, setActiveStep] = useState(0);

  return (
    <section className="py-16 sm:py-20 bg-[#FFFBEA] dark:bg-[#141414] transition-colors duration-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {showHeader && (
          <div className="max-w-2xl space-y-3 mb-14">
            <p className="text-sm font-semibold tracking-wide text-[#9E7C14] dark:text-[#D8B337]">
              How It Works
            </p>
            <h2
              className="font-display font-extrabold text-[#292929] dark:text-[#FFFBEA] tracking-tight leading-[1.12]"
              style={{
                fontSize: 'clamp(1.85rem, 3.2vw, 2.75rem)',
                textWrap: 'balance',
              }}
            >
              Three Simple Steps From Packed Items to Peace of Mind.
            </h2>
          </div>
        )}

        <div className="relative">
          <div
            className="hidden lg:block absolute top-11 left-[14%] right-[14%] h-[2px] bg-[#292929]/12 dark:bg-white/15"
            aria-hidden="true"
          >
            <div
              className="h-full bg-[#D8B337] transition-all duration-300 ease-out"
              style={{
                width: activeStep === 0 ? '0%' : activeStep === 1 ? '50%' : '100%',
              }}
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
            {HOW_IT_WORKS_STEPS.map((step, idx) => {
              const Icon = stepIcons[idx];
              const isActive = activeStep === idx;

              return (
                <div
                  key={step.number}
                  onClick={() => setActiveStep(idx)}
                  onMouseEnter={() => setActiveStep(idx)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setActiveStep(idx);
                    }
                  }}
                  className={`text-left relative rounded-3xl p-6 sm:p-7 border transition-all duration-200 cursor-pointer flex flex-col justify-between gap-5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D8B337] ${
                    isActive
                      ? 'bg-white dark:bg-[#242424] border-[#D8B337] card-elevated-hover -translate-y-1'
                      : 'bg-white/75 dark:bg-[#1E1E1E] border-[#292929]/10 dark:border-white/10 hover:bg-white dark:hover:bg-[#242424] card-elevated'
                  }`}
                >
                  <div className="space-y-5">
                    <div className="flex items-center justify-between gap-4">
                      <div
                        className={`w-12 h-12 rounded-2xl flex items-center justify-center font-display font-extrabold text-base tabular-nums transition-colors duration-200 ${
                          isActive
                            ? 'bg-[#D8B337] text-[#292929]'
                            : 'bg-[#FFF2B8] dark:bg-[#2B2616] text-[#292929] dark:text-[#D8B337]'
                        }`}
                      >
                        {step.number}
                      </div>

                      <div
                        className={`w-10 h-10 rounded-xl flex items-center justify-center transition-colors duration-200 ${
                          isActive
                            ? 'bg-[#292929] dark:bg-[#D8B337] text-[#D8B337] dark:text-[#161616]'
                            : 'bg-[#FFFBEA] dark:bg-[#292929] text-[#292929]/70 dark:text-[#FFFBEA]/75'
                        }`}
                      >
                        <Icon className="w-5 h-5" />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <h3 className="font-display font-extrabold text-xl text-[#292929] dark:text-[#FFFBEA] tracking-tight">
                        {step.number}. {step.title}
                      </h3>
                      <p className="text-sm sm:text-base font-medium text-[#292929]/90 dark:text-[#FFFBEA]/90">
                        {step.description}
                      </p>
                      <p className="text-sm text-[#292929]/70 dark:text-[#FFFBEA]/70 leading-relaxed">
                        {step.detail}
                      </p>
                    </div>
                  </div>

                  <div className="pt-2 border-t border-[#292929]/8 dark:border-white/10 flex items-center justify-between text-xs font-semibold text-[#9E7C14] dark:text-[#D8B337]">
                    <span>Step {idx + 1} of 3</span>
                    {idx === 2 &&
                      (onGetStarted ? (
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            onGetStarted();
                          }}
                          className="inline-flex items-center gap-1 text-[#292929] dark:text-[#FFFBEA] hover:underline cursor-pointer"
                        >
                          Start Now <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      ) : (
                        <Link
                          to="/contact"
                          onClick={(e) => e.stopPropagation()}
                          className="inline-flex items-center gap-1 text-[#292929] dark:text-[#FFFBEA] hover:underline"
                        >
                          Start Now <ArrowRight className="w-3.5 h-3.5" />
                        </Link>
                      ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
