import { CaseStudyLayout, type TocSection } from '../components/CaseStudyLayout'
import { Figure } from '../components/Figure'
import { ModelViewerCard } from '../components/ModelViewerCard'
import type { LightboxImage } from '../context/LightboxContext'

const ATTRIBUTION =
  'Adapted from Widjaja et al., IMEC-APCOMS 2026 (Springer LNME, Accepted / In Press).'

const TOC: TocSection[] = [
  { id: 'overview', label: 'Overview' },
  { id: 'cad-3d', label: '3D Assembly' },
  { id: 'architecture', label: 'Architecture' },
  { id: 'fea', label: 'Structural FEA' },
  { id: 'validation', label: 'Validation' },
  { id: 'usability', label: 'Lab Demonstration' },
]

const VALIDATION_GALLERY: LightboxImage[] = [
  {
    src: '/creep-tester/creep-validation-plot-experimental-vs-dogan.webp',
    alt: 'Experimental engineering-stress creep curve compared against Dogan 2022 literature baseline',
    caption:
      'Engineering-stress creep curve compared against Dogan (2022), showing R² = 0.990 agreement, 6.87% secondary creep rate variance, and CV < 4.3% repeatability (n = 5).',
    attribution: ATTRIBUTION,
  },
  {
    src: '/creep-tester/creep-validation-plot-true-stress-fracture.webp',
    alt: 'Dynamic true-stress rupture durability test strain-time curve',
    caption:
      'Continuous dynamic true-stress rupture durability run (49,498 s) tracking polymer necking through fracture.',
    attribution: ATTRIBUTION,
  },
  {
    src: '/creep-tester/creep-validation-plot-true-stress-force.webp',
    alt: 'True-stress closed-loop force tracking error across 49,498 seconds',
    caption:
      'Closed-loop target force tracking held 0.142% average absolute error and 0.595% peak deviation (1.68× tighter than ASTM D2990 ±1%; horizontal axis: logged sample index across the 49,498 s run).',
    attribution: ATTRIBUTION,
  },
]

const FEA_ROWS = [
  {
    component: 'Top Frame',
    role: 'Critical Bottleneck',
    stress: '161.97 MPa',
    deflection: '0.189 mm',
    fos: '1.70',
    critical: true,
  },
  {
    component: 'Top Grip',
    role: 'Load Transfer',
    stress: '85.48 MPa',
    deflection: '0.008 mm',
    fos: '3.23',
    critical: false,
  },
  {
    component: 'Moving Cartridge',
    role: 'Linear Carriage',
    stress: '30.64 MPa',
    deflection: '0.011 mm',
    fos: '9.01',
    critical: false,
  },
]

export function CreepTesterPage() {
  return (
    <CaseStudyLayout
      title="Low-Cost IIoT Constant True-Stress Polymer Creep Tester"
      category="Hardware & Closed-Loop Control"
      subtitle="A sub-$300, IIoT-enabled desktop tensile creep rig that pairs non-contact 4-dot OpenCV optical strain tracking with closed-loop ESP32 PID force control to hold constant true stress through polymer necking."
      credentials="PKM-KC National Grant, PIMNAS 39 Finalist, IMEC-APCOMS 2026 (Springer LNME, Accepted / In Press), 2× DJKI Copyrights."
      meta={[
        { label: 'Role', value: 'Lead Student Researcher & Mechatronics Engineer' },
        { label: 'Faculty Advisor', value: 'Dr. Kushendarsyah Saptaji' },
        { label: 'Timeline', value: 'Dec 2025 – Nov 2026' },
        { label: 'Status', value: 'Validated Prototype (Active in Lab)' },
      ]}
      collaborators={[
        {
          name: 'Catherine Kusuma Surya',
          role: 'Literature Review & Manuscript Editing',
        },
        {
          name: 'Marina Indira Candera',
          role: 'Grant Administration & Presentation Design',
        },
      ]}
      toc={TOC}
      nextProject={{
        title: 'Automated Hot Embossing Machine',
        route: '/hot-embossing',
      }}
    >
      {/* Overview */}
      <section id="overview" className="scroll-mt-24 space-y-6">
        <h2 className="text-xl font-semibold tracking-tight text-[#111827]">Overview</h2>

        <p className="text-[15px] leading-relaxed text-[#374151]">
          Industrial polymer creep testers are prohibitively expensive for university labs and SMEs,
          while low-cost dead-weight educational rigs induce shock loading and cannot maintain
          constant true stress as the specimen cross-section necks. Built around{' '}
          <strong className="font-medium text-[#111827]">ASTM D638</strong> tensile specimen
          geometry, <strong className="font-medium text-[#111827]">ASTM D2990</strong> polymer
          creep testing, and <strong className="font-medium text-[#111827]">ASTM E83</strong>{' '}
          optical extensometer verification, this rig resolves both issues within a sub-$300 BOM
          with integrated IIoT logging.
        </p>

        <dl className="grid grid-cols-2 gap-x-6 gap-y-4 border-y border-[#E5E7EB] py-5 sm:grid-cols-4">
          {[
            { label: 'DIC Spatial Resolution', value: '4.18 µm' },
            { label: 'Empirical Accuracy', value: '1 µm (ASTM E83)' },
            { label: 'Avg. Force Error', value: '0.142%' },
            { label: 'SUS Usability Score', value: '81.5 / 100' },
          ].map((stat) => (
            <div key={stat.label}>
              <dt className="text-[11px] font-medium text-[#6B7280]">{stat.label}</dt>
              <dd className="mt-1 font-mono text-base font-semibold tabular-nums text-[#111827]">
                {stat.value}
              </dd>
            </div>
          ))}
        </dl>

        {/* Balanced Media Grid: Equal-Height Portrait Photo Left + Two Stacked 16:9 Videos Right */}
        <div className="grid grid-cols-1 items-start gap-6 md:grid-cols-2">
          <div>
            <Figure
              src="/creep-tester/creep-rig-hero.webp"
              alt="Front three-quarter studio photograph of the polymer creep testing frame"
              caption="Assembled constant true-stress polymer creep testing frame shown in full vertical elevation."
              aspectClass="aspect-[2/3]"
              bgClass="bg-[#E5E7EB]"
            />
          </div>

          <div className="flex flex-col gap-5">
            <figure className="flex flex-col">
              <div className="aspect-video w-full overflow-hidden rounded-xl border border-[#E5E7EB] bg-[#111318]">
                <video
                  src="/creep-tester/creep-cartridge-loop.mp4"
                  autoPlay
                  loop
                  muted
                  playsInline
                  preload="metadata"
                  aria-label="Creep tester moving cartridge actuation loop"
                  className="h-full w-full object-cover"
                />
              </div>
              <figcaption className="mt-2 text-xs leading-relaxed text-[#4B5563]">
                Lead-screw cartridge actuation loop demonstrating smooth tensile loading without shock.
              </figcaption>
            </figure>

            <figure className="flex flex-col">
              <div className="aspect-video w-full overflow-hidden rounded-xl border border-[#E5E7EB] bg-[#111318]">
                <video
                  src="/creep-tester/creep-dic-telemetry-demo.mp4"
                  autoPlay
                  loop
                  muted
                  playsInline
                  preload="metadata"
                  aria-label="Python OpenCV 4-dot DIC extensometer and live Google Sheets telemetry demo"
                  className="h-full w-full object-cover"
                />
              </div>
              <figcaption className="mt-2 text-xs leading-relaxed text-[#4B5563]">
                Live Python/OpenCV 4-dot DIC optical strain tracking feeding real-time Google Sheets
                telemetry.
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* Autoloading Three.js Shaded-with-Edges 3D Assembly */}
      <section id="cad-3d" className="scroll-mt-24 space-y-4">
        <h2 className="text-xl font-semibold tracking-tight text-[#111827]">3D Assembly</h2>
        <ModelViewerCard
          src="/creep-tester/creep-tester.glb"
          alt="Interactive 3D assembly of the Low-Cost IIoT Constant True-Stress Polymer Creep Tester"
        />
      </section>

      {/* Architecture */}
      <section id="architecture" className="scroll-mt-24 space-y-6">
        <h2 className="text-xl font-semibold tracking-tight text-[#111827]">
          Hardware, Optical Metrology &amp; Control
        </h2>

        <dl className="divide-y divide-[#E5E7EB] border-y border-[#E5E7EB]">
          <div className="py-4">
            <dt className="text-sm font-semibold text-[#111827]">Frame, Drivetrain &amp; PCB</dt>
            <dd className="mt-1 text-sm leading-relaxed text-[#4B5563]">
              Sub-$300 BOM electromechanical tensile frame built from aluminum extrusion and
              CNC-milled Al 6061-T6 components, driven by a lead-screw stepper drivetrain and 200 kg
              S-type load cell. A custom 2-layer <code className="font-mono">TrueStress</code> PCB
              consolidates the ESP32D, Faraday-shielded HX711 24-bit ADC, TMC2209 stepper driver,
              and 24V industrial PSU.
            </dd>
          </div>
          <div className="py-4">
            <dt className="text-sm font-semibold text-[#111827]">Non-Contact Optical Extensometer</dt>
            <dd className="mt-1 text-sm leading-relaxed text-[#4B5563]">
              Python/OpenCV 4-dot Digital Image Correlation (DIC) running on an Arducam IMX708 with
              sub-pixel interpolation and lens distortion calibration achieves{' '}
              <span className="font-mono font-medium text-[#111827]">4.18 µm</span> spatial
              resolution and <span className="font-mono font-medium text-[#111827]">1 µm</span>{' '}
              empirical accuracy (ASTM E83).
            </dd>
          </div>
          <div className="py-4">
            <dt className="text-sm font-semibold text-[#111827]">Closed-Loop Control &amp; Telemetry</dt>
            <dd className="mt-1 text-sm leading-relaxed text-[#4B5563]">
              Live transverse strain updates the instantaneous cross-sectional area over UART so the
              ESP32 PID force loop holds constant true stress through necking, while asynchronous
              cloud logging streams test data to Google Sheets.
            </dd>
          </div>
        </dl>

        <Figure
          src="/creep-tester/creep-pcb-physical.webp"
          alt="Soldered custom 2-layer TrueStress PCB inside enclosure with 24V industrial power supply"
          caption="Soldered custom 2-layer TrueStress PCB housing the ESP32D, Faraday-shielded HX711, TMC2209 driver, and 24V industrial power supply."
          aspectClass="aspect-[4/3]"
          bgClass="bg-[#F3F4F6]"
        />
      </section>

      {/* Structural FEA */}
      <section id="fea" className="scroll-mt-24 space-y-5">
        <h2 className="text-xl font-semibold tracking-tight text-[#111827]">
          Structural FEA (Siemens NX / Nastran, 2000 N)
        </h2>

        <p className="text-sm leading-relaxed text-[#4B5563]">
          Static analysis verified all load-bearing aluminum components at{' '}
          <span className="font-mono text-[#111827]">2000 N</span> maximum tensile load against a{' '}
          <span className="font-mono text-[#111827]">&lt; 0.2 mm</span> deflection limit.
        </p>

        <div className="overflow-x-auto rounded-xl border border-[#E5E7EB] bg-white">
          <table className="w-full min-w-[540px] border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-[#E5E7EB] bg-[#FAFAFA] text-[11px] font-medium text-[#6B7280]">
                <th className="px-4 py-3">Component</th>
                <th className="px-4 py-3">Role</th>
                <th className="px-4 py-3 text-right">Max von Mises</th>
                <th className="px-4 py-3 text-right">Max Deflection</th>
                <th className="px-4 py-3 text-right">Safety Factor</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E5E7EB]">
              {FEA_ROWS.map((row) => (
                <tr key={row.component} className={row.critical ? 'bg-[#F0FDFA]/40' : 'bg-white'}>
                  <td className="px-4 py-3 font-semibold text-[#111827]">{row.component}</td>
                  <td className="px-4 py-3 text-[#4B5563]">{row.role}</td>
                  <td className="px-4 py-3 text-right font-mono tabular-nums text-[#111827]">
                    {row.stress}
                  </td>
                  <td className="px-4 py-3 text-right font-mono tabular-nums text-[#111827]">
                    {row.deflection}
                  </td>
                  <td className="px-4 py-3 text-right font-mono font-semibold tabular-nums text-[#0F766E]">
                    FoS = {row.fos}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <Figure
          src="/creep-tester/creep-fea-topframe.webp"
          alt="Paired von Mises stress and displacement FEA contour plots for the top frame under 2000 N load"
          caption="Paired von Mises stress (161.97 MPa max) and displacement (0.189 mm max) contours for the Top Frame at 2000 N."
          bgClass="bg-white"
        />
      </section>

      {/* Validation */}
      <section id="validation" className="scroll-mt-24 space-y-5">
        <h2 className="text-xl font-semibold tracking-tight text-[#111827]">
          Experimental Validation
        </h2>

        <ul className="space-y-2 text-sm leading-relaxed text-[#374151]">
          <li>
            • Matched the published engineering-stress baseline (Dogan, 2022) with{' '}
            <strong className="font-mono text-[#111827]">R² = 0.990</strong>,{' '}
            <strong className="font-mono text-[#111827]">6.87%</strong> secondary creep rate
            variance, and <strong className="font-mono text-[#111827]">CV &lt; 4.3%</strong> (n = 5).
          </li>
          <li>
            • Held target true-stress force over a{' '}
            <strong className="font-mono text-[#111827]">49,498 s</strong> continuous rupture run
            within <strong className="font-mono text-[#111827]">0.142%</strong> average absolute
            error (<strong className="font-mono text-[#111827]">0.595%</strong> peak — 1.68× tighter
            than ASTM D2990 ±1%).
          </li>
        </ul>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {VALIDATION_GALLERY.map((item, idx) => (
            <div key={item.src} className={idx === 0 ? 'md:col-span-2' : ''}>
              <Figure
                src={item.src}
                alt={item.alt}
                caption={item.caption}
                attribution={item.attribution}
                bgClass="bg-white"
                gallery={VALIDATION_GALLERY}
                galleryIndex={idx}
              />
            </div>
          ))}
        </div>
      </section>

      {/* Usability & Lab Demonstration */}
      <section id="usability" className="scroll-mt-24 space-y-4">
        <h2 className="text-xl font-semibold tracking-tight text-[#111827]">
          Usability &amp; Lab Demonstration
        </h2>

        <p className="text-sm leading-relaxed text-[#4B5563]">
          Validated through a hands-on lab demonstration with Mechanical Engineering undergraduates,
          earning a System Usability Scale (SUS) score of{' '}
          <strong className="font-mono text-[#111827]">81.5</strong> (Excellent).
        </p>

        <Figure
          src="/creep-tester/creep-workshop-demo.webp"
          alt="Hands-on laboratory demonstration of the polymer creep tester with undergraduate students"
          caption="Undergraduate students testing and operating the polymer creep rig during the usability demonstration."
          fit="cover"
          aspectClass="aspect-[4/3]"
          bgClass="bg-[#F3F4F6]"
        />
      </section>
    </CaseStudyLayout>
  )
}
