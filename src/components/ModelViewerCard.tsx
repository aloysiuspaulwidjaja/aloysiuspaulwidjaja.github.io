import { useEffect, useRef, useState } from 'react'
import { Loader2, RefreshCw, RotateCcw, Box } from 'lucide-react'
import type * as THREE from 'three'
import type { OrbitControls as OrbitControlsType } from 'three/examples/jsm/controls/OrbitControls.js'

interface ModelViewerCardProps {
  src: string
  poster?: string
  alt: string
}

export function ModelViewerCard({ src, alt }: ModelViewerCardProps) {
  const containerRef = useRef<HTMLDivElement | null>(null)
  const edgeLinesRef = useRef<THREE.LineSegments[]>([])
  const controlsRef = useRef<{
    autoRotate: boolean
    target: THREE.Vector3
    update: () => void
  } | null>(null)
  const cameraResetRef = useRef<{
    reset: () => void
  } | null>(null)

  const [loading, setLoading] = useState(true)
  const [loadError, setLoadError] = useState<string | null>(null)
  const [autoRotate, setAutoRotate] = useState(true)
  const [edgesVisible, setEdgesVisible] = useState(true)

  useEffect(() => {
    edgeLinesRef.current.forEach((line) => {
      line.visible = edgesVisible
    })
  }, [edgesVisible])

  useEffect(() => {
    if (controlsRef.current) {
      controlsRef.current.autoRotate = autoRotate
    }
  }, [autoRotate])

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    let disposed = false
    let rafId = 0
    let resizeObserver: ResizeObserver | null = null
    let renderer: THREE.WebGLRenderer | null = null
    let scene: THREE.Scene | null = null
    let pmrem: THREE.PMREMGenerator | null = null
    let dracoLoader: { dispose: () => void } | null = null
    let orbitControls: OrbitControlsType | null = null

    setLoading(true)
    setLoadError(null)
    setAutoRotate(true)
    setEdgesVisible(true)
    edgeLinesRef.current = []

    const init = async () => {
      try {
        const [THREE, { GLTFLoader }, { DRACOLoader }, { OrbitControls }, { RoomEnvironment }] =
          await Promise.all([
            import('three'),
            import('three/examples/jsm/loaders/GLTFLoader.js'),
            import('three/examples/jsm/loaders/DRACOLoader.js'),
            import('three/examples/jsm/controls/OrbitControls.js'),
            import('three/examples/jsm/environments/RoomEnvironment.js'),
          ])

        if (disposed || !containerRef.current) return

        const width = containerRef.current.clientWidth || 720
        const height = containerRef.current.clientHeight || 460

        scene = new THREE.Scene()

        const camera = new THREE.PerspectiveCamera(38, width / height, 0.01, 500)
        camera.position.set(2, 1.4, 2.2)

        renderer = new THREE.WebGLRenderer({
          antialias: true,
          alpha: true,
          powerPreference: 'high-performance',
        })
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
        renderer.setSize(width, height)
        renderer.outputColorSpace = THREE.SRGBColorSpace
        renderer.toneMapping = THREE.ACESFilmicToneMapping
        renderer.toneMappingExposure = 0.9

        containerRef.current.innerHTML = ''
        renderer.domElement.setAttribute('role', 'img')
        renderer.domElement.setAttribute('aria-label', alt)
        renderer.domElement.style.display = 'block'
        renderer.domElement.style.width = '100%'
        renderer.domElement.style.height = '100%'
        containerRef.current.appendChild(renderer.domElement)

        // Subtle neutral environment so brushed aluminum shows realistic shading
        pmrem = new THREE.PMREMGenerator(renderer)
        const roomEnv = new RoomEnvironment()
        const envRT = pmrem.fromScene(roomEnv, 0.04)
        scene.environment = envRT.texture
        if ('environmentIntensity' in scene) {
          ;(scene as THREE.Scene & { environmentIntensity: number }).environmentIntensity = 0.35
        }
        roomEnv.dispose()

        // Balanced 3-point + hemisphere studio rig (no blown-out white plastic)
        const hemi = new THREE.HemisphereLight(0xffffff, 0x94a3b8, 0.75)
        scene.add(hemi)

        const keyLight = new THREE.DirectionalLight(0xffffff, 1.15)
        keyLight.position.set(5, 8, 6)
        scene.add(keyLight)

        const fillLight = new THREE.DirectionalLight(0xe2e8f0, 0.45)
        fillLight.position.set(-6, 4, -4)
        scene.add(fillLight)

        const rimLight = new THREE.DirectionalLight(0xf8fafc, 0.35)
        rimLight.position.set(0, 6, -8)
        scene.add(rimLight)

        const controls = new OrbitControls(camera, renderer.domElement)
        controls.enableDamping = true
        controls.dampingFactor = 0.08
        controls.autoRotate = true
        controls.autoRotateSpeed = 1.4
        orbitControls = controls
        controlsRef.current = controls

        const onUserInteractStart = () => {
          if (controls.autoRotate) {
            controls.autoRotate = false
            if (!disposed) setAutoRotate(false)
          }
        }
        controls.addEventListener('start', onUserInteractStart)

        const loader = new GLTFLoader()
        const draco = new DRACOLoader()
        draco.setDecoderPath('/draco/')
        loader.setDRACOLoader(draco)
        dracoLoader = draco

        loader.load(
          src,
          (gltf) => {
            if (disposed || !scene || !orbitControls) return

            const root = gltf.scene
            const edgeLines: THREE.LineSegments[] = []

            root.traverse((obj) => {
              if ((obj as THREE.Mesh).isMesh) {
                const mesh = obj as THREE.Mesh
                const mats = Array.isArray(mesh.material) ? mesh.material : [mesh.material]
                mats.forEach((m) => {
                  const std = m as THREE.MeshStandardMaterial
                  if (std) {
                    std.polygonOffset = true
                    std.polygonOffsetFactor = 1
                    std.polygonOffsetUnits = 1
                    if (typeof std.roughness === 'number') {
                      std.roughness = Math.max(std.roughness, 0.35)
                    }
                    // Gently pull back ultra-bright pure white surfaces so shaded faces remain distinct
                    if (std.color && std.color.r > 0.92 && std.color.g > 0.92 && std.color.b > 0.92) {
                      std.color.multiplyScalar(0.88)
                    }
                  }
                })

                // Crisp CAD Shaded-with-Edges crease outlines
                if (mesh.geometry) {
                  const edgesGeo = new THREE.EdgesGeometry(mesh.geometry, 25)
                  const edgesMat = new THREE.LineBasicMaterial({
                    color: 0x1e293b,
                    transparent: true,
                    opacity: 0.65,
                  })
                  const lines = new THREE.LineSegments(edgesGeo, edgesMat)
                  lines.renderOrder = 2
                  mesh.add(lines)
                  edgeLines.push(lines)
                }
              }
            })

            edgeLinesRef.current = edgeLines

            // Center bounding box at origin
            const box = new THREE.Box3().setFromObject(root)
            const center = box.getCenter(new THREE.Vector3())
            root.position.sub(center)
            scene.add(root)

            // Frame camera to ideal 3/4 isometric distance
            const centeredBox = new THREE.Box3().setFromObject(root)
            const sphere = centeredBox.getBoundingSphere(new THREE.Sphere())
            const radius = Math.max(sphere.radius, 0.05)
            const fovRad = THREE.MathUtils.degToRad(camera.fov)
            const dist = (radius / Math.sin(fovRad / 2)) * 0.96

            const defaultPos = new THREE.Vector3(dist * 0.66, dist * 0.32, dist * 0.72)
            const defaultTarget = new THREE.Vector3(0, 0, 0)

            camera.near = Math.max(radius / 100, 0.001)
            camera.far = Math.max(radius * 30, 50)
            camera.position.copy(defaultPos)
            camera.updateProjectionMatrix()

            orbitControls.minDistance = radius * 0.7
            orbitControls.maxDistance = radius * 6
            orbitControls.target.copy(defaultTarget)
            orbitControls.update()

            cameraResetRef.current = {
              reset: () => {
                camera.position.copy(defaultPos)
                if (orbitControls) {
                  orbitControls.target.copy(defaultTarget)
                  orbitControls.update()
                }
              },
            }

            setLoading(false)
          },
          undefined,
          () => {
            if (!disposed) {
              setLoadError('Unable to load the 3D assembly. Please refresh and try again.')
              setLoading(false)
            }
          },
        )

        resizeObserver = new ResizeObserver((entries) => {
          if (!renderer || !containerRef.current) return
          for (const entry of entries) {
            const w = Math.max(entry.contentRect.width, 1)
            const h = Math.max(entry.contentRect.height, 1)
            camera.aspect = w / h
            camera.updateProjectionMatrix()
            renderer.setSize(w, h)
          }
        })
        resizeObserver.observe(containerRef.current)

        const animate = () => {
          if (disposed) return
          rafId = requestAnimationFrame(animate)
          if (orbitControls) orbitControls.update()
          if (renderer && scene) renderer.render(scene, camera)
        }
        animate()
      } catch {
        if (!disposed) {
          setLoadError('WebGL is unavailable in this browser.')
          setLoading(false)
        }
      }
    }

    init()

    return () => {
      disposed = true
      cancelAnimationFrame(rafId)
      resizeObserver?.disconnect()
      if (orbitControls) orbitControls.dispose()
      if (dracoLoader) dracoLoader.dispose()
      if (pmrem) pmrem.dispose()
      if (scene) {
        scene.traverse((obj) => {
          const mesh = obj as THREE.Mesh
          if (mesh.geometry) mesh.geometry.dispose()
          if (mesh.material) {
            const mats = Array.isArray(mesh.material) ? mesh.material : [mesh.material]
            mats.forEach((m) => m.dispose())
          }
        })
      }
      if (renderer) {
        renderer.dispose()
        renderer.domElement.remove()
      }
      controlsRef.current = null
      cameraResetRef.current = null
      edgeLinesRef.current = []
    }
  }, [src, alt])

  return (
    <div className="overflow-hidden rounded-2xl border border-[#D1D5DB] bg-gradient-to-b from-[#EEF1F4] to-[#E2E6EC] shadow-[0_6px_24px_rgba(17,24,39,0.06)]">
      {/* Minimal Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#D1D5DB]/80 bg-white/85 px-5 py-3 backdrop-blur-xs">
        <span className="text-xs font-semibold text-[#111827]">Interactive 3D Assembly</span>

        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => setEdgesVisible((v) => !v)}
            className={`inline-flex items-center gap-1 rounded-md border px-2.5 py-1 text-[11px] font-medium transition-colors duration-150 ${
              edgesVisible
                ? 'border-[#111827] bg-[#111827] text-white'
                : 'border-[#D1D5DB] bg-white text-[#4B5563] hover:text-[#111827]'
            }`}
          >
            <Box className="h-3 w-3" />
            <span>{edgesVisible ? 'Edges: On' : 'Edges: Off'}</span>
          </button>

          <button
            type="button"
            onClick={() => setAutoRotate((r) => !r)}
            className={`inline-flex items-center gap-1 rounded-md border px-2.5 py-1 text-[11px] font-medium transition-colors duration-150 ${
              autoRotate
                ? 'border-[#0F766E] bg-[#0F766E] text-white'
                : 'border-[#D1D5DB] bg-white text-[#4B5563] hover:text-[#111827]'
            }`}
          >
            <RefreshCw className="h-3 w-3" />
            <span>Auto-Rotate</span>
          </button>

          <button
            type="button"
            onClick={() => cameraResetRef.current?.reset()}
            className="inline-flex items-center gap-1 rounded-md border border-[#D1D5DB] bg-white px-2.5 py-1 text-[11px] font-medium text-[#4B5563] transition-colors duration-150 hover:text-[#111827]"
          >
            <RotateCcw className="h-3 w-3" />
            <span>Reset View</span>
          </button>
        </div>
      </div>

      {/* Shaded-with-Edges Engineering Stage */}
      <div className="relative h-[400px] w-full sm:h-[480px]">
        <div ref={containerRef} className="h-full w-full cursor-grab active:cursor-grabbing" />

        {loading && !loadError && (
          <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center gap-2 bg-[#EEF1F4]/70 backdrop-blur-[1px]">
            <Loader2 className="h-5 w-5 animate-spin text-[#0F766E]" />
            <span className="text-xs font-medium text-[#4B5563]">Loading 3D assembly…</span>
          </div>
        )}

        {loadError && (
          <div className="absolute inset-0 flex items-center justify-center p-6">
            <p className="rounded-lg border border-red-200 bg-white px-4 py-2 text-xs text-red-700 shadow-sm">
              {loadError}
            </p>
          </div>
        )}
      </div>

      {/* Quiet Footer Hint */}
      <div className="border-t border-[#D1D5DB]/80 bg-white/85 px-5 py-2.5 text-center text-[11px] text-[#6B7280]">
        Drag to orbit · Scroll to zoom
      </div>
    </div>
  )
}
