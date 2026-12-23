import { ArrowRight, Download, Terminal } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function Hero() {
  const { profile } = portfolioData;

  const focusRing =
    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F2557] focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-[#60A5FA] dark:focus-visible:ring-offset-[#09090B]';

  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="relative overflow-hidden border-b border-[#E2E8F0] py-20 dark:border-[#1E293B] sm:py-28"
    >
      {/* Subtle architectural grid & soft Navy radial glow */}
      <div
        className="bg-arch-grid pointer-events-none absolute inset-0"
        aria-hidden="true"
      />
      <div
        className="bg-hero-glow pointer-events-none absolute inset-0"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-5xl px-6">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-10">
          {/* Left Column: Primary Identity & CTAs */}
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#E2E8F0] bg-white/90 px-3 py-1 text-xs font-medium text-[#475569] dark:border-[#1E293B] dark:bg-[#111318]/90 dark:text-[#94A3B8]">
              <span
                className="h-2 w-2 rounded-full bg-emerald-500 ring-2 ring-emerald-500/20"
                aria-hidden="true"
              />
              <span>{profile.availability}</span>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-2.5">
              <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#0F2557] dark:text-[#60A5FA]">
                {profile.eyebrow}
              </p>
              <span className="text-[#CBD5E1] dark:text-[#334155]" aria-hidden="true">
                /
              </span>
              <span className="font-mono text-xs font-medium text-[#475569] dark:text-[#94A3B8]">
                @{profile.moniker}
              </span>
            </div>

            <h1
              id="hero-heading"
              className="mt-3 text-4xl font-bold tracking-tight text-[#0A0A0A] dark:text-white sm:text-5xl"
            >
              {profile.name}
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#475569] dark:text-[#94A3B8] sm:text-lg">
              {profile.valueProposition}
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-3.5">
              <a
                href="#projects"
                className={`inline-flex items-center gap-2 rounded-md bg-[#0F2557] px-5 py-2.5 text-sm font-medium text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#1E3A8A] dark:bg-[#1E3A8A] dark:hover:bg-[#1D4ED8] ${focusRing}`}
              >
                <span>View Projects</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href={profile.cvPath}
                download={profile.cvFilename}
                className={`inline-flex items-center gap-2 rounded-md border border-[#E2E8F0] bg-white px-5 py-2.5 text-sm font-medium text-[#0A0A0A] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0F2557]/60 hover:text-[#0F2557] dark:border-[#1E293B] dark:bg-[#111318] dark:text-white dark:hover:border-[#60A5FA]/60 dark:hover:text-[#60A5FA] ${focusRing}`}
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>Download CV</span>
              </a>

              <a
                href="#contact"
                className={`rounded-sm px-2 py-1.5 text-sm font-medium text-[#0F2557] underline-offset-4 transition-colors hover:underline dark:text-[#60A5FA] ${focusRing}`}
              >
                Get in Touch
              </a>
            </div>
          </div>

          {/* Right Column: Developer Snapshot Card */}
          <div className="lg:col-span-5">
            <aside
              aria-label="Developer technical snapshot"
              className="overflow-hidden rounded-lg border border-[#E2E8F0] border-t-2 border-t-[#0F2557] bg-white/95 transition-colors hover:border-[#0F2557]/40 dark:border-[#1E293B] dark:border-t-[#60A5FA] dark:bg-[#111318]/95 dark:hover:border-[#60A5FA]/40"
            >
              {/* Terminal / Config Header Bar */}
              <div className="flex items-center justify-between border-b border-[#E2E8F0] bg-[#F8FAFC] px-4 py-2.5 dark:border-[#1E293B] dark:bg-[#09090B]">
                <div className="flex items-center gap-2">
                  <Terminal
                    className="h-3.5 w-3.5 text-[#0F2557] dark:text-[#60A5FA]"
                    aria-hidden="true"
                  />
                  <span className="font-mono text-xs font-medium text-[#475569] dark:text-[#94A3B8]">
                    {profile.snapshot.filename}
                  </span>
                </div>
                <div className="flex items-center gap-1.5" aria-hidden="true">
                  <span className="h-2 w-2 rounded-full bg-[#CBD5E1] dark:bg-[#334155]" />
                  <span className="h-2 w-2 rounded-full bg-[#CBD5E1] dark:bg-[#334155]" />
                  <span className="h-2 w-2 rounded-full bg-[#CBD5E1] dark:bg-[#334155]" />
                </div>
              </div>

              {/* Structured Specs */}
              <dl className="divide-y divide-[#E2E8F0] px-5 py-2 dark:divide-[#1E293B]">
                {profile.snapshot.specs.map((spec) => (
                  <div key={spec.label} className="py-3.5">
                    <dt className="font-mono text-[11px] font-medium uppercase tracking-wider text-[#475569] dark:text-[#94A3B8]">
                      {spec.label}
                    </dt>
                    <dd className="mt-1 text-sm font-medium text-[#0A0A0A] dark:text-white">
                      {spec.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </aside>
          </div>
        </div>
      </div>
    </section>
  );
}
