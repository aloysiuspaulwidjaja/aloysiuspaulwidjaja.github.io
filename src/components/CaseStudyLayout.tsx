import { useEffect, useState, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, ArrowRight } from 'lucide-react'

export interface TocSection {
  id: string
  label: string
}

export interface Collaborator {
  name: string
  role: string
}

interface CaseStudyMeta {
  label: string
  value: string
  wide?: boolean
}

interface CaseStudyLayoutProps {
  title: string
  category: string
  subtitle: string
  credentials?: string
  meta: CaseStudyMeta[]
  headerAction?: ReactNode
  toc: TocSection[]
  collaborators?: Collaborator[]
  acknowledgments?: string
  nextProject?: {
    title: string
    route: string
  }
  children: ReactNode
}

export function CaseStudyLayout({
  title,
  category,
  subtitle,
  credentials,
  meta,
  headerAction,
  toc,
  collaborators,
  acknowledgments,
  nextProject,
  children,
}: CaseStudyLayoutProps) {
  const [activeId, setActiveId] = useState<string>(toc[0]?.id ?? '')

  useEffect(() => {
    const elements = toc
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => el !== null)

    if (elements.length === 0) return

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)
        if (visible.length > 0) {
          setActiveId(visible[0].target.id)
        }
      },
      { rootMargin: '-96px 0px -60% 0px', threshold: 0.01 },
    )

    elements.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [toc])

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id)
    if (el) {
      setActiveId(id)
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <article className="mx-auto max-w-5xl px-5 py-10 sm:px-8 sm:py-14">
      {/* Back Link */}
      <Link
        to="/"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-[#4B5563] transition-colors duration-150 hover:text-[#111827]"
      >
        <ArrowLeft className="h-4 w-4" />
        <span>Back to Projects</span>
      </Link>

      {/* Clean Editorial Header */}
      <header className="mt-8 border-b border-[#E5E7EB] pb-8">
        <p className="text-sm font-medium text-[#0F766E]">{category}</p>
        <h1 className="mt-2 max-w-3xl text-3xl font-bold tracking-tight text-[#111827] sm:text-4xl">
          {title}
        </h1>
        <p className="mt-3 max-w-2xl text-base leading-relaxed text-[#4B5563]">{subtitle}</p>

        {/* Hairline Metadata Row (No Box-Inside-Box) */}
        <dl className="mt-7 grid grid-cols-2 gap-x-6 gap-y-4 border-t border-[#E5E7EB] pt-5 sm:grid-cols-4">
          {meta.map((item) => (
            <div
              key={item.label}
              className={`min-w-0 ${item.wide ? 'col-span-2' : ''}`}
            >
              <dt className="text-[11px] font-medium text-[#6B7280]">{item.label}</dt>
              <dd className="mt-0.5 text-[13px] font-medium text-[#111827]">{item.value}</dd>
            </div>
          ))}
        </dl>

        {credentials && (
          <p className="mt-5 text-xs leading-relaxed text-[#4B5563]">
            <span className="font-semibold text-[#111827]">Recognition:</span> {credentials}
          </p>
        )}

        {headerAction && <div className="mt-5">{headerAction}</div>}
      </header>

      {/* Body + Slim Sticky TOC */}
      <div className="mt-10 grid grid-cols-1 gap-12 lg:grid-cols-[176px_minmax(0,1fr)]">
        <aside className="hidden lg:block" aria-label="Page contents">
          <nav className="sticky top-24 flex flex-col gap-1 border-l border-[#E5E7EB]">
            {toc.map((item) => {
              const active = item.id === activeId
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => scrollToSection(item.id)}
                  className={`-ml-px border-l-2 py-1.5 pl-3.5 text-left text-[13px] transition-colors duration-150 ${
                    active
                      ? 'border-[#111827] font-medium text-[#111827]'
                      : 'border-transparent text-[#6B7280] hover:border-[#D1D5DB] hover:text-[#111827]'
                  }`}
                >
                  {item.label}
                </button>
              )
            })}
          </nav>
        </aside>

        <div className="min-w-0 space-y-14">{children}</div>
      </div>

      {/* Quiet Team Attribution or Acknowledgments */}
      {collaborators && collaborators.length > 0 && (
        <section
          aria-label="Collaborators"
          className="mt-14 border-t border-[#E5E7EB] pt-6"
        >
          <h2 className="text-xs font-medium text-[#6B7280]">Collaborators</h2>
          <ul className="mt-2.5 flex flex-wrap gap-x-6 gap-y-1.5 text-xs leading-relaxed text-[#4B5563]">
            {collaborators.map((person) => (
              <li key={`${person.name}-${person.role}`}>
                <span className="font-medium text-[#111827]">{person.name}</span>
                <span> — {person.role}</span>
              </li>
            ))}
          </ul>
        </section>
      )}

      {acknowledgments && (
        <section
          aria-label="Acknowledgments"
          className="mt-14 border-t border-[#E5E7EB] pt-6"
        >
          <h2 className="text-xs font-medium text-[#6B7280]">Acknowledgments</h2>
          <p className="mt-2 text-xs leading-relaxed text-[#4B5563]">{acknowledgments}</p>
        </section>
      )}

      {/* Clean Footer Navigation */}
      <footer className={`${collaborators?.length || acknowledgments ? 'mt-8' : 'mt-20'} flex flex-col gap-4 border-t border-[#E5E7EB] pt-8 sm:flex-row sm:items-center sm:justify-between`}>
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-[#4B5563] transition-colors duration-150 hover:text-[#111827]"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Projects</span>
        </Link>

        {nextProject && (
          <Link
            to={nextProject.route}
            className="group inline-flex items-center gap-2 text-right text-sm font-medium text-[#111827] transition-colors duration-150 hover:text-[#0F766E]"
          >
            <span>
              <span className="mr-1.5 text-xs font-normal text-[#6B7280]">Next Project:</span>
              {nextProject.title}
            </span>
            <ArrowRight className="h-4 w-4 shrink-0 text-[#6B7280] transition-colors duration-150 group-hover:text-[#0F766E]" />
          </Link>
        )}
      </footer>
    </article>
  )
}
