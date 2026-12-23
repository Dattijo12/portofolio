import { portfolioData } from '../data/portfolioData';

export default function TechStack() {
  const { techStack } = portfolioData;

  return (
    <section
      id="stack"
      aria-labelledby="stack-heading"
      className="border-b border-[#E2E8F0] bg-[#F8FAFC] py-20 dark:border-[#1E293B] dark:bg-[#09090B]"
    >
      <div className="mx-auto max-w-5xl px-6">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#0F2557] dark:text-[#60A5FA]">
            Capabilities
          </p>
          <h2
            id="stack-heading"
            className="mt-2 text-2xl font-bold tracking-tight text-[#0A0A0A] dark:text-white sm:text-3xl"
          >
            Technical Stack
          </h2>
          <p className="mt-3 text-base text-[#475569] dark:text-[#94A3B8]">
            Core technologies and tools I use to design, build, and deploy full-stack web
            applications.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {techStack.map((group) => (
            <div
              key={group.category}
              className="rounded-lg border border-[#E2E8F0] bg-white p-6 transition-colors duration-200 hover:border-[#0F2557]/40 dark:border-[#1E293B] dark:bg-[#111318] dark:hover:border-[#60A5FA]/40"
            >
              <h3 className="font-mono text-xs font-semibold uppercase tracking-widest text-[#0F2557] dark:text-[#60A5FA]">
                {group.category}
              </h3>

              <ul className="mt-4 space-y-2.5">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2.5 text-sm font-medium text-[#0A0A0A] dark:text-white"
                  >
                    <span
                      className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#0F2557] dark:bg-[#60A5FA]"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
