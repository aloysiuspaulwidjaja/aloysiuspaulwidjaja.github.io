import { CaseStudyLayout, type TocSection } from '../components/CaseStudyLayout'
import { Figure } from '../components/Figure'
import type { LightboxImage } from '../context/LightboxContext'

const TOC: TocSection[] = [
  { id: 'overview', label: 'Overview' },
  { id: 'verification', label: 'Verification Results' },
  { id: 'materials', label: 'Materials & Pareto' },
  { id: 'structural', label: 'Structural FEA' },
  { id: 'thermal', label: 'Thermal Runaway' },
]

const BATTERY_GALLERY: LightboxImage[] = [
  {
    src: '/ev-battery-fea/battery-cad-cutaway.webp',
    alt: 'EV battery casing exterior and yellow 12 mm silica aerogel section cutaway',
    caption:
      'Zonal hybrid casing pairing an Al 6061-T6 lower tray with a 12 mm silica aerogel insulated upper hood (170 × 230 × 320 mm).',
  },
  {
    src: '/ev-battery-fea/battery-ashby-pareto.webp',
    alt: '10,000-run Monte Carlo Pareto trade-off chart showing unit cost and embodied CO2 versus mass',
    caption:
      '10,000-run Monte Carlo Pareto trade-off comparing unit cost and embodied CO₂ against enclosure mass (70% recycled Al lowers footprint to 13.9 kg CO₂-eq).',
  },
  {
    src: '/ev-battery-fea/battery-fea-structural.webp',
    alt: 'Simcenter Nastran 1 m drop deflection and von Mises stress contours',
    caption:
      'Simcenter Nastran 1 m drop impact showing 2.389 mm max deflection and 139.70 MPa von Mises stress (SF = 1.98).',
  },
  {
    src: '/ev-battery-fea/battery-fea-thermal.webp',
    alt: 'Simcenter Nastran 290 second thermal runaway 3D cutaway',
    caption:
      'Simcenter Nastran 290 s snapshot during the 300 s (5-min) 700 °C thermal runaway simulation cutaway isolating internal heat flux.',
  },
  {
    src: '/ev-battery-fea/battery-thermal-curve.webp',
    alt: '1D 300 second thermal runaway curve comparing bare Al, GF-PA66, and 5/10/12 mm aerogel against 70 C limit',
    caption:
      '1D 300 s thermal runaway curves comparing bare aluminum, GF-PA66, and 5 / 10 / 12 mm aerogel against the 70 °C outer-wall limit.',
  },
]

const VERIFICATION_ROWS = [
  {
    loadCase: '5g Road Vibration',
    solver: 'Simcenter Nastran (Static)',
    primaryMetric: '0.910 mm disp. (≤ 1.00 mm)',
    secondaryMetric: '32.62 MPa von Mises',
    outcome: 'PASS',
  },
  {
    loadCase: '28g Crash Shock',
    solver: 'Simcenter Nastran (Static)',
    primaryMetric: '182.7 MPa von Mises',
    secondaryMetric: 'SF = 1.51',
    outcome: 'PASS',
  },
  {
    loadCase: '1 m Drop Impact',
    solver: 'Simcenter Nastran (Static)',
    primaryMetric: '139.70 MPa · 2.389 mm',
    secondaryMetric: 'SF = 1.98',
    outcome: 'PASS',
  },
  {
    loadCase: '85 W Passive Cooling',
    solver: 'Thermal FEA',
    primaryMetric: '85 W steady rejection',
    secondaryMetric: 'Passive conduction/conv.',
    outcome: 'VERIFIED',
  },
  {
    loadCase: '700 °C Runaway (5 min)',
    solver: 'Thermal FEA vs. 1D Model',
    primaryMetric: '58.26 °C outer wall (FEA)',
    secondaryMetric: '57.8 °C 1D (0.80% agreement)',
    outcome: 'PASS (< 70 °C)',
  },
]

export function EvBatteryFeaPage() {
  return (
    <CaseStudyLayout
      title="Hand-Swappable EV Battery Enclosure"
      category="Multi-Physics FEA & Materials"
      subtitle="A 2.38 kg zonal hybrid Al 6061-T6 and 12 mm silica aerogel casing (72 V, 2.0 kWh) screened with Monte Carlo Pareto optimization and verified for shock, vibration, and thermal runaway."
      meta={[
        { label: 'Role', value: 'Co-Lead Mechanical Engineer' },
        { label: 'Timeline', value: 'Nov 2026 – Dec 2026' },
        { label: 'Status', value: 'Simulation & Materials Study' },
        { label: 'Pack / Mass', value: '72 V · 2.0 kWh · 2.38 kg ($37.50 est.)' },
      ]}
      collaborators={[
        {
          name: 'Catherine Kusuma Surya',
          role: 'Co-Lead Mechanical Engineer (Ashby Material Screening & Analytical Modeling)',
        },
      ]}
      toc={TOC}
      nextProject={{
        title: 'IMechE Embedded Systems Workshop',
        route: '/imeche-how',
      }}
    >
      {/* Overview */}
      <section id="overview" className="scroll-mt-24 space-y-6">
        <h2 className="text-xl font-semibold tracking-tight text-[#111827]">Overview</h2>

        <p className="text-[15px] leading-relaxed text-[#374151]">
          Designed a <strong className="font-mono text-[#111827]">2.38 kg</strong> (
          <strong className="font-mono text-[#111827]">$37.50</strong> estimated unit cost) zonal
          hybrid Al 6061-T6 and 12 mm silica aerogel battery enclosure (
          <span className="font-mono text-[#111827]">72 V</span>,{' '}
          <span className="font-mono text-[#111827]">2.0 kWh</span>,{' '}
          <span className="font-mono text-[#111827]">170 × 230 × 320 mm</span>) using
          multi-objective Ashby screening and a 10,000-run Monte Carlo Pareto study. Specifying 70%
          recycled aluminum reduces embodied CO₂ by ~49% to{' '}
          <strong className="font-mono text-[#111827]">13.9 kg CO₂-eq</strong>.
        </p>

        <Figure
          src={BATTERY_GALLERY[0].src}
          alt={BATTERY_GALLERY[0].alt}
          caption={BATTERY_GALLERY[0].caption}
          bgClass="bg-white"
          gallery={BATTERY_GALLERY}
          galleryIndex={0}
        />
      </section>

      {/* Verification Matrix */}
      <section id="verification" className="scroll-mt-24 space-y-4">
        <h2 className="text-xl font-semibold tracking-tight text-[#111827]">
          Multi-Physics Verification Results
        </h2>

        <p className="text-xs leading-relaxed text-[#4B5563]">
          The 5g vibration, 28g crash, and 1 m drop load cases were evaluated using quasi-static
          equivalent-G loads in Simcenter Nastran (<span className="font-mono text-[#111827]">SOL 101</span>).
        </p>

        <div className="overflow-x-auto rounded-xl border border-[#E5E7EB] bg-white">
          <table className="w-full min-w-[640px] border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-[#E5E7EB] bg-[#FAFAFA] text-[11px] font-medium text-[#6B7280]">
                <th className="px-4 py-3">Load Case</th>
                <th className="px-4 py-3">Method / Solver</th>
                <th className="px-4 py-3">Primary Result</th>
                <th className="px-4 py-3">Margin / Correlation</th>
                <th className="px-4 py-3 text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E5E7EB]">
              {VERIFICATION_ROWS.map((row) => (
                <tr key={row.loadCase}>
                  <td className="px-4 py-3 font-semibold text-[#111827]">{row.loadCase}</td>
                  <td className="px-4 py-3 text-[#4B5563]">{row.solver}</td>
                  <td className="px-4 py-3 font-mono tabular-nums text-[#111827]">
                    {row.primaryMetric}
                  </td>
                  <td className="px-4 py-3 font-mono tabular-nums text-[#374151]">
                    {row.secondaryMetric}
                  </td>
                  <td className="px-4 py-3 text-right">
                    <span className="inline-block whitespace-nowrap font-mono text-[11px] font-semibold text-[#0F766E]">
                      {row.outcome}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Materials & Pareto */}
      <section id="materials" className="scroll-mt-24 space-y-4">
        <h2 className="text-xl font-semibold tracking-tight text-[#111827]">
          Materials Screening &amp; Pareto Trade-Off
        </h2>

        <Figure
          src={BATTERY_GALLERY[1].src}
          alt={BATTERY_GALLERY[1].alt}
          caption={BATTERY_GALLERY[1].caption}
          bgClass="bg-white"
          gallery={BATTERY_GALLERY}
          galleryIndex={1}
        />
      </section>

      {/* Structural FEA */}
      <section id="structural" className="scroll-mt-24 space-y-4">
        <h2 className="text-xl font-semibold tracking-tight text-[#111827]">
          Structural FEA — 1 m Drop Impact
        </h2>

        <Figure
          src={BATTERY_GALLERY[2].src}
          alt={BATTERY_GALLERY[2].alt}
          caption={BATTERY_GALLERY[2].caption}
          bgClass="bg-white"
          gallery={BATTERY_GALLERY}
          galleryIndex={2}
        />
      </section>

      {/* Thermal Runaway */}
      <section id="thermal" className="scroll-mt-24 space-y-5">
        <h2 className="text-xl font-semibold tracking-tight text-[#111827]">
          Thermal Runaway Containment (700 °C, 5 min)
        </h2>

        <p className="text-sm leading-relaxed text-[#4B5563]">
          With a 12 mm silica aerogel blanket inside the upper hood, Simcenter Nastran predicts a
          peak outer-wall temperature of <strong className="font-mono text-[#111827]">58.26 °C</strong>{' '}
          during a 700 °C runaway event—well below the 70 °C safety threshold and within{' '}
          <strong className="font-mono text-[#111827]">0.80% agreement</strong> of the independent
          1D analytical thermal model (<strong className="font-mono text-[#111827]">57.8 °C</strong>).
        </p>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <Figure
            src={BATTERY_GALLERY[3].src}
            alt={BATTERY_GALLERY[3].alt}
            caption={BATTERY_GALLERY[3].caption}
            bgClass="bg-white"
            gallery={BATTERY_GALLERY}
            galleryIndex={3}
          />
          <Figure
            src={BATTERY_GALLERY[4].src}
            alt={BATTERY_GALLERY[4].alt}
            caption={BATTERY_GALLERY[4].caption}
            bgClass="bg-white"
            gallery={BATTERY_GALLERY}
            galleryIndex={4}
          />
        </div>
      </section>
    </CaseStudyLayout>
  )
}
