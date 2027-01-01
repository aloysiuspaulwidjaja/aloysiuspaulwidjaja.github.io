import { ExternalLink } from 'lucide-react'
import { CaseStudyLayout, type TocSection } from '../components/CaseStudyLayout'
import { Figure } from '../components/Figure'
import type { LightboxImage } from '../context/LightboxContext'

const GITHUB_URL = 'https://github.com/aloysiuspaulwidjaja/flake-metrology'

const TOC: TocSection[] = [
  { id: 'overview', label: 'Overview' },
  { id: 'demo', label: 'Demo & Outputs' },
  { id: 'architecture', label: 'System Architecture' },
  { id: 'benchmarks', label: 'Benchmarks & Ablations' },
  { id: 'rigor', label: 'Rigor & Limitations' },
]

const FLAKE_GALLERY: LightboxImage[] = [
  {
    src: '/flake-metrology/flake-hero-finder.webp',
    alt: '3-Zoom Constellation Finder Card for a verified monolayer graphene candidate',
    caption:
      '3-Zoom Constellation Finder Card for a verified monolayer graphene candidate: 12.75 × 6.75 µm inscribed beam, 9.50 µm Corbino disk, 13.3 µm bulk-graphite clearance, and K = 3 bulk landmarks (Usability 90.0 / 100, SPEC PASS at nominal 0.25 µm/px).',
  },
  {
    src: '/flake-metrology/flake-html-report.webp',
    alt: 'Offline self-contained HTML chip report with executive KPIs, ranked Raman/AFM queue, and Finder Cards',
    caption:
      'Offline self-contained HTML chip report (zero external CDNs) with executive KPIs, ranked Raman/AFM queue, and embedded Finder Cards.',
  },
  {
    src: '/flake-metrology/flake-architecture.webp',
    alt: 'End-to-end material-agnostic 6-stage pipeline architecture diagram from Layer 0 to Layer 5',
    caption:
      'End-to-end material-agnostic pipeline from motorized-stage bright-field tiles (Layer 0) through optical preflight, pluggable detectors, terrace decomposition, inscribed metrology/relocalization, and offline reporting (Layers 1–5).',
  },
  {
    src: '/flake-metrology/flake-detector-pareto.webp',
    alt: 'Accuracy-vs-latency Pareto frontier on Real_GrapheneH/test and cross-setup generalization',
    caption:
      'Accuracy-vs-latency Pareto frontier on Real_GrapheneH/test and leakage-free cross-setup generalization across deduplicated M and L splits.',
  },
  {
    src: '/flake-metrology/flake-domain-shift-hbn.webp',
    alt: 'Layer 1 flat-field normalization ablation and zero-code transfer to Real_hBN_Thin',
    caption:
      'Layer 1 quadratic flat-field normalization ablation (+15.6 pts 1L Dice on cross-microscope U-Net H→L transfer) and zero-code transfer to Real_hBN_Thin preserving negative signed Blue contrast (86/108 usable thin-hBN flakes).',
  },
  {
    src: '/flake-metrology/flake-terrace-ablation.webp',
    alt: 'Layer 2B bimodal terrace decomposition ablation comparing OFF versus ON',
    caption:
      'Layer 2B bimodal terrace decomposition (OFF vs. ON): cuts 1L→2L+ terrace bleed by 61.2% on MaskTerial (GT purity 84.0% → 89.4%) and 79.3% on U-Net (GT purity 39.8% → 78.0%).',
  },
  {
    src: '/flake-metrology/flake-layer3a-geometry.webp',
    alt: 'Top-6 real monolayer candidates from Layer 3A metrology with inscribed beams and Corbino disks',
    caption:
      'Top-6 real monolayer candidates from Layer 3A metrology showing clean contours, maximum inscribed beams, exact Corbino disks, and bulk-graphite clearance vectors.',
  },
  {
    src: '/flake-metrology/flake-yield-and-queue.webp',
    alt: 'Bootstrap 95% CI cross-setup monolayer yield and active Raman/AFM verification queue',
    caption:
      'Bootstrap 95% CI cross-setup monolayer yield and active Raman/AFM verification queue (100% Precision@5/10/15; Hybrid Active reaches 17/20 usable flakes, saving +100.7 min vs. random scanning).',
  },
]

const ARCHITECTURE_ROWS = [
  {
    layer: 'Layer 0',
    responsibility:
      'Material-agnostic MicroscopeAdapter contract & duplicate-audited manifests',
    metric: '611 MD5 dupes excluded (H↔M)',
  },
  {
    layer: 'Layer 1',
    responsibility:
      '2D quadratic flat-field norm, signed float32 contrast (preserves negative hBN C_B), focus & saturation QC',
    metric: '+15.6 pts 1L Dice (U-Net H→L)',
  },
  {
    layer: 'Layer 2A',
    responsibility:
      'Unified BaseDetector (MaskTerial GPU, U-Net AMP GPU, U-Net ONNX CPU, 2DMatGMM CPU)',
    metric: '0.874 1L Dice (GPU) · 0 MB VRAM (ONNX CPU)',
  },
  {
    layer: 'Layer 2B',
    responsibility:
      'Speck filter (≥50 px), bimodal 1L/2L+ GMM optical split, Mahalanobis gate & cleanliness score',
    metric: '−61.2% to −79.3% 1L→2L+ terrace bleed',
  },
  {
    layer: 'Layer 3A/3B',
    responsibility:
      'Overlap-aware stitcher, exact Corbino disk & Numba rotated beam, bulk clearance, K ≥ 3 Kabsch Finder Cards',
    metric: '0.00% seam err · 12/12 K=3 reloc (0.083 µm)',
  },
  {
    layer: 'Layer 4/5',
    responsibility:
      'Bootstrap 95% CI yield stats, active Raman/AFM queue, offline HTML chip report & Streamlit UI',
    metric: '100% Prec@5/10/15 · 0 external CDNs',
  },
]

const DETECTOR_ROWS = [
  {
    detector: 'MaskTerial (GPU, RTX 3050, n=480)',
    iou: '0.776',
    dice: '0.874',
    latency: '1,041 ms/tile',
    vram: '5,773 MB',
  },
  {
    detector: 'U-Net GPU AMP (RTX 3050, n=480)',
    iou: '0.413',
    dice: '0.585',
    latency: '250 ms/tile',
    vram: '993 MB',
  },
  {
    detector: 'U-Net ONNX (CPU ORT, n=100 strat.)',
    iou: '0.437',
    dice: '0.608',
    latency: '1,227 ms/tile',
    vram: '0 MB',
  },
  {
    detector: '2DMatGMM (CPU, n=480)',
    iou: '0.334',
    dice: '0.501',
    latency: '823 ms/tile',
    vram: '0 MB',
  },
]

export function FlakeMetrologyPage() {
  return (
    <CaseStudyLayout
      title="Flake-Metrology: Machine Learning Optical Metrology for 2D Materials"
      category="Machine Learning & Optical Metrology"
      subtitle="An automated bright-field microscope vision pipeline that screens atomically thin 2D-material flakes, measures usable device geometry, and generates marker-free relocation maps."
      meta={[
        { label: 'Timeline', value: 'Dec 2026 – Jan 2027' },
        { label: 'Scope', value: 'Solo Project' },
        { label: 'Release', value: 'v1.0.0 (MIT)' },
      ]}
      headerAction={
        <a
          href={GITHUB_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-lg bg-[#111827] px-4 py-2 text-xs font-medium text-white transition-colors duration-150 hover:bg-[#1F2937]"
        >
          <span>View on GitHub</span>
          <ExternalLink className="h-3.5 w-3.5" />
        </a>
      }
      toc={TOC}
      nextProject={{
        title: 'Hand-Swappable EV Battery Enclosure',
        route: '/ev-battery-fea',
      }}
    >
      {/* Section 1 — Overview & Cleanroom Problem */}
      <section id="overview" className="scroll-mt-24 space-y-6">
        <h2 className="text-xl font-semibold tracking-tight text-[#111827]">
          Overview &amp; Cleanroom Problem
        </h2>

        <p className="text-[15px] leading-relaxed text-[#374151]">
          Exfoliated 2D materials—such as monolayer (1L) graphene and hexagonal boron nitride
          (hBN)—yield scattered atomically thin regions across large SiO₂/Si chips under uneven
          bright-field illumination. Researchers often spend hours hunting for flakes that are free
          of attached thicker layers (multilayer terrace overlap), large enough for lithography, and
          relocatable on Raman or AFM stations. Flake-Metrology automates that end-to-end screening
          workflow from raw microscope tiles to ranked, fabrication-ready candidates.
        </p>

        <ul className="space-y-3 text-sm leading-relaxed text-[#374151]">
          <li>
            • <strong className="font-semibold text-[#111827]">Automated Flake Search &amp; Layer Triage:</strong>{' '}
            Corrects uneven microscope lighting and segments monolayer (1L) and few-layer graphene
            and hBN using pluggable ML models on either a 6 GB laptop GPU or pure CPU (
            <span className="font-mono text-[#111827]">0 MB VRAM</span>).
          </li>
          <li>
            • <strong className="font-semibold text-[#111827]">Device-Ready Geometry, Not Just Masks:</strong>{' '}
            Separates attached multilayer terrace overlap from clean monolayers and computes the
            largest usable suspended-beam rectangle, circular Corbino test geometry, and
            bulk-graphite clearance for lithography.
          </li>
          <li>
            • <strong className="font-semibold text-[#111827]">Marker-Free Navigation &amp; Raman/AFM Triage:</strong>{' '}
            Generates printable 3-zoom Constellation Finder Cards using nearby bulk flakes as
            landmarks (<span className="font-mono text-[#111827]">K ≥ 3</span>) and ranks which
            candidates to verify first on Raman/AFM.
          </li>
        </ul>

        <Figure
          src={FLAKE_GALLERY[0].src}
          alt={FLAKE_GALLERY[0].alt}
          caption={FLAKE_GALLERY[0].caption}
          naturalHeight
          bgClass="bg-white"
          gallery={FLAKE_GALLERY}
          galleryIndex={0}
        />
      </section>

      {/* Section 2 — Interactive Demo & Cleanroom Outputs */}
      <section id="demo" className="scroll-mt-24 space-y-6">
        <h2 className="text-xl font-semibold tracking-tight text-[#111827]">
          Interactive Demo &amp; Cleanroom Outputs
        </h2>

        <figure className="flex flex-col">
          <div className="aspect-video w-full overflow-hidden rounded-xl border border-[#E5E7EB] bg-[#111318]">
            <video
              src="/flake-metrology/flake-demo.mp4"
              autoPlay
              loop
              muted
              playsInline
              preload="metadata"
              aria-label="Interactive Streamlit cleanroom inspector demo"
              className="h-full w-full object-cover"
            />
          </div>
          <figcaption className="mt-2.5 text-xs leading-relaxed text-[#4B5563]">
            Interactive Streamlit cleanroom inspector switching detectors, Layer 1/2B controls, and
            DeviceSpec thresholds.
          </figcaption>
        </figure>

        <Figure
          src={FLAKE_GALLERY[1].src}
          alt={FLAKE_GALLERY[1].alt}
          caption={FLAKE_GALLERY[1].caption}
          naturalHeight
          bgClass="bg-white"
          gallery={FLAKE_GALLERY}
          galleryIndex={1}
        />
      </section>

      {/* Section 3 — 6-Stage System Architecture */}
      <section id="architecture" className="scroll-mt-24 space-y-6">
        <h2 className="text-xl font-semibold tracking-tight text-[#111827]">
          6-Stage System Architecture
        </h2>

        <Figure
          src={FLAKE_GALLERY[2].src}
          alt={FLAKE_GALLERY[2].alt}
          caption={FLAKE_GALLERY[2].caption}
          naturalHeight
          bgClass="bg-white"
          gallery={FLAKE_GALLERY}
          galleryIndex={2}
        />

        <div className="overflow-x-auto rounded-xl border border-[#E5E7EB] bg-white">
          <table className="w-full border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-[#E5E7EB] bg-[#FAFAFA] text-[11px] font-medium text-[#6B7280]">
                <th className="whitespace-nowrap px-4 py-3">Layer</th>
                <th className="px-4 py-3">Responsibility</th>
                <th className="px-4 py-3 text-left">Verified Metric</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E5E7EB]">
              {ARCHITECTURE_ROWS.map((row) => (
                <tr key={row.layer}>
                  <td className="whitespace-nowrap px-4 py-3 align-top font-semibold text-[#111827]">
                    {row.layer}
                  </td>
                  <td className="px-4 py-3 align-top leading-relaxed text-[#4B5563]">
                    {row.responsibility}
                  </td>
                  <td className="px-4 py-3 align-top text-left font-mono tabular-nums text-[#111827]">
                    {row.metric}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Section 4 — Verified Benchmarks & Ablations */}
      <section id="benchmarks" className="scroll-mt-24 space-y-8">
        <div className="space-y-4">
          <h2 className="text-xl font-semibold tracking-tight text-[#111827]">
            Verified Benchmarks &amp; Ablations
          </h2>

          <p className="text-sm leading-relaxed text-[#374151]">
            Across 851 duplicate-audited graphene test tiles, MaskTerial reaches 0.874 monolayer
            Dice in-domain (n = 480) and 0.816–0.868 across unseen microscope setups with flat-field
            normalization, while a separate U-Net ONNX Runtime path runs on standard CPUs with 0 MB
            VRAM. Terrace post-processing cuts multilayer terrace bleed by 61%–79%, and 3-landmark
            constellation maps relocate target flakes with 0.083 µm mean error (0.228 µm max) at
            nominal scale in synthetic stress tests without lithographic chip markers.
          </p>

          <p className="text-xs font-medium text-[#4B5563]">
            <span className="font-mono text-[#111827]">GrapheneH/test</span> Detector Pareto
            Frontier
          </p>

          <div className="overflow-x-auto rounded-xl border border-[#E5E7EB] bg-white">
            <table className="w-full border-collapse text-left text-xs">
              <thead>
                <tr className="border-b border-[#E5E7EB] bg-[#FAFAFA] text-[11px] font-medium text-[#6B7280]">
                  <th className="px-4 py-3">Detector</th>
                  <th className="px-4 py-3 text-right">1L IoU</th>
                  <th className="px-4 py-3 text-right">1L Dice</th>
                  <th className="px-4 py-3 text-right">Latency</th>
                  <th className="px-4 py-3 text-right">Peak VRAM</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E5E7EB]">
                {DETECTOR_ROWS.map((row) => (
                  <tr key={row.detector}>
                    <td className="px-4 py-3 font-semibold text-[#111827]">{row.detector}</td>
                    <td className="px-4 py-3 text-right font-mono tabular-nums text-[#111827]">
                      {row.iou}
                    </td>
                    <td className="px-4 py-3 text-right font-mono font-semibold tabular-nums text-[#0F766E]">
                      {row.dice}
                    </td>
                    <td className="px-4 py-3 text-right font-mono tabular-nums text-[#111827]">
                      {row.latency}
                    </td>
                    <td className="px-4 py-3 text-right font-mono tabular-nums text-[#111827]">
                      {row.vram}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="text-xs leading-relaxed text-[#6B7280]">
            ONNX vs. PyTorch CPU FP32 numerical parity:{' '}
            <span className="font-mono text-[#4B5563]">max_abs_logit_diff = 1.030e-04</span>,{' '}
            <span className="font-mono text-[#4B5563]">100.000%</span> mask agreement. Full
            cross-setup and hBN tables (Tables A–C) available on GitHub.
          </p>
        </div>

        {/* Stacked Full-Width Figure Gallery */}
        <div className="space-y-8">
          <Figure
            src={FLAKE_GALLERY[3].src}
            alt={FLAKE_GALLERY[3].alt}
            caption={FLAKE_GALLERY[3].caption}
            naturalHeight
            bgClass="bg-white"
            gallery={FLAKE_GALLERY}
            galleryIndex={3}
          />
          <Figure
            src={FLAKE_GALLERY[4].src}
            alt={FLAKE_GALLERY[4].alt}
            caption={FLAKE_GALLERY[4].caption}
            naturalHeight
            bgClass="bg-white"
            gallery={FLAKE_GALLERY}
            galleryIndex={4}
          />
          <div className="mx-auto max-w-4xl">
            <Figure
              src={FLAKE_GALLERY[5].src}
              alt={FLAKE_GALLERY[5].alt}
              caption={FLAKE_GALLERY[5].caption}
              naturalHeight
              bgClass="bg-white"
              gallery={FLAKE_GALLERY}
              galleryIndex={5}
            />
          </div>
          <Figure
            src={FLAKE_GALLERY[6].src}
            alt={FLAKE_GALLERY[6].alt}
            caption={FLAKE_GALLERY[6].caption}
            naturalHeight
            bgClass="bg-white"
            gallery={FLAKE_GALLERY}
            galleryIndex={6}
          />
          <Figure
            src={FLAKE_GALLERY[7].src}
            alt={FLAKE_GALLERY[7].alt}
            caption={FLAKE_GALLERY[7].caption}
            naturalHeight
            bgClass="bg-white"
            gallery={FLAKE_GALLERY}
            galleryIndex={7}
          />
        </div>
      </section>

      {/* Section 5 — Engineering Rigor & Honest Limitations */}
      <section id="rigor" className="scroll-mt-24 space-y-5">
        <h2 className="text-xl font-semibold tracking-tight text-[#111827]">
          Engineering Rigor &amp; Honest Limitations
        </h2>

        <ul className="space-y-3 text-sm leading-relaxed text-[#374151]">
          <li>
            • <strong className="font-semibold text-[#111827]">Leakage-free evaluation:</strong>{' '}
            Cross-split audit caught and excluded{' '}
            <span className="font-mono text-[#111827]">611</span> exact MD5 duplicates (H↔M) and{' '}
            <span className="font-mono text-[#111827]">293</span> stem overlaps (H↔L) via frozen
            manifests.
          </li>
          <li>
            • <strong className="font-semibold text-[#111827]">Explicit scale provenance:</strong>{' '}
            Zenodo metadata omits objective magnification, so micron outputs carry{' '}
            <code className="rounded bg-[#F3F4F6] px-1.5 py-0.5 font-mono text-xs text-[#111827]">
              nominal_0.25um_px
            </code>{' '}
            provenance until overridden via{' '}
            <code className="rounded bg-[#F3F4F6] px-1.5 py-0.5 font-mono text-xs text-[#111827]">
              --pixel-size-um
            </code>
            .
          </li>
          <li>
            • <strong className="font-semibold text-[#111827]">Relocalization boundary (K ≥ 3):</strong>{' '}
            Stress tests (±180°, ±500 px, σ = 0.5 px, 3 distractors) showed{' '}
            <span className="font-mono text-[#111827]">K = 2</span> fails{' '}
            <span className="font-mono text-[#111827]">5/6</span> times due to 180° swap
            ambiguity, while <span className="font-mono text-[#111827]">K = 3</span> achieved{' '}
            <span className="font-mono text-[#111827]">12/12 (100%)</span> recovery (
            <span className="font-mono text-[#111827]">0.083 µm</span> mean error).
          </li>
          <li>
            • <strong className="font-semibold text-[#111827]">Reproducible CPU verification:</strong>{' '}
            Ships with a self-contained <span className="font-mono text-[#111827]">6/6</span>{' '}
            passing CPU-only <code className="font-mono text-xs text-[#111827]">pytest</code> suite
            requiring zero external data or weights.
          </li>
        </ul>

        <div className="pt-3">
          <a
            href={GITHUB_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg bg-[#111827] px-4 py-2.5 text-sm font-medium text-white transition-colors duration-150 hover:bg-[#1F2937]"
          >
            <span>Explore Source Code, CLI &amp; Full Benchmarks on GitHub</span>
            <ExternalLink className="h-4 w-4" />
          </a>
        </div>
      </section>
    </CaseStudyLayout>
  )
}
