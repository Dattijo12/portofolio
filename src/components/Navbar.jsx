import { useEffect, useState } from 'react';
import { Download, Menu, Moon, Sun, X } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function Navbar({ isDark, onToggleTheme }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { profile, navigation } = portfolioData;

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape' && mobileMenuOpen) {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen]);

  const focusRing =
    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F2557] focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-[#60A5FA] dark:focus-visible:ring-offset-[#09090B]';

  return (
    <header className="sticky top-0 z-50 border-b border-[#E2E8F0] bg-white/80 backdrop-blur-md dark:border-[#1E293B] dark:bg-[#09090B]/80">
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex h-16 max-w-5xl items-center justify-between gap-4 px-6"
      >
        {/* Brand */}
        <a
          href="#top"
          className={`flex shrink-0 items-center gap-2.5 rounded-sm py-1 text-[#0A0A0A] transition-colors hover:text-[#0F2557] dark:text-white dark:hover:text-[#60A5FA] ${focusRing}`}
        >
          <span className="whitespace-nowrap text-base font-semibold tracking-tight">
            {profile.name}
          </span>
          <span className="rounded border border-[#E2E8F0] bg-[#F8FAFC] px-1.5 py-0.5 font-mono text-xs font-medium text-[#475569] dark:border-[#1E293B] dark:bg-[#111318] dark:text-[#94A3B8]">
            {profile.moniker}
          </span>
        </a>

        {/* Desktop Navigation */}
        <div className="hidden shrink-0 items-center gap-4 md:flex lg:gap-6">
          <ul className="flex items-center gap-4 lg:gap-6">
            {navigation.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className={`relative rounded-sm py-1 text-sm font-medium text-[#475569] transition-colors after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-left after:scale-x-0 after:bg-[#0F2557] after:transition-transform after:duration-200 hover:text-[#0F2557] hover:after:scale-x-100 dark:text-[#94A3B8] dark:after:bg-[#60A5FA] dark:hover:text-[#60A5FA] ${focusRing}`}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="h-4 w-px shrink-0 bg-[#E2E8F0] dark:bg-[#1E293B]" aria-hidden="true" />

          <div className="flex shrink-0 items-center gap-2.5">
            <a
              href={profile.cvPath}
              download={profile.cvFilename}
              className={`inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-md border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-1.5 text-xs font-medium text-[#0A0A0A] transition-colors hover:border-[#0F2557]/60 hover:text-[#0F2557] dark:border-[#1E293B] dark:bg-[#111318] dark:text-white dark:hover:border-[#60A5FA]/60 dark:hover:text-[#60A5FA] ${focusRing}`}
            >
              <Download className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>Download CV</span>
            </a>

            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
              aria-pressed={isDark}
              className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-[#E2E8F0] bg-white text-[#475569] transition-colors hover:border-[#0F2557]/60 hover:text-[#0F2557] dark:border-[#1E293B] dark:bg-[#111318] dark:text-[#94A3B8] dark:hover:border-[#60A5FA]/60 dark:hover:text-[#60A5FA] ${focusRing}`}
            >
              {isDark ? (
                <Sun className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Moon className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Controls */}
        <div className="flex shrink-0 items-center gap-2 md:hidden">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            aria-pressed={isDark}
            className={`inline-flex h-9 w-9 items-center justify-center rounded-md border border-[#E2E8F0] bg-white text-[#475569] transition-colors hover:border-[#0F2557]/60 hover:text-[#0F2557] dark:border-[#1E293B] dark:bg-[#111318] dark:text-[#94A3B8] dark:hover:border-[#60A5FA]/60 dark:hover:text-[#60A5FA] ${focusRing}`}
          >
            {isDark ? (
              <Sun className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Moon className="h-4 w-4" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-menu"
            className={`inline-flex h-9 w-9 items-center justify-center rounded-md border border-[#E2E8F0] bg-white text-[#0A0A0A] transition-colors hover:border-[#0F2557]/60 hover:text-[#0F2557] dark:border-[#1E293B] dark:bg-[#111318] dark:text-white dark:hover:border-[#60A5FA]/60 dark:hover:text-[#60A5FA] ${focusRing}`}
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Panel */}
      {mobileMenuOpen && (
        <div
          id="mobile-menu"
          className="border-t border-[#E2E8F0] bg-white/95 px-6 py-4 backdrop-blur-md dark:border-[#1E293B] dark:bg-[#09090B]/95 md:hidden"
        >
          <ul className="flex flex-col gap-3">
            {navigation.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`block rounded-sm py-1.5 text-sm font-medium text-[#475569] transition-colors hover:text-[#0F2557] dark:text-[#94A3B8] dark:hover:text-[#60A5FA] ${focusRing}`}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-4 border-t border-[#E2E8F0] pt-4 dark:border-[#1E293B]">
            <a
              href={profile.cvPath}
              download={profile.cvFilename}
              onClick={() => setMobileMenuOpen(false)}
              className={`inline-flex w-full items-center justify-center gap-2 rounded-md border border-[#E2E8F0] bg-[#F8FAFC] px-4 py-2 text-sm font-medium text-[#0A0A0A] transition-colors hover:border-[#0F2557]/60 hover:text-[#0F2557] dark:border-[#1E293B] dark:bg-[#111318] dark:text-white dark:hover:border-[#60A5FA]/60 dark:hover:text-[#60A5FA] ${focusRing}`}
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>Download CV</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
