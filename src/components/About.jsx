import { BookOpen, Layers, Users } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

const PILLAR_ICONS = {
  engineering: Layers,
  collaboration: Users,
  mentorship: BookOpen,
};

export default function About() {
  const { about } = portfolioData;

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="border-b border-[#E2E8F0] py-20 dark:border-[#1E293B]"
    >
      <div className="mx-auto max-w-5xl px-6">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left Column: Grounded Narrative & Compact Highlight Strip */}
          <div className="lg:col-span-5">
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#0F2557] dark:text-[#60A5FA]">
              Background
            </p>
            <h2
              id="about-heading"
              className="mt-2 text-2xl font-bold tracking-tight text-[#0A0A0A] dark:text-white sm:text-3xl"
            >
              {about.heading}
            </h2>

            <p className="mt-4 text-base leading-relaxed text-[#0A0A0A] dark:text-white">
              {about.intro}
            </p>

            <p className="mt-4 text-sm leading-relaxed text-[#475569] dark:text-[#94A3B8]">
              {about.bio}
            </p>

            {/* Compact Highlight Strip */}
            <dl className="mt-8 grid grid-cols-1 gap-3 border-t border-[#E2E8F0] pt-6 dark:border-[#1E293B] sm:grid-cols-3 lg:grid-cols-1">
              {about.quickFacts.map((fact) => (
                <div
                  key={fact.label}
                  className="flex items-center justify-between rounded-md border border-[#E2E8F0] bg-[#F8FAFC] px-4 py-2.5 dark:border-[#1E293B] dark:bg-[#111318]"
                >
                  <dt className="font-mono text-[11px] font-medium uppercase tracking-wider text-[#475569] dark:text-[#94A3B8]">
                    {fact.label}
                  </dt>
                  <dd className="text-xs font-semibold text-[#0A0A0A] dark:text-white">
                    {fact.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Right Column: Vertical Stack of Core Pillars */}
          <div className="space-y-4 lg:col-span-7">
            {about.highlights.map((item) => {
              const Icon = PILLAR_ICONS[item.id] || Layers;
              return (
                <div
                  key={item.title}
                  className="flex gap-4 rounded-lg border border-[#E2E8F0] bg-white p-6 transition-colors duration-200 hover:border-[#0F2557]/40 dark:border-[#1E293B] dark:bg-[#111318] dark:hover:border-[#60A5FA]/40"
                >
                  <div
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-[#0F2557]/15 bg-[#0F2557]/5 text-[#0F2557] dark:border-[#60A5FA]/20 dark:bg-[#60A5FA]/10 dark:text-[#60A5FA]"
                    aria-hidden="true"
                  >
                    <Icon className="h-5 w-5" />
                  </div>

                  <div>
                    <h3 className="text-base font-semibold text-[#0A0A0A] dark:text-white">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#475569] dark:text-[#94A3B8]">
                      {item.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
