import React, { useState, useEffect } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { Menu, X, Sun, Moon } from 'lucide-react';
import { CorelogixLogo } from './CorelogixLogo';
import { NAV_LINKS } from '../data/corelogixData';
import { useTheme } from '../context/ThemeContext';

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 16);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu whenever the active route changes
  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  const isDark = theme === 'dark';

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-[80] w-full bg-[#FFFBEA] dark:bg-[#161616] transition-colors duration-200 ${
          scrolled
            ? 'border-b border-[#292929]/12 dark:border-white/12 shadow-[0_8px_24px_-8px_rgba(41,41,41,0.14)] dark:shadow-[0_8px_24px_-8px_rgba(0,0,0,0.65)]'
            : 'border-b border-[#292929]/8 dark:border-white/10'
        }`}
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 md:h-[72px] flex items-center justify-between gap-4 sm:gap-6">
          {/* Zone 1: Brand wordmark */}
          <Link
            to="/"
            className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D8B337] rounded-md whitespace-nowrap shrink-0"
            aria-label="CORELOGIX Home"
          >
            <CorelogixLogo variant="auto" size="md" />
          </Link>

          {/* Zone 2: Multi-page single-line navigation links with active route indicator */}
          <nav
            className="hidden md:flex items-center gap-5 lg:gap-7"
            aria-label="Primary Navigation"
          >
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                className={({ isActive }) =>
                  `relative py-1.5 text-sm transition-colors duration-150 whitespace-nowrap shrink-0 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D8B337] rounded ${
                    isActive
                      ? 'font-bold text-[#292929] dark:text-[#FFFBEA]'
                      : 'font-medium text-[#292929]/75 dark:text-[#FFFBEA]/75 hover:text-[#292929] dark:hover:text-[#FFFBEA]'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <span>{link.label}</span>
                    <span
                      className={`absolute inset-x-0 -bottom-0.5 h-[2.5px] rounded-full bg-[#D8B337] transition-transform duration-200 origin-left ${
                        isActive
                          ? 'scale-x-100'
                          : 'scale-x-0 group-hover:scale-x-100'
                      }`}
                      aria-hidden="true"
                    />
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          {/* Zone 3: Theme Toggle + Primary Action + Mobile Hamburger Toggle */}
          <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
              aria-pressed={isDark}
              title={isDark ? 'Light mode' : 'Dark mode'}
              className="inline-flex items-center justify-center w-10 h-10 rounded-xl border border-[#292929]/15 dark:border-white/15 bg-white dark:bg-[#242424] text-[#292929] dark:text-[#D8B337] hover:bg-[#FFF2B8]/70 dark:hover:bg-[#2E2E2E] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D8B337]"
            >
              {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            <Link
              to="/contact"
              className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold text-white dark:text-[#161616] bg-[#292929] dark:bg-[#D8B337] hover:bg-[#141414] dark:hover:bg-[#e4c043] rounded-xl transition-all duration-150 active:scale-[0.98] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D8B337] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FFFBEA] dark:focus-visible:ring-offset-[#161616]"
            >
              Get in Touch
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-xl border border-[#292929]/15 dark:border-white/15 bg-white dark:bg-[#242424] text-[#292929] dark:text-[#FFFBEA] hover:bg-[#FFF2B8]/50 dark:hover:bg-[#2E2E2E] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D8B337]"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileOpen && (
          <div className="md:hidden border-t border-[#292929]/10 dark:border-white/10 bg-[#FFFBEA] dark:bg-[#161616] px-4 py-4 space-y-1 shadow-lg max-h-[calc(100vh-4rem)] overflow-y-auto">
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                className={({ isActive }) =>
                  `flex items-center justify-between px-3.5 py-3 rounded-xl text-base transition-colors ${
                    isActive
                      ? 'bg-[#FFF2B8] dark:bg-[#2B2616] font-bold text-[#292929] dark:text-[#D8B337]'
                      : 'font-medium text-[#292929]/85 dark:text-[#FFFBEA]/85 hover:bg-[#FFF2B8]/60 dark:hover:bg-white/8'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <span>{link.label}</span>
                    {isActive && (
                      <span
                        className="w-2 h-2 rounded-full bg-[#D8B337]"
                        aria-hidden="true"
                      />
                    )}
                  </>
                )}
              </NavLink>
            ))}
            <div className="pt-2">
              <Link
                to="/contact"
                className="w-full py-3 px-5 rounded-xl bg-[#292929] dark:bg-[#D8B337] text-white dark:text-[#161616] font-semibold text-sm hover:bg-[#141414] dark:hover:bg-[#e4c043] transition-colors flex items-center justify-center"
              >
                Get in Touch
              </Link>
            </div>
          </div>
        )}
      </header>

      {/* Fixed Header Spacer to prevent page content jumping or hiding underneath */}
      <div className="h-16 md:h-[72px] w-full shrink-0" aria-hidden="true" />
    </>
  );
};
