import { CaseStudyLayout, type TocSection } from '../components/CaseStudyLayout'
import { Figure } from '../components/Figure'
import { ModelViewerCard } from '../components/ModelViewerCard'
import type { LightboxImage } from '../context/LightboxContext'

const TOC: TocSection[] = [
  { id: 'overview', label: 'Overview' },
  { id: 'cad-3d', label: '3D Assembly' },
  { id: 'kinematics', label: 'Gravity Balance' },
  { id: 'subsystems', label: 'Subsystems' },
  { id: 'safety', label: 'Safety Design' },
]

const SUBSYSTEM_GALLERY: LightboxImage[] = [
  {
    src: '/levity/levity-overview.webp',
    alt: 'Annotated subsystem overview and parked storage footprint of Levity',
    caption:
      'Annotated subsystem layout and compact parked storage footprint (43 × 31 × 26 cm, under 7 kg).',
  },
  {
    src: '/levity/levity-cutaway.webp',
    alt: 'Side cutaway of gravity-balance geometry and front internal spring and lead-screw stack',
    caption:
      'Cutaway revealing the zero-free-length spring parallelogram geometry and motorized lead-screw stack.',
  },
  {
    src: '/levity/levity-sensing.webp',
    alt: 'Close-up of open forearm cradle, low-friction glide joints, and embedded 10 kg load cell',
    caption:
      'Open strapless forearm cradle, low-friction glide joints, and embedded 10 kg load cell (±3 g resolution).',
  },
  {
    src: '/levity/levity-workspace.webp',
    alt: 'Top-down 80 by 60 cm dining layout showing 51 cm cradle sweep and 3-button control pad',
    caption:
      'Top-down 80 × 60 cm dining table layout mapping the 51 cm cradle sweep and 3-button control pad.',
  },
]

const FAIL_SAFE_LAYERS = [
  {
    title: 'Self-Locking Lead Screw',
    detail:
      'Non-back-drivable mechanical transmission holds the spring anchor position immediately if power is cut.',
  },
  {
    title: 'Dual Hardware Limit Switches',
    detail:
      'Physical end-of-travel cutoffs bound anchor travel inside safe kinematic limits.',
  },
  {
    title: 'Firmware Load & Timeout Caps',
    detail:
      'Runtime limits and load-cell bounds stop runaway actuation during auto-tuning.',
  },
  {
    title: '24V Cutoff & Open Cradle',
    detail:
      'Base 24V power cutoff switch paired with an open, strapless cradle for instant exit.',
  },
]

export function LevityPage() {
  return (
    <CaseStudyLayout
      title="Levity: Semi-Active Robotic Arm Support"
      category="Assistive Robotics & Kinematics"
      subtitle="A sub-$250 tabletop forearm support for stroke rehabilitation that auto-balances arm weight in 5–8 seconds, then powers down for silent, zero-power lift."
      credentials="Submitted to the Stanford Center on Longevity Design Challenge (2026–2027)."
      meta={[
        { label: 'Role', value: 'Lead Mechatronics Engineer' },
        { label: 'Timeline', value: 'Nov 2026 – Present' },
        { label: 'Status', value: 'Design & Analytical Phase' },
        { label: 'BOM Target', value: '< $250 (< 7 kg unit)' },
      ]}
      collaborators={[
        {
          name: 'Dionisia Belinda Wilando',
          role: 'Visual Design & Storyboarding',
        },
        {
          name: 'Verelli Keiya Amazing Bula',
          role: 'Business Model & Go-to-Market Strategy',
        },
        {
          name: 'Catherine Kusuma Surya',
          role: 'Technical Editing & Research Support',
        },
        {
          name: 'Marina Indira Candera',
          role: 'Operations & Proposal Editing',
        },
      ]}
      toc={TOC}
      nextProject={{
        title: 'Flake-Metrology: 2D-Material Optical Metrology',
        route: '/flake-metrology',
      }}
    >
      {/* Overview */}
      <section id="overview" className="scroll-mt-24 space-y-6">
        <h2 className="text-xl font-semibold tracking-tight text-[#111827]">Overview</h2>

        <p className="text-[15px] leading-relaxed text-[#374151]">
          Powered upper-limb rehabilitation exoskeletons cost thousands of dollars and run noisy
          motors continuously, while passive spring supports demand manual recalibration whenever a
          user picks up an object. Levity combines motorized anchor adjustment with an embedded
          10 kg load cell (<strong className="font-mono text-[#111827]">±3 g resolution</strong>) to
          auto-tune in <strong className="font-mono text-[#111827]">5–8 seconds</strong>, then
          switches off for silent passive lifting.
        </p>

        <dl className="grid grid-cols-2 gap-x-6 gap-y-4 border-y border-[#E5E7EB] py-5 sm:grid-cols-4">
          {[
            { label: 'Payload Range', value: '1.6–4.1 kg' },
            { label: 'Vertical Lift', value: '24 cm' },
            { label: 'Horizontal Reach', value: '51 cm' },
            { label: 'Auto-Tune Time', value: '5–8 s' },
          ].map((stat) => (
            <div key={stat.label}>
              <dt className="text-[11px] font-medium text-[#6B7280]">{stat.label}</dt>
              <dd className="mt-1 font-mono text-base font-semibold tabular-nums text-[#111827]">
                {stat.value}
              </dd>
            </div>
          ))}
        </dl>

        <Figure
          src="/levity/levity-hero-iso.webp"
          alt="Isometric hero CAD render of Levity gravity-balancing arm support"
          caption="Isometric view of the tabletop clamping frame, parallelogram linkage, and open forearm cradle."
          bgClass="bg-white"
        />
      </section>

      {/* Promoted Interactive 3D Assembly */}
      <section id="cad-3d" className="scroll-mt-24 space-y-4">
        <h2 className="text-xl font-semibold tracking-tight text-[#111827]">3D Assembly</h2>
        <ModelViewerCard
          src="/levity/levity.glb"
          poster="/levity/levity-hero-iso.webp"
          alt="Interactive 3D assembly of the Levity robotic arm support"
        />
      </section>

      {/* Gravity Balance Equation + Uncropped 1:1 Kinematics Loop */}
      <section id="kinematics" className="scroll-mt-24 space-y-6">
        <h2 className="text-xl font-semibold tracking-tight text-[#111827]">
          Gravity Balance &amp; Motion
        </h2>

        <div className="border-y border-[#E5E7EB] py-5">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <p className="text-[11px] font-medium text-[#6B7280]">
                Zero-Free-Length Spring Equilibrium
              </p>
              <p className="mt-1 font-mono text-2xl font-semibold tracking-tight text-[#111827] sm:text-3xl">
                a · b = (m · g · L) / k
              </p>
            </div>
            <div className="flex flex-wrap gap-6 font-mono text-xs tabular-nums">
              <div>
                <span className="block text-[10px] text-[#6B7280]">k</span>
                <span className="font-semibold text-[#111827]">2.51 N/mm</span>
              </div>
              <div>
                <span className="block text-[10px] text-[#6B7280]">b / L</span>
                <span className="font-semibold text-[#111827]">55 / 200 mm</span>
              </div>
              <div>
                <span className="block text-[10px] text-[#6B7280]">a (range)</span>
                <span className="font-semibold text-[#111827]">40–75 mm</span>
              </div>
            </div>
          </div>
          <p className="mt-3 text-xs leading-relaxed text-[#4B5563]">
            Here <span className="font-mono text-[#111827]">m</span> represents total balanced mass
            (<span className="font-mono text-[#111827]">1.6–4.1 kg</span> user payload plus{' '}
            <span className="font-mono text-[#111827]">~1.2 kg</span> linkage and cradle tare mass,{' '}
            <span className="font-mono text-[#111827]">2.81–5.28 kg</span> total); the internal
            compression die spring is routed via cable/pulley geometry to emulate zero-free-length
            behavior.
          </p>
        </div>

        {/* Explicit 1:1 Square Container on White so Top Status Pills are Never Cropped */}
        <figure className="mx-auto flex max-w-lg flex-col">
          <div className="aspect-square w-full overflow-hidden rounded-xl border border-[#E5E7EB] bg-white">
            <video
              src="/levity/levity-kinematics-loop.mp4"
              poster="/levity/levity-hero-iso.webp"
              autoPlay
              loop
              muted
              playsInline
              preload="metadata"
              aria-label="Levity seamless NX kinematics motion loop"
              className="h-full w-full bg-white object-contain"
            />
          </div>
          <figcaption className="mt-2.5 text-xs leading-relaxed text-[#4B5563]">
            Seamless 23 s Siemens NX motion simulation showing anchor auto-balancing and silent
            passive arm lift across the vertical range.
          </figcaption>
        </figure>
      </section>

      {/* Subsystems */}
      <section id="subsystems" className="scroll-mt-24 space-y-6">
        <h2 className="text-xl font-semibold tracking-tight text-[#111827]">
          Subsystems &amp; Workspace
        </h2>

        <div className="space-y-6">
          <Figure
            src={SUBSYSTEM_GALLERY[0].src}
            alt={SUBSYSTEM_GALLERY[0].alt}
            caption={SUBSYSTEM_GALLERY[0].caption}
            bgClass="bg-white"
            gallery={SUBSYSTEM_GALLERY}
            galleryIndex={0}
          />
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            <Figure
              src={SUBSYSTEM_GALLERY[1].src}
              alt={SUBSYSTEM_GALLERY[1].alt}
              caption={SUBSYSTEM_GALLERY[1].caption}
              bgClass="bg-white"
              gallery={SUBSYSTEM_GALLERY}
              galleryIndex={1}
            />
            <Figure
              src={SUBSYSTEM_GALLERY[2].src}
              alt={SUBSYSTEM_GALLERY[2].alt}
              caption={SUBSYSTEM_GALLERY[2].caption}
              bgClass="bg-white"
              gallery={SUBSYSTEM_GALLERY}
              galleryIndex={2}
            />
          </div>
          <Figure
            src={SUBSYSTEM_GALLERY[3].src}
            alt={SUBSYSTEM_GALLERY[3].alt}
            caption={SUBSYSTEM_GALLERY[3].caption}
            bgClass="bg-white"
            gallery={SUBSYSTEM_GALLERY}
            galleryIndex={3}
          />
        </div>
      </section>

      {/* 4-Layer Fail-Safe */}
      <section id="safety" className="scroll-mt-24 space-y-4">
        <h2 className="text-xl font-semibold tracking-tight text-[#111827]">
          4-Layer Fail-Safe Design
        </h2>

        <dl className="divide-y divide-[#E5E7EB] border-y border-[#E5E7EB]">
          {FAIL_SAFE_LAYERS.map((item) => (
            <div key={item.title} className="grid grid-cols-1 gap-1 py-4 sm:grid-cols-3 sm:gap-4">
              <dt className="text-sm font-semibold text-[#111827]">{item.title}</dt>
              <dd className="text-sm leading-relaxed text-[#4B5563] sm:col-span-2">{item.detail}</dd>
            </div>
          ))}
        </dl>
      </section>
    </CaseStudyLayout>
  )
}
