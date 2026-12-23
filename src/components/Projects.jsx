import { useState } from 'react';
import { Check, ExternalLink, FolderGit2 } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

function EduTrackerWireframe({ imageAlt }) {
  return (
    <div
      className="flex aspect-video w-full flex-col justify-between bg-[#F8FAFC] p-3.5 dark:bg-[#09090B]"
      role="img"
      aria-label={imageAlt}
    >
      <div className="grid h-full grid-cols-12 gap-2.5">
        {/* School Sidebar */}
        <div className="col-span-3 flex flex-col justify-between rounded border border-[#E2E8F0] bg-white p-2.5 dark:border-[#1E293B] dark:bg-[#111318]">
          <div className="space-y-2">
            <div className="font-mono text-[9px] font-semibold uppercase tracking-wider text-[#0F2557] dark:text-[#60A5FA]">
              EduTracker
            </div>
            <div className="space-y-1.5 pt-1 font-mono text-[8px] text-[#475569] dark:text-[#94A3B8]">
              <div className="rounded bg-[#0F2557]/10 px-1.5 py-0.5 font-medium text-[#0F2557] dark:bg-[#60A5FA]/15 dark:text-[#60A5FA]">
                Dashboard
              </div>
              <div className="px-1.5 py-0.5">Students</div>
              <div className="px-1.5 py-0.5">Broadsheets</div>
              <div className="px-1.5 py-0.5">Promotions</div>
            </div>
          </div>
          <div className="font-mono text-[8px] text-[#94A3B8] dark:text-[#64748B]">
            Role: Admin
          </div>
        </div>

        {/* School Dashboard Content */}
        <div className="col-span-9 flex flex-col gap-2">
          <div className="grid grid-cols-3 gap-2">
            {[
              { label: 'Students', val: '1,240' },
              { label: 'Classes', val: '18' },
              { label: 'Broadsheets', val: 'Verified' },
            ].map((stat) => (
              <div
                key={stat.label}
                className="rounded border border-[#E2E8F0] bg-white p-2 dark:border-[#1E293B] dark:bg-[#111318]"
              >
                <div className="font-mono text-[8px] uppercase text-[#475569] dark:text-[#94A3B8]">
                  {stat.label}
                </div>
                <div className="mt-1 text-xs font-semibold text-[#0A0A0A] dark:text-white">
                  {stat.val}
                </div>
              </div>
            ))}
          </div>

          <div className="flex-1 rounded border border-[#E2E8F0] bg-white p-2.5 dark:border-[#1E293B] dark:bg-[#111318]">
            <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-1.5 dark:border-[#1E293B]">
              <span className="font-mono text-[9px] font-semibold uppercase tracking-wider text-[#0A0A0A] dark:text-white">
                Result Broadsheet & Verification
              </span>
              <span className="rounded bg-[#0F2557]/10 px-1.5 py-0.5 font-mono text-[8px] text-[#0F2557] dark:bg-[#60A5FA]/15 dark:text-[#60A5FA]">
                PDF / Hash
              </span>
            </div>
            <div className="mt-2 space-y-2">
              {['SS3 Science — Term 2', 'SS2 Arts — Term 2', 'JSS3 Gold — Term 2'].map((row) => (
                <div key={row} className="flex items-center justify-between text-[9px]">
                  <span className="font-medium text-[#475569] dark:text-[#94A3B8]">{row}</span>
                  <span className="font-mono text-[8px] text-[#0F2557] dark:text-[#60A5FA]">
                    Published
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function PosInventoryWireframe({ imageAlt }) {
  return (
    <div
      className="flex aspect-video w-full flex-col justify-between bg-[#F8FAFC] p-3.5 dark:bg-[#09090B]"
      role="img"
      aria-label={imageAlt}
    >
      {/* Top Status Bar */}
      <div className="flex items-center justify-between rounded border border-[#E2E8F0] bg-white px-2.5 py-1.5 dark:border-[#1E293B] dark:bg-[#111318]">
        <span className="font-mono text-[9px] font-semibold uppercase tracking-wider text-[#0F2557] dark:text-[#60A5FA]">
          POS Terminal
        </span>
        <div className="flex items-center gap-2 font-mono text-[8px]">
          <span className="inline-flex items-center gap-1 text-emerald-700 dark:text-emerald-400">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            Offline Sync Ready
          </span>
        </div>
      </div>

      {/* Split POS Terminal + Cart */}
      <div className="mt-2 grid flex-1 grid-cols-12 gap-2.5">
        {/* Product Grid */}
        <div className="col-span-7 grid grid-cols-2 gap-2">
          {[
            { name: 'Rice (50kg)', meta: 'Batch #14 · In Stock' },
            { name: 'Cooking Oil 5L', meta: 'Low Stock · 4 left' },
            { name: 'Sugar Pack', meta: 'Batch #09 · In Stock' },
            { name: 'Milk Tin (x12)', meta: 'Exp: 30d Alert' },
          ].map((item) => (
            <div
              key={item.name}
              className="flex flex-col justify-between rounded border border-[#E2E8F0] bg-white p-2 dark:border-[#1E293B] dark:bg-[#111318]"
            >
              <span className="text-[10px] font-semibold text-[#0A0A0A] dark:text-white">
                {item.name}
              </span>
              <span className="mt-1 font-mono text-[8px] text-[#475569] dark:text-[#94A3B8]">
                {item.meta}
              </span>
            </div>
          ))}
        </div>

        {/* Active Cart & Bashi Credit */}
        <div className="col-span-5 flex flex-col justify-between rounded border border-[#E2E8F0] bg-white p-2.5 dark:border-[#1E293B] dark:bg-[#111318]">
          <div>
            <div className="border-b border-[#E2E8F0] pb-1 font-mono text-[9px] font-semibold uppercase tracking-wider text-[#0A0A0A] dark:border-[#1E293B] dark:text-white">
              Checkout Cart
            </div>
            <div className="mt-2 space-y-1.5 font-mono text-[8px] text-[#475569] dark:text-[#94A3B8]">
              <div className="flex justify-between">
                <span>2x Cooking Oil</span>
                <span>₦18,400</span>
              </div>
              <div className="flex justify-between">
                <span>1x Sugar Pack</span>
                <span>₦4,200</span>
              </div>
            </div>
          </div>

          <div className="space-y-1.5 border-t border-[#E2E8F0] pt-2 dark:border-[#1E293B]">
            <div className="flex justify-between font-mono text-[9px] font-semibold text-[#0A0A0A] dark:text-white">
              <span>Total</span>
              <span>₦22,600</span>
            </div>
            <div className="grid grid-cols-2 gap-1 font-mono text-[8px]">
              <div className="rounded bg-[#0F2557] py-1 text-center font-medium text-white dark:bg-[#1E3A8A]">
                Pay Cash
              </div>
              <div className="rounded border border-[#E2E8F0] py-1 text-center text-[#475569] dark:border-[#1E293B] dark:text-[#94A3B8]">
                Log Credit
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function IslamHubWireframe({ imageAlt }) {
  return (
    <div
      className="flex aspect-video w-full flex-col justify-between bg-[#F8FAFC] p-3.5 dark:bg-[#09090B]"
      role="img"
      aria-label={imageAlt}
    >
      {/* Top Navbar with Hijri Date */}
      <div className="flex items-center justify-between rounded border border-[#E2E8F0] bg-white px-3 py-1.5 dark:border-[#1E293B] dark:bg-[#111318]">
        <span className="font-mono text-[9px] font-semibold uppercase tracking-wider text-[#0F2557] dark:text-[#60A5FA]">
          Islamic Learning Hub
        </span>
        <span className="rounded bg-[#0F2557]/10 px-1.5 py-0.5 font-mono text-[8px] text-[#0F2557] dark:bg-[#60A5FA]/15 dark:text-[#60A5FA]">
          Hijri Calendar Active
        </span>
      </div>

      {/* Hero Banner */}
      <div className="mt-2 rounded border border-[#E2E8F0] bg-white px-4 py-3 text-center dark:border-[#1E293B] dark:bg-[#111318]">
        <div className="text-xs font-semibold text-[#0A0A0A] dark:text-white">
          Assalamu Alaikum — Learn & Reflect
        </div>
        <div className="mt-1 font-mono text-[8px] text-[#475569] dark:text-[#94A3B8]">
          Five Pillars · Quran Basics · Interactive Quizzes · Study Resources
        </div>
      </div>

      {/* 3 Module Cards */}
      <div className="mt-2 grid flex-1 grid-cols-3 gap-2">
        {[
          { title: 'Core Lessons', sub: 'Five Pillars & Faith' },
          { title: 'Interactive Quiz', sub: 'Instant Explanations' },
          { title: 'Free Resources', sub: 'Guides & References' },
        ].map((mod) => (
          <div
            key={mod.title}
            className="flex flex-col justify-between rounded border border-[#E2E8F0] bg-white p-2.5 dark:border-[#1E293B] dark:bg-[#111318]"
          >
            <div>
              <div className="h-1 w-6 rounded-full bg-[#0F2557] dark:bg-[#60A5FA]" />
              <div className="mt-2 text-[10px] font-semibold text-[#0A0A0A] dark:text-white">
                {mod.title}
              </div>
              <div className="mt-0.5 text-[8px] text-[#475569] dark:text-[#94A3B8]">
                {mod.sub}
              </div>
            </div>
            <div className="font-mono text-[8px] font-medium text-[#0F2557] dark:text-[#60A5FA]">
              Explore →
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function SmartRentWireframe({ imageAlt }) {
  return (
    <div
      className="flex aspect-video w-full flex-col justify-between bg-[#F8FAFC] p-3.5 dark:bg-[#09090B]"
      role="img"
      aria-label={imageAlt}
    >
      {/* Top Bar with Magic-Link Portal Badge */}
      <div className="flex items-center justify-between rounded border border-[#E2E8F0] bg-white px-2.5 py-1.5 dark:border-[#1E293B] dark:bg-[#111318]">
        <span className="font-mono text-[9px] font-semibold uppercase tracking-wider text-[#0F2557] dark:text-[#60A5FA]">
          SmartRent Agency
        </span>
        <span className="rounded bg-[#0F2557]/10 px-1.5 py-0.5 font-mono text-[8px] font-medium text-[#0F2557] dark:bg-[#60A5FA]/15 dark:text-[#60A5FA]">
          Magic-Link Portal
        </span>
      </div>

      {/* Property & Collection KPIs */}
      <div className="mt-2 grid grid-cols-3 gap-2">
        {[
          { label: 'Properties', val: '12 Active' },
          { label: 'Occupied Units', val: '48 / 52' },
          { label: 'Rent Collected', val: '94% Paid' },
        ].map((stat) => (
          <div
            key={stat.label}
            className="rounded border border-[#E2E8F0] bg-white p-2 dark:border-[#1E293B] dark:bg-[#111318]"
          >
            <div className="font-mono text-[8px] uppercase text-[#475569] dark:text-[#94A3B8]">
              {stat.label}
            </div>
            <div className="mt-1 text-xs font-semibold text-[#0A0A0A] dark:text-white">
              {stat.val}
            </div>
          </div>
        ))}
      </div>

      {/* Tenancy & QR-Verified Receipts Table */}
      <div className="mt-2 flex-1 rounded border border-[#E2E8F0] bg-white p-2.5 dark:border-[#1E293B] dark:bg-[#111318]">
        <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-1.5 dark:border-[#1E293B]">
          <span className="font-mono text-[9px] font-semibold uppercase tracking-wider text-[#0A0A0A] dark:text-white">
            Tenancy & Rent Settlements
          </span>
          <span className="font-mono text-[8px] text-[#475569] dark:text-[#94A3B8]">
            1-Tap Renew
          </span>
        </div>
        <div className="mt-2 space-y-2 text-[9px]">
          <div className="flex items-center justify-between">
            <span className="font-medium text-[#475569] dark:text-[#94A3B8]">
              Suite 04 — Commercial Plaza
            </span>
            <span className="rounded bg-emerald-500/10 px-1.5 py-0.5 font-mono text-[8px] text-emerald-700 dark:text-emerald-400">
              QR Receipt Verified
            </span>
          </div>
          <div className="flex items-center justify-between">
            <span className="font-medium text-[#475569] dark:text-[#94A3B8]">
              Flat 2B — Residence Block
            </span>
            <span className="font-mono text-[8px] text-[#0F2557] dark:text-[#60A5FA]">
              Lease Active
            </span>
          </div>
          <div className="flex items-center justify-between">
            <span className="font-medium text-[#475569] dark:text-[#94A3B8]">
              Shop 11 — Market Annex
            </span>
            <span className="font-mono text-[8px] text-[#475569] dark:text-[#94A3B8]">
              Settlement Ready
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

function DefaultWireframe({ shortLabel, imageAlt }) {
  return (
    <div
      className="flex aspect-video w-full flex-col justify-between bg-[#F8FAFC] p-4 dark:bg-[#09090B]"
      role="img"
      aria-label={imageAlt}
    >
      <div className="flex items-center justify-between rounded border border-[#E2E8F0] bg-white px-3 py-2 dark:border-[#1E293B] dark:bg-[#111318]">
        <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#0F2557] dark:text-[#60A5FA]">
          {shortLabel}
        </span>
        <div className="h-2 w-12 rounded-sm bg-[#E2E8F0] dark:bg-[#1E293B]" />
      </div>
      <div className="mt-3 flex-1 rounded border border-[#E2E8F0] bg-white p-3 dark:border-[#1E293B] dark:bg-[#111318]">
        <div className="space-y-2">
          <div className="h-2 w-1/2 rounded-sm bg-[#E2E8F0] dark:bg-[#1E293B]" />
          <div className="h-2 w-2/3 rounded-sm bg-[#E2E8F0] dark:bg-[#1E293B]" />
          <div className="h-2 w-2/5 rounded-sm bg-[#E2E8F0] dark:bg-[#1E293B]" />
        </div>
      </div>
    </div>
  );
}

function TailoredWireframeFallback({ projectId, shortLabel, imageAlt }) {
  if (projectId === 'edutracker') {
    return <EduTrackerWireframe imageAlt={imageAlt} />;
  }
  if (projectId === 'smartrent') {
    return <SmartRentWireframe imageAlt={imageAlt} />;
  }
  if (projectId === 'saas-pos') {
    return <PosInventoryWireframe imageAlt={imageAlt} />;
  }
  if (projectId === 'islam-hub') {
    return <IslamHubWireframe imageAlt={imageAlt} />;
  }
  return <DefaultWireframe shortLabel={shortLabel} imageAlt={imageAlt} />;
}

function BrowserFramedPreview({ projectId, image, imageAlt, shortLabel, domain }) {
  const [hasError, setHasError] = useState(false);

  return (
    <div className="flex h-full flex-col justify-center bg-[#F8FAFC] p-5 dark:bg-[#09090B]/70 sm:p-6">
      <div className="overflow-hidden rounded-md border border-[#E2E8F0] bg-white dark:border-[#1E293B] dark:bg-[#111318]">
        {/* Browser Chrome Bar */}
        <div className="flex items-center justify-between border-b border-[#E2E8F0] bg-[#F8FAFC] px-3.5 py-2 dark:border-[#1E293B] dark:bg-[#09090B]">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="h-2 w-2 rounded-full bg-[#CBD5E1] dark:bg-[#334155]" />
            <span className="h-2 w-2 rounded-full bg-[#CBD5E1] dark:bg-[#334155]" />
            <span className="h-2 w-2 rounded-full bg-[#CBD5E1] dark:bg-[#334155]" />
          </div>
          <span className="rounded border border-[#E2E8F0] bg-white px-2.5 py-0.5 font-mono text-[11px] text-[#475569] dark:border-[#1E293B] dark:bg-[#111318] dark:text-[#94A3B8]">
            {domain}
          </span>
          <div className="w-9" aria-hidden="true" />
        </div>

        {/* Viewport */}
        {hasError || !image ? (
          <TailoredWireframeFallback
            projectId={projectId}
            shortLabel={shortLabel}
            imageAlt={imageAlt}
          />
        ) : (
          <div className="aspect-video w-full overflow-hidden bg-[#F8FAFC] dark:bg-[#09090B]">
            <img
              src={image}
              alt={imageAlt}
              loading="lazy"
              onError={() => setHasError(true)}
              className="h-full w-full object-cover object-top"
            />
          </div>
        )}
      </div>
    </div>
  );
}

export default function Projects() {
  const { projects } = portfolioData;

  const focusRing =
    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F2557] focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-[#60A5FA] dark:focus-visible:ring-offset-[#111318]';

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="border-b border-[#E2E8F0] py-20 dark:border-[#1E293B]"
    >
      <div className="mx-auto max-w-5xl px-6">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#0F2557] dark:text-[#60A5FA]">
            Selected Work
          </p>
          <h2
            id="projects-heading"
            className="mt-2 text-2xl font-bold tracking-tight text-[#0A0A0A] dark:text-white sm:text-3xl"
          >
            Featured Projects
          </h2>
          <p className="mt-3 text-base text-[#475569] dark:text-[#94A3B8]">
            Production-focused applications built to organize institutional records, property
            operations, retail workflows, and educational resources.
          </p>
        </div>

        <div className="mt-12 space-y-8">
          {projects.map((project) => (
            <article
              key={project.id}
              className="grid overflow-hidden rounded-lg border border-[#E2E8F0] bg-white transition-colors duration-200 hover:border-[#0F2557]/40 dark:border-[#1E293B] dark:bg-[#111318] dark:hover:border-[#60A5FA]/40 lg:grid-cols-12"
            >
              {/* Left 6 Columns: Browser-Framed 16:9 Preview */}
              <div className="border-b border-[#E2E8F0] dark:border-[#1E293B] lg:col-span-6 lg:border-b-0 lg:border-r">
                <BrowserFramedPreview
                  projectId={project.id}
                  image={project.image}
                  imageAlt={project.imageAlt}
                  shortLabel={project.shortLabel}
                  domain={project.domain}
                />
              </div>

              {/* Right 6 Columns: Case-Study Details */}
              <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-6">
                <div>
                  <h3 className="text-xl font-semibold tracking-tight text-[#0A0A0A] dark:text-white">
                    {project.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-[#475569] dark:text-[#94A3B8]">
                    {project.summary}
                  </p>

                  <ul className="mt-5 space-y-2 border-t border-[#E2E8F0] pt-5 text-sm text-[#475569] dark:border-[#1E293B] dark:text-[#94A3B8]">
                    {project.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2.5">
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#0F2557] dark:text-[#60A5FA]"
                          aria-hidden="true"
                        />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6">
                  <div className="flex flex-wrap gap-1.5">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded border border-[#E2E8F0] bg-[#F8FAFC] px-2.5 py-0.5 font-mono text-xs text-[#475569] dark:border-[#1E293B] dark:bg-[#09090B] dark:text-[#94A3B8]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="mt-5 flex flex-wrap items-center gap-5 border-t border-[#E2E8F0] pt-5 dark:border-[#1E293B]">
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex items-center gap-1.5 rounded-sm text-sm font-medium text-[#0F2557] underline-offset-4 transition-colors hover:underline dark:text-[#60A5FA] ${focusRing}`}
                    >
                      <FolderGit2 className="h-4 w-4" aria-hidden="true" />
                      <span>GitHub Repository</span>
                    </a>

                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`inline-flex items-center gap-1.5 rounded-sm text-sm font-medium text-[#475569] underline-offset-4 transition-colors hover:text-[#0F2557] hover:underline dark:text-[#94A3B8] dark:hover:text-[#60A5FA] ${focusRing}`}
                      >
                        <ExternalLink className="h-4 w-4" aria-hidden="true" />
                        <span>Live Demo</span>
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
