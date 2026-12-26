import { CaseStudyLayout, type TocSection } from '../components/CaseStudyLayout'
import { CadCompareSlider } from '../components/CadCompareSlider'
import { Figure } from '../components/Figure'
import { ModelViewerCard } from '../components/ModelViewerCard'
import type { LightboxImage } from '../context/LightboxContext'

const TOC: TocSection[] = [
  { id: 'overview', label: 'Overview' },
  { id: 'cad-3d', label: '3D Assembly' },
  { id: 'comparison', label: 'CAD vs. Hardware' },
  { id: 'architecture', label: 'Hardware & Control' },
  { id: 'fea', label: 'Structural FEA' },
]

const PROCESS_GALLERY: LightboxImage[] = [
  {
    src: '/hot-embossing/hem-process-sequence.webp',
    alt: 'Physical embossing states A through G and PMMA channel replication schematic',
    caption: 'Embossing process states [A]–[G] illustrating PMMA microfluidic channel replication.',
  },
  {
    src: '/hot-embossing/hem-control-profile.webp',
    alt: 'Synchronized actuator position and force finite state machine profile across states A through G',
    caption:
      'Synchronized actuator position and force FSM profile covering preheat, embossing, stress relaxation, cooling, and demolding.',
  },
]

const FEA_GALLERY: LightboxImage[] = [
  {
    src: '/hot-embossing/hem-fea-cartridge-disp.webp',
    alt: 'Top moving cartridge displacement FEA contour at 3000 N load showing 0.0875 mm maximum',
    caption:
      'Displacement contour for the Top Moving Cartridge at 3000 N (max 0.0875 mm, below the 0.2 mm target).',
  },
  {
    src: '/hot-embossing/hem-fea-cartridge-stress.webp',
    alt: 'Top moving cartridge von Mises stress FEA contour at 3000 N load showing 150.71 MPa maximum',
    caption:
      'von Mises stress contour at 3000 N on Al 6061-T6 (max 150.71 MPa, FoS = 1.83).',
  },
]

const ARCHITECTURE_SPECS = [
  {
    subsystem: 'Power Supply',
    hardware: 'Single 24V industrial DC power rail',
    details:
      'Self-contained single-rail architecture—eliminates external pneumatic, chiller, and vacuum utilities for benchtop portability.',
  },
  {
    subsystem: 'Controller & Firmware',
    hardware: 'Custom 2-layer HEM carrier PCB + ESP32 (FreeRTOS)',
    details:
      'Core 1 isolates deterministic PID heating, force/actuator loops, and FSM sequencing across states [A]–[G]; Core 0 serves live web HMI telemetry.',
  },
  {
    subsystem: 'Z-Axis Actuation',
    hardware: 'DM542 driver + NEMA 17 (5.18:1 planetary) + 12 mm ballscrew',
    details:
      'Planetary reduction + 12 mm diameter, 4 mm lead ballscrew trades speed for high axial force (3 kN) and low backlash at 3.86 µm theoretical step resolution.',
  },
  {
    subsystem: 'Force Feedback',
    hardware: 'Zemic 300 kg S-type load cell + Faraday-shielded HX711',
    details:
      'Faraday-shielded 24-bit load sensing tracks real-time platen force to detect polymer softening and stress relaxation automatically.',
  },
  {
    subsystem: 'Thermal Stage',
    hardware: 'Dual thermistors + LR7843 MOSFETs + 24V 40W cartridge heaters',
    details: 'Closed-loop PID platen heating paired with custom-ducted forced-air cooling for demolding.',
  },
]

export function HotEmbossingPage() {
  return (
    <CaseStudyLayout
      title="Automated Hot Embossing Machine for Polymer Microfluidics"
      category="Mechatronics & Microfluidics"
      subtitle="A self-contained benchtop microfluidic press that replaces heavy industrial utilities and fixed manual timers with closed-loop viscoelastic feedback control."
      credentials="7th Place National Finalist — BRINATHON IRIFair 2026 (Applied Technology & Engineering, BRIN)."
      meta={[
        { label: 'Role', value: 'Undergraduate Researcher & Lead Mechatronics Engineer' },
        { label: 'Faculty Advisor', value: 'Dr. Kushendarsyah Saptaji' },
        { label: 'Timeline', value: 'Jun 2026 – Present' },
        { label: 'BOM Cost', value: '< Rp 9M (~$550)' },
      ]}
      collaborators={[
        {
          name: 'Catherine Kusuma Surya',
          role: 'Mechanical Fabrication & Machining',
        },
      ]}
      toc={TOC}
      nextProject={{
        title: 'Levity: Semi-Active Robotic Arm Support',
        route: '/levity',
      }}
    >
      {/* Overview */}
      <section id="overview" className="scroll-mt-24 space-y-6">
        <h2 className="text-xl font-semibold tracking-tight text-[#111827]">Overview</h2>

        <p className="text-[15px] leading-relaxed text-[#374151]">
          Commercial microfluidic hot embossing presses require hydraulic compressors, chillers, and
          vacuum pumps, and typically depend on trial-and-error recipe timers that waste polymer
          substrates. This portable plug-and-play desktop rig detects polymer softening and stress
          relaxation directly from force and temperature feedback.
        </p>

        <div className="rounded-lg border border-[#E5E7EB] bg-[#F3F4F6]/60 px-4 py-3 text-xs leading-relaxed text-[#4B5563]">
          <span className="font-semibold text-[#111827]">Active Research &amp; IP Note: </span>
          Mechanical design, 3D CAD, structural FEA, control architecture, and live benchtop
          actuation are shown below. Quantitative PMMA embossing results and select experimental
          details are intentionally withheld pending manuscript submission and potential IP filing.
        </div>

        <dl className="grid grid-cols-2 gap-x-6 gap-y-4 border-y border-[#E5E7EB] py-5 sm:grid-cols-4">
          {[
            { label: 'Step Resolution', value: '3.86 µm' },
            { label: 'Load Sensing', value: '300 kg (24-Bit ADC)' },
            { label: 'Max Disp. @ 3 kN', value: '0.0875 mm' },
            { label: 'Safety Factor', value: 'FoS = 1.83' },
          ].map((stat) => (
            <div key={stat.label}>
              <dt className="text-[11px] font-medium text-[#6B7280]">{stat.label}</dt>
              <dd className="mt-1 font-mono text-base font-semibold tabular-nums text-[#111827]">
                {stat.value}
              </dd>
            </div>
          ))}
        </dl>

        <figure className="flex flex-col">
          <div className="aspect-[16/9] w-full overflow-hidden rounded-xl border border-[#E5E7EB] bg-[#F3F4F6]">
            <video
              src="/hot-embossing/hem-cycling-loop.mp4"
              poster="/hot-embossing/hem-cad-assembly.webp"
              autoPlay
              loop
              muted
              playsInline
              preload="metadata"
              aria-label="Automated hot embossing live cycling loop"
              className="h-full w-full object-contain"
            />
          </div>
          <figcaption className="mt-2.5 text-xs leading-relaxed text-[#4B5563]">
            Synchronized 12.7 s benchtop cycling loop showing live ESP32 web HMI telemetry alongside
            platen compression, cooling, and demolding retraction.
          </figcaption>
        </figure>
      </section>

      {/* Promoted Interactive 3D Assembly */}
      <section id="cad-3d" className="scroll-mt-24 space-y-4">
        <h2 className="text-xl font-semibold tracking-tight text-[#111827]">3D Assembly</h2>
        <ModelViewerCard
          src="/hot-embossing/hem.glb"
          poster="/hot-embossing/hem-cad-assembly.webp"
          alt="Interactive 3D assembly of the automated hot embossing machine"
        />
      </section>

      {/* Clean CAD vs Hardware Slider */}
      <section id="comparison" className="scroll-mt-24 space-y-4">
        <h2 className="text-xl font-semibold tracking-tight text-[#111827]">
          CAD vs. Physical Hardware
        </h2>
        <CadCompareSlider
          cadSrc="/hot-embossing/hem-cad-assembly.webp"
          cadAlt="Siemens NX isometric CAD assembly of the hot embossing machine"
          hardwareSrc="/hot-embossing/hem-hardware.webp"
          hardwareAlt="Assembled benchtop hot embossing prototype during experimental validation"
        />
      </section>

      {/* Clean Hardware & Control Spec Table + PCB + Process Images */}
      <section id="architecture" className="scroll-mt-24 space-y-6">
        <h2 className="text-xl font-semibold tracking-tight text-[#111827]">
          Hardware &amp; Control Architecture
        </h2>

        <div className="overflow-x-auto rounded-xl border border-[#E5E7EB] bg-white">
          <table className="w-full min-w-[560px] border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-[#E5E7EB] bg-[#FAFAFA] text-[11px] font-medium text-[#6B7280]">
                <th className="px-4 py-3">Subsystem</th>
                <th className="px-4 py-3">Hardware</th>
                <th className="px-4 py-3">Function</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E5E7EB]">
              {ARCHITECTURE_SPECS.map((row) => (
                <tr key={row.subsystem}>
                  <td className="whitespace-nowrap px-4 py-3 font-semibold text-[#111827]">
                    {row.subsystem}
                  </td>
                  <td className="px-4 py-3 text-[#111827]">{row.hardware}</td>
                  <td className="px-4 py-3 leading-relaxed text-[#4B5563]">{row.details}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <Figure
          src="/hot-embossing/hem-pcb-render.webp"
          alt="KiCad 3D render of custom 2-layer HEM PCB carrier mainboard"
          caption="Custom 2-Layer PCB Mainboard (CAD Render)."
          bgClass="bg-white"
        />

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {PROCESS_GALLERY.map((item, idx) => (
            <Figure
              key={item.src}
              src={item.src}
              alt={item.alt}
              caption={item.caption}
              bgClass="bg-white"
              gallery={PROCESS_GALLERY}
              galleryIndex={idx}
            />
          ))}
        </div>
      </section>

      {/* Structural FEA */}
      <section id="fea" className="scroll-mt-24 space-y-5">
        <h2 className="text-xl font-semibold tracking-tight text-[#111827]">
          Structural FEA (Siemens NX, 3000 N Load)
        </h2>

        <p className="text-sm leading-relaxed text-[#4B5563]">
          Under a <strong className="font-mono text-[#111827]">3000 N</strong> compressive load,
          the Al 6061-T6 Top Moving Cartridge deflects a maximum of{' '}
          <strong className="font-mono text-[#111827]">0.0875 mm</strong> (well under the 0.2 mm
          limit) with a peak von Mises stress of{' '}
          <strong className="font-mono text-[#111827]">150.71 MPa</strong> (
          <strong className="font-mono text-[#0F766E]">FoS = 1.83</strong>).
        </p>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {FEA_GALLERY.map((item, idx) => (
            <Figure
              key={item.src}
              src={item.src}
              alt={item.alt}
              caption={item.caption}
              bgClass="bg-white"
              gallery={FEA_GALLERY}
              galleryIndex={idx}
            />
          ))}
        </div>
      </section>
    </CaseStudyLayout>
  )
}
