import { ArrowUp } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function Footer() {
  const { footer, navigation } = portfolioData;

  const focusRing =
    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F2557] focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-[#60A5FA] dark:focus-visible:ring-offset-[#09090B]';

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-[#E2E8F0] bg-white py-8 dark:border-[#1E293B] dark:bg-[#09090B]">
      <div className="mx-auto flex max-w-5xl flex-col items-start justify-between gap-4 px-6 sm:flex-row sm:items-center">
        <p className="text-sm text-[#475569] dark:text-[#94A3B8]">
          {footer.copyright}
        </p>

        <div className="flex flex-wrap items-center gap-5">
          <nav aria-label="Footer navigation">
            <ul className="flex items-center gap-5">
              {navigation.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className={`rounded-sm text-sm text-[#475569] transition-colors hover:text-[#0F2557] dark:text-[#94A3B8] dark:hover:text-[#60A5FA] ${focusRing}`}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className={`inline-flex items-center gap-1.5 rounded-md border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-1.5 text-xs font-medium text-[#0A0A0A] transition-colors hover:border-[#0F2557] hover:text-[#0F2557] dark:border-[#1E293B] dark:bg-[#111318] dark:text-white dark:hover:border-[#60A5FA] dark:hover:text-[#60A5FA] ${focusRing}`}
          >
            <span>Back to top</span>
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}
