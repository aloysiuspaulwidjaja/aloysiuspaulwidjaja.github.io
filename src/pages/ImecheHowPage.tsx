import { Download, ExternalLink, Volume2 } from 'lucide-react'
import { CaseStudyLayout, type TocSection } from '../components/CaseStudyLayout'
import { Figure } from '../components/Figure'
import type { LightboxImage } from '../context/LightboxContext'

const TOC: TocSection[] = [
  { id: 'overview', label: 'Overview' },
  { id: 'manual', label: 'Lab Manual' },
  { id: 'audio-demo', label: 'Audio Demo' },
  { id: 'hardware', label: 'Schematic & Build' },
  { id: 'sessions', label: 'Workshop Photos' },
]

const WORKSHOP_GALLERY: LightboxImage[] = [
  {
    src: '/imeche-how/imeche-kicad-schematic.webp',
    alt: 'Arduino Nano Thermo-Synthesizer KiCad circuit schematic',
    caption: 'Arduino Nano Thermo-Synthesizer KiCad schematic provided to student pairs.',
  },
  {
    src: '/imeche-how/imeche-synth-hardware.webp',
    alt: 'Completed perfboard-soldered Thermo-Synthesizer with 9V battery and earphones',
    caption: 'Completed perfboard-soldered Thermo-Synthesizer powered by a 9V battery.',
  },
  {
    src: '/imeche-how/imeche-teaching.webp',
    alt: 'Live circuit sketching and hands-on troubleshooting at the lab bench',
    caption: 'Live circuit sketching and bench troubleshooting with student participants.',
  },
  {
    src: '/imeche-how/imeche-soldering-pair.webp',
    alt: 'Day 2 student pair soldering onto perfboard',
    caption: 'Day 2 pair soldering components onto perfboard after breadboard validation.',
  },
  {
    src: '/imeche-how/imeche-breadboard.webp',
    alt: 'Day 1 breadboard prototyping alongside printed lab manual',
    caption: 'Day 1 breadboard prototyping alongside the printed 7-page lab manual.',
  },
  {
    src: '/imeche-how/imeche-soldering-closeup.webp',
    alt: 'Close-up of perfboard soldering held in helping hands',
    caption: 'Close-up of perfboard soldering work secured in helping hands.',
  },
]

export function ImecheHowPage() {
  return (
    <CaseStudyLayout
      title="IMechE Embedded Systems Workshop"
      category="Technical Teaching"
      subtitle="A 2-day hands-on electronics and soldering workshop I founded and taught, guiding 20 engineering students from breadboards to working thermistor audio synthesizers."
      meta={[
        { label: 'Role', value: 'Workshop Founder & Lead Instructor' },
        { label: 'Scope', value: 'Solo Founder & Lead Instructor' },
        { label: 'Timeline', value: 'Nov 2026' },
        { label: 'Outcome', value: '20 Students · 80% Completion' },
        {
          label: 'Organization',
          value:
            'Institution of Mechanical Engineers (IMechE) — Sampoerna University Student Chapter',
          wide: true,
        },
      ]}
      acknowledgments="Supported by Catherine Kusuma Surya (IMechE Chapter President — Event Proposal & Administration) and student chapter volunteers for workshop logistics and kit preparation."
      toc={TOC}
      nextProject={{
        title: 'Low-Cost IIoT Constant True-Stress Polymer Creep Tester',
        route: '/creep-tester',
      }}
    >
      {/* Overview */}
      <section id="overview" className="scroll-mt-24 space-y-6">
        <h2 className="text-xl font-semibold tracking-tight text-[#111827]">Overview</h2>

        <p className="text-[15px] leading-relaxed text-[#374151]">
          Initiated, authored, and taught a 2-day hands-on workshop featuring a{' '}
          <strong className="font-mono text-[#111827]">7-page lab manual</strong>, KiCad schematics,
          and an annotated C++ curriculum. Guided{' '}
          <strong className="font-mono text-[#111827]">20 students (10 pairs)</strong> from
          breadboard prototyping to working perfboard-soldered thermistor audio synthesizers,
          achieving an <strong className="font-mono text-[#111827]">80% team completion rate</strong>.
        </p>

        <dl className="grid grid-cols-2 gap-x-6 gap-y-4 border-y border-[#E5E7EB] py-5 sm:grid-cols-4">
          {[
            { label: 'Duration', value: '2 Days' },
            { label: 'Participants', value: '20 (10 Pairs)' },
            { label: 'Completion Rate', value: '80%' },
            { label: 'Lab Manual', value: '7 Pages' },
          ].map((stat) => (
            <div key={stat.label}>
              <dt className="text-[11px] font-medium text-[#6B7280]">{stat.label}</dt>
              <dd className="mt-1 font-mono text-base font-semibold tabular-nums text-[#111827]">
                {stat.value}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Lab Manual Download */}
      <section id="manual" className="scroll-mt-24 space-y-4">
        <h2 className="text-xl font-semibold tracking-tight text-[#111827]">
          Workshop Lab Manual (PDF)
        </h2>

        <div className="flex flex-col gap-4 border-y border-[#E5E7EB] py-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h3 className="text-sm font-semibold text-[#111827]">
              IMechE HOW Lab Manual — Thermo-Synthesizer
            </h3>
            <p className="mt-0.5 text-xs text-[#6B7280]">
              7-page guide with circuit schematics, wiring instructions, and annotated C++ code.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href="/imeche-how/imeche-lab-manual.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#4B5563] underline decoration-[#D1D5DB] underline-offset-4 transition-colors duration-150 hover:text-[#111827]"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              <span>View PDF</span>
            </a>
            <a
              href="/imeche-how/imeche-lab-manual.pdf"
              download="IMechE_HOW_Lab_Manual.pdf"
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#111827] px-3.5 py-2 text-xs font-medium text-white transition-colors duration-150 hover:bg-[#1F2937]"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Download PDF</span>
            </a>
          </div>
        </div>
      </section>

      {/* Audio-Enabled Video Demo (DO NOT autoplay or mute) */}
      <section id="audio-demo" className="scroll-mt-24 space-y-4">
        <h2 className="text-xl font-semibold tracking-tight text-[#111827]">Audio Demo</h2>

        <figure className="overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white">
          <div className="flex items-center justify-between border-b border-[#E5E7EB] bg-[#FAFAFA] px-4 py-2.5">
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#111827]">
              <Volume2 className="h-3.5 w-3.5 text-[#0F766E]" />
              Audio Demo — Click to Play
            </span>
            <span className="text-xs text-[#6B7280]">Sound enabled</span>
          </div>

          <div className="flex items-center justify-center bg-[#111827]">
            <video
              src="/imeche-how/imeche-synth-demo.mp4"
              poster="/imeche-how/imeche-synth-hardware.webp"
              controls
              playsInline
              preload="metadata"
              aria-label="Thermistor audio synthesizer pitch-sweep demonstration with audio"
              className="max-h-[480px] w-full object-contain"
            />
          </div>

          <figcaption className="border-t border-[#E5E7EB] px-4 py-3 text-xs leading-relaxed text-[#4B5563]">
            11.8 s pitch-sweep demonstration of the completed thermistor audio synthesizer
            responding to temperature variation.
          </figcaption>
        </figure>
      </section>

      {/* Schematic & Completed Build (Preserved Natural Proportions) */}
      <section id="hardware" className="scroll-mt-24 space-y-5">
        <h2 className="text-xl font-semibold tracking-tight text-[#111827]">
          Schematic &amp; Completed Build
        </h2>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          <Figure
            src={WORKSHOP_GALLERY[0].src}
            alt={WORKSHOP_GALLERY[0].alt}
            caption={WORKSHOP_GALLERY[0].caption}
            bgClass="bg-white"
            gallery={WORKSHOP_GALLERY}
            galleryIndex={0}
          />
          <Figure
            src={WORKSHOP_GALLERY[1].src}
            alt={WORKSHOP_GALLERY[1].alt}
            caption={WORKSHOP_GALLERY[1].caption}
            fit="contain"
            bgClass="bg-[#F3F4F6]"
            gallery={WORKSHOP_GALLERY}
            galleryIndex={1}
          />
        </div>
      </section>

      {/* Workshop Photos — Landscape Row Paired Separately from Portrait Row (Zero Cropping!) */}
      <section id="sessions" className="scroll-mt-24 space-y-6">
        <h2 className="text-xl font-semibold tracking-tight text-[#111827]">Workshop Photos</h2>

        {/* Landscape Pair */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          <Figure
            src={WORKSHOP_GALLERY[2].src}
            alt={WORKSHOP_GALLERY[2].alt}
            caption={WORKSHOP_GALLERY[2].caption}
            fit="cover"
            aspectClass="aspect-[4/3]"
            bgClass="bg-[#F3F4F6]"
            gallery={WORKSHOP_GALLERY}
            galleryIndex={2}
          />
          <Figure
            src={WORKSHOP_GALLERY[3].src}
            alt={WORKSHOP_GALLERY[3].alt}
            caption={WORKSHOP_GALLERY[3].caption}
            fit="cover"
            aspectClass="aspect-[4/3]"
            bgClass="bg-[#F3F4F6]"
            gallery={WORKSHOP_GALLERY}
            galleryIndex={3}
          />
        </div>

        {/* Portrait Pair — Native 3:4 Ratio so Heads & Hardware Are Never Chopped */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          <Figure
            src={WORKSHOP_GALLERY[4].src}
            alt={WORKSHOP_GALLERY[4].alt}
            caption={WORKSHOP_GALLERY[4].caption}
            fit="cover"
            aspectClass="aspect-[3/4]"
            bgClass="bg-[#F3F4F6]"
            gallery={WORKSHOP_GALLERY}
            galleryIndex={4}
          />
          <Figure
            src={WORKSHOP_GALLERY[5].src}
            alt={WORKSHOP_GALLERY[5].alt}
            caption={WORKSHOP_GALLERY[5].caption}
            fit="cover"
            aspectClass="aspect-[3/4]"
            bgClass="bg-[#F3F4F6]"
            gallery={WORKSHOP_GALLERY}
            galleryIndex={5}
          />
        </div>
      </section>
    </CaseStudyLayout>
  )
}
