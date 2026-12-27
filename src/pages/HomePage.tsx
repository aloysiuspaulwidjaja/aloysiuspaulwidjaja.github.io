import { useState } from 'react'
import { HONORS_AND_IP, PROFILE, PUBLICATION, TECH_STACK } from '../data/profile'
import {
  ARCHIVE_PROJECTS,
  FLAGSHIP_PROJECTS,
  type ArchiveProject,
} from '../data/projects'
import { HeroReel } from '../components/HeroReel'
import { BentoProjectCard } from '../components/BentoProjectCard'
import { ArchiveModal } from '../components/ArchiveModal'
import { CopyButton } from '../components/CopyButton'

export function HomePage() {
  const [activeArchive, setActiveArchive] = useState<ArchiveProject | null>(null)
  const featuredProjects = FLAGSHIP_PROJECTS.filter((p) => p.featured)
  const secondaryProjects = FLAGSHIP_PROJECTS.filter((p) => !p.featured)

  return (
    <>
      {/* 1. Full-Bleed Cinematic Hardware Hero */}
      <HeroReel />

      {/* 2. Projects */}
      <section
        id="section-projects"
        className="mx-auto max-w-5xl scroll-mt-20 px-5 py-16 sm:px-8 sm:py-24"
      >
        <h2 className="text-2xl font-bold tracking-tight text-[#111827] sm:text-3xl">Projects</h2>

        {/* Top Row: 2 Featured Cards */}
        <div className="mt-8 grid grid-cols-1 gap-7 md:grid-cols-2">
          {featuredProjects.map((project) => (
            <BentoProjectCard key={project.slug} project={project} featured />
          ))}
        </div>

        {/* Second Row: 3 Balanced Cards */}
        <div className="mt-7 grid grid-cols-1 gap-6 md:grid-cols-3">
          {secondaryProjects.map((project) => (
            <BentoProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </section>

      {/* 3. Publications & Honors */}
      <section
        id="section-publications"
        className="scroll-mt-20 border-y border-[#E5E7EB] bg-white py-16 sm:py-20"
      >
        <div className="mx-auto max-w-5xl px-5 sm:px-8">
          <h2 className="text-2xl font-bold tracking-tight text-[#111827] sm:text-3xl">
            Publications &amp; Honors
          </h2>

          {/* Peer-Reviewed Publication */}
          <div className="mt-8 border-b border-[#E5E7EB] pb-8">
            <h3 className="max-w-3xl text-lg font-semibold leading-snug text-[#111827]">
              &ldquo;{PUBLICATION.title}&rdquo;
            </h3>
            <p className="mt-2 text-sm text-[#374151]">
              <strong className="font-semibold text-[#111827]">Widjaja, A. P.</strong>, Surya, C.
              K., Candera, M. I., &amp; Saptaji, K. ({PUBLICATION.year}).
            </p>
            <p className="mt-0.5 text-sm text-[#4B5563]">{PUBLICATION.venue}</p>

            <div className="mt-4 flex flex-wrap items-center gap-2.5">
              <CopyButton
                text={PUBLICATION.bibtex}
                label="Copy BibTeX"
                copiedLabel="BibTeX Copied"
                variant="compact"
              />
              <CopyButton
                text={PUBLICATION.apaCitation}
                label="Copy APA"
                copiedLabel="APA Copied"
                variant="compact"
              />
            </div>
          </div>

          {/* Honors, Grants & IP — Clean Hairline List */}
          <ul className="divide-y divide-[#E5E7EB]">
            {HONORS_AND_IP.map((item) => (
              <li
                key={`${item.title}-${item.date}`}
                className="flex flex-col gap-1 py-4 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6"
              >
                <div className="min-w-0">
                  <span className="text-sm font-semibold text-[#111827]">{item.title}</span>
                  <p className="mt-0.5 text-sm text-[#4B5563]">{item.organization}</p>
                </div>
                <span className="shrink-0 font-mono text-xs tabular-nums text-[#6B7280]">
                  {item.date}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 4. More Projects (Archive Modal) */}
      <section
        id="section-more-projects"
        className="mx-auto max-w-5xl scroll-mt-20 px-5 py-16 sm:px-8 sm:py-20"
      >
        <h2 className="text-2xl font-bold tracking-tight text-[#111827] sm:text-3xl">
          More Projects
        </h2>

        <div className="mt-8 flex flex-wrap justify-center gap-6">
          {ARCHIVE_PROJECTS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveArchive(item)}
              className="group flex w-full flex-col overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white text-left shadow-[0_4px_20px_rgba(17,24,39,0.04)] transition-all duration-200 ease-out hover:-translate-y-[2px] hover:border-[#D1D5DB] hover:shadow-[0_12px_28px_rgba(17,24,39,0.08)] sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)]"
            >
              <div
                className={`aspect-[16/10] w-full overflow-hidden border-b border-[#E5E7EB] ${
                  item.coverBg ?? 'bg-white'
                }`}
              >
                <img
                  src={item.coverImage}
                  alt={item.title}
                  loading="lazy"
                  className={`h-full w-full transition-all duration-200 group-hover:scale-[1.02] group-hover:opacity-95 ${
                    item.coverFit === 'cover' ? 'object-cover' : 'object-contain p-2'
                  }`}
                />
              </div>

              <div className="flex flex-1 flex-col p-5">
                <p className="text-xs font-medium text-[#0F766E]">{item.category}</p>
                <h3 className="mt-1 text-base font-semibold leading-snug text-[#111827] transition-colors duration-150 group-hover:text-[#0F766E]">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#4B5563]">
                  {item.shortSummary}
                </p>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* 5. About & Footer */}
      <footer
        id="section-about"
        className="scroll-mt-20 border-t border-[#E5E7EB] bg-white py-16 sm:py-20"
      >
        <div className="mx-auto max-w-5xl px-5 sm:px-8">
          <h2 className="text-2xl font-bold tracking-tight text-[#111827] sm:text-3xl">About</h2>

          <div className="mt-8 grid grid-cols-1 gap-12 lg:grid-cols-12">
            {/* Left: Portrait + Education + Clean Contact Block */}
            <div className="lg:col-span-6">
              <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
                <img
                  src={PROFILE.headshotPath}
                  alt="Aloysius Paul Widjaja"
                  width={150}
                  height={150}
                  loading="lazy"
                  className="h-[150px] w-[150px] shrink-0 rounded-2xl border border-[#E5E7EB] object-cover object-top"
                />
                <div className="min-w-0">
                  <h3 className="text-sm font-semibold text-[#111827]">Education</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#4B5563]">
                    {PROFILE.education.institution}
                  </p>
                  <p className="mt-2 text-sm font-medium text-[#111827]">
                    {PROFILE.education.degrees}
                  </p>
                  <p className="mt-1 text-xs text-[#6B7280]">
                    {PROFILE.education.accreditation} · GPA{' '}
                    <span className="font-mono tabular-nums text-[#111827]">
                      {PROFILE.education.gpa}
                    </span>{' '}
                    · Expected Graduation {PROFILE.education.expectedGraduation}
                  </p>
                </div>
              </div>

              <p className="mt-6 text-sm leading-relaxed text-[#4B5563]">
                <span className="font-medium text-[#111827]">Relevant Coursework: </span>
                {PROFILE.education.coursework.join(', ')}.
              </p>

              {/* Email on Its Own Line Above Single Horizontal Links Row */}
              <div className="mt-6 border-t border-[#E5E7EB] pt-6">
                <p className="font-mono text-sm text-[#111827]">{PROFILE.email}</p>
                <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2">
                  <CopyButton
                    text={PROFILE.email}
                    label="Copy Email"
                    copiedLabel="Copied"
                    variant="compact"
                  />
                  <a
                    href={PROFILE.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-medium text-[#4B5563] underline decoration-[#D1D5DB] underline-offset-4 transition-colors duration-150 hover:text-[#111827]"
                  >
                    GitHub
                  </a>
                  <a
                    href={PROFILE.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-medium text-[#4B5563] underline decoration-[#D1D5DB] underline-offset-4 transition-colors duration-150 hover:text-[#111827]"
                  >
                    LinkedIn
                  </a>
                  <a
                    href={PROFILE.cvPath}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-medium text-[#0F766E] underline decoration-[#99F6E4] underline-offset-4 transition-colors duration-150 hover:text-[#115E59]"
                  >
                    Download CV
                  </a>
                </div>
              </div>
            </div>

            {/* Right: Minimalist Typographic Technical Skills List */}
            <div className="lg:col-span-6">
              <h3 className="text-sm font-semibold text-[#111827]">Technical Skills</h3>
              <dl className="mt-4 divide-y divide-[#E5E7EB]">
                {TECH_STACK.map((category) => (
                  <div key={category.label} className="py-3 first:pt-0 last:pb-0">
                    <dt className="text-xs font-semibold text-[#111827]">{category.label}</dt>
                    <dd className="mt-0.5 text-sm leading-relaxed text-[#4B5563]">
                      {category.items}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>

          <div className="mt-14 border-t border-[#E5E7EB] pt-6 text-xs text-[#6B7280]">
            © 2026 {PROFILE.name} · {PROFILE.location}
          </div>
        </div>
      </footer>

      <ArchiveModal project={activeArchive} onClose={() => setActiveArchive(null)} />
    </>
  )
}
