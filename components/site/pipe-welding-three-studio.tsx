'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import * as THREE from 'three'
import { Eye, Layers, Pause, Play, Plus, RotateCcw, Sparkles, ZoomIn, ZoomOut } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useRfq } from '@/lib/rfq'

type AssemblyId = 'header-manifold' | 'saddle-tee' | 'heat-exchanger' | 'process-skid'
type AlloyId = 'sus316l' | 'copper' | 'carbon'

type AssemblyConfig = {
  id: AssemblyId
  sku: string
  label: string
  process: string
  equipment: string[]
  testSpec: string
  summary: string
}

const ASSEMBLIES: AssemblyConfig[] = [
  {
    id: 'header-manifold',
    sku: 'DZ-HM-500',
    label: 'Multi-Branch Header Manifold',
    process: 'TD-G6024 laser-coped branches + GTH3030 girth seams + multi-pass TIG saddle welds',
    equipment: ['TD-G6024', 'GTH3030', '4DSB-10'],
    testSpec: 'Dimensional & 4DSB-10 Hydrostatic Check',
    summary: 'Main pressure header pipe with 5 flanged vertical distribution branches and end bolting flanges.',
  },
  {
    id: 'saddle-tee',
    sku: 'DZ-SW-220',
    label: 'TIG Saddle Branch Tee',
    process: '3D coped saddle profile + bevel dressing + root/cover pass TIG orbital weld',
    equipment: ['TD-G6024', 'GTH3030'],
    testSpec: 'Visual, Concentricity & Dye-Penetrant Ready',
    summary: '90-degree coped branch intersection machined for gap-free saddle fit-up before TIG welding.',
  },
  {
    id: 'heat-exchanger',
    sku: 'DZ-HE-800',
    label: 'Shell-and-Tube Heat Exchanger',
    process: 'Rolled shell course + GMMA-60S beveling + GTH3030 seam weld + nozzle saddles',
    equipment: ['GTH3030', 'GMMA-60S', '4DSB-10'],
    testSpec: 'Class D Stationary Vessel Hydrotest',
    summary: 'Horizontal cylindrical exchanger with bolted end girth flanges, 4 process nozzles & twin cradles.',
  },
  {
    id: 'process-skid',
    sku: 'PANJIN-SKID',
    label: 'Process Recovery Piping Skid',
    process: 'Channel frame fabrication + twin SUS vessels + prefabricated overhead flanged spools',
    equipment: ['TD-G6024', 'YB-DC-80W', '4DSB-10'],
    testSpec: 'Pre-Piped Factory Hydrostatic Hold Test',
    summary: 'Modular solvent/chemical recovery skid pairing dual stainless buffer vessels with overhead U-bend spools.',
  },
]

const ALLOYS: { id: AlloyId; label: string; color: number; metalness: number; roughness: number }[] = [
  { id: 'sus316l', label: 'SUS 304 / 316L', color: 0xcbd5e1, metalness: 0.78, roughness: 0.28 },
  { id: 'copper', label: 'Deoxidized Copper', color: 0xc87543, metalness: 0.82, roughness: 0.25 },
  { id: 'carbon', label: 'Carbon Steel', color: 0x64748b, metalness: 0.58, roughness: 0.42 },
]

function buildAssemblyGroup(assembly: AssemblyId, metalMat: THREE.MeshStandardMaterial, flangeMat: THREE.MeshStandardMaterial, weldMat: THREE.MeshStandardMaterial) {
  const group = new THREE.Group()
  const weldMeshes: THREE.Mesh[] = []

  const addFlange = (radius: number, height: number, x: number, y: number, z: number, rotZ = 0, rotX = 0) => {
    const f = new THREE.Mesh(new THREE.CylinderGeometry(radius, radius, height, 32), flangeMat)
    f.position.set(x, y, z)
    f.rotation.set(rotX, 0, rotZ)
    group.add(f)
  }

  const addWeldRing = (radius: number, tube: number, x: number, y: number, z: number, rotX = Math.PI / 2, rotY = 0, rotZ = 0) => {
    const w = new THREE.Mesh(new THREE.TorusGeometry(radius, tube, 14, 40), weldMat)
    w.position.set(x, y, z)
    w.rotation.set(rotX, rotY, rotZ)
    group.add(w)
    weldMeshes.push(w)
  }

  if (assembly === 'header-manifold') {
    const header = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, 4.4, 36), metalMat)
    header.rotation.z = Math.PI / 2
    header.position.y = 0.65
    group.add(header)

    addFlange(0.62, 0.14, -2.2, 0.65, 0, Math.PI / 2)
    addFlange(0.62, 0.14, 2.2, 0.65, 0, Math.PI / 2)
    addWeldRing(0.43, 0.035, -2.11, 0.65, 0, 0, Math.PI / 2)
    addWeldRing(0.43, 0.035, 2.11, 0.65, 0, 0, Math.PI / 2)

    // Two support cradles
    for (const sx of [-1.45, 1.45]) {
      const stand = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.65, 0.9), flangeMat)
      stand.position.set(sx, 0.325, 0)
      group.add(stand)
    }

    // Five coped saddle branch risers
    const bxList = [-1.4, -0.7, 0, 0.7, 1.4]
    for (const bx of bxList) {
      const branch = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.95, 24), metalMat)
      branch.position.set(bx, 1.32, 0)
      group.add(branch)
      addFlange(0.27, 0.09, bx, 1.82, 0)
      addWeldRing(0.17, 0.03, bx, 1.04, 0, Math.PI / 2, 0)
    }
  } else if (assembly === 'saddle-tee') {
    const runPipe = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.55, 3.6, 40), metalMat)
    runPipe.rotation.z = Math.PI / 2
    runPipe.position.y = 0.75
    group.add(runPipe)

    addFlange(0.76, 0.14, -1.8, 0.75, 0, Math.PI / 2)
    addFlange(0.76, 0.14, 1.8, 0.75, 0, Math.PI / 2)
    addWeldRing(0.56, 0.035, -1.7, 0.75, 0, 0, Math.PI / 2)
    addWeldRing(0.56, 0.035, 1.7, 0.75, 0, 0, Math.PI / 2)

    const tee = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.32, 1.25, 32), metalMat)
    tee.position.set(0, 1.55, 0)
    group.add(tee)
    addFlange(0.49, 0.11, 0, 2.18, 0)
    // Highlighted coped saddle seam curve
    addWeldRing(0.33, 0.045, 0, 1.26, 0, Math.PI / 2, 0)
    addWeldRing(0.33, 0.025, 0, 2.09, 0, Math.PI / 2, 0)
  } else if (assembly === 'heat-exchanger') {
    const shell = new THREE.Mesh(new THREE.CylinderGeometry(0.68, 0.68, 3.8, 40), metalMat)
    shell.rotation.z = Math.PI / 2
    shell.position.y = 1.05
    group.add(shell)

    // Girth flange pairs
    for (const gx of [-1.2, 1.2, -1.9, 1.9]) {
      addFlange(0.84, 0.12, gx, 1.05, 0, Math.PI / 2)
      addWeldRing(0.69, 0.032, gx - (gx > 0 ? 0.08 : -0.08), 1.05, 0, 0, Math.PI / 2)
    }

    // Dished caps
    const capGeo = new THREE.SphereGeometry(0.68, 28, 16, 0, Math.PI * 2, 0, Math.PI / 2)
    const capL = new THREE.Mesh(capGeo, metalMat)
    capL.rotation.z = Math.PI / 2
    capL.position.set(-1.92, 1.05, 0)
    group.add(capL)
    const capR = new THREE.Mesh(capGeo, metalMat)
    capR.rotation.z = -Math.PI / 2
    capR.position.set(1.92, 1.05, 0)
    group.add(capR)

    // Four flanged process nozzles
    for (const nx of [-0.75, 0.75]) {
      const topN = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.65, 24), metalMat)
      topN.position.set(nx, 1.88, 0)
      group.add(topN)
      addFlange(0.28, 0.09, nx, 2.2, 0)
      addWeldRing(0.175, 0.03, nx, 1.72, 0, Math.PI / 2, 0)

      const sideN = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 0.55, 24), metalMat)
      sideN.rotation.x = Math.PI / 2
      sideN.position.set(nx, 1.05, 0.85)
      group.add(sideN)
      addFlange(0.25, 0.08, nx, 1.05, 1.12, 0, Math.PI / 2)
    }

    // Twin structural saddles
    for (const sx of [-1.05, 1.05]) {
      const saddle = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.85, 1.2), flangeMat)
      saddle.position.set(sx, 0.425, 0)
      group.add(saddle)
    }
  } else {
    // Panjin modular process recovery skid
    const base = new THREE.Mesh(new THREE.BoxGeometry(3.8, 0.14, 1.9), flangeMat)
    base.position.y = 0.07
    group.add(base)

    for (const tx of [-1.0, 1.0]) {
      const tank = new THREE.Mesh(new THREE.CylinderGeometry(0.58, 0.58, 2.0, 36), metalMat)
      tank.position.set(tx, 1.14, 0)
      group.add(tank)
      addFlange(0.68, 0.1, tx, 2.15, 0)
      addWeldRing(0.59, 0.032, tx, 1.72, 0, Math.PI / 2, 0)
      addWeldRing(0.59, 0.032, tx, 0.55, 0, Math.PI / 2, 0)

      // Top vertical riser to overhead spool
      const riser = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 0.55, 24), metalMat)
      riser.position.set(tx, 2.42, 0)
      group.add(riser)
      addWeldRing(0.15, 0.028, tx, 2.22, 0, Math.PI / 2, 0)
    }

    // Overhead spool bridge
    const bridge = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 2.0, 24), metalMat)
    bridge.rotation.z = Math.PI / 2
    bridge.position.set(0, 2.66, 0)
    group.add(bridge)
    addFlange(0.24, 0.09, 0, 2.66, 0, Math.PI / 2)
    addWeldRing(0.155, 0.03, -0.78, 2.66, 0, 0, Math.PI / 2)
    addWeldRing(0.155, 0.03, 0.78, 2.66, 0, 0, Math.PI / 2)
  }

  return { group, weldMeshes }
}

function CadOrthographicFallback({
  assembly,
  inspectWelds,
}: {
  assembly: AssemblyConfig
  inspectWelds: boolean
}) {
  const weldStroke = inspectWelds ? '#0284c7' : '#64748b'
  const weldWidth = inspectWelds ? 4 : 1.75
  return (
    <div className="flex h-full w-full flex-col items-center justify-center bg-background p-6">
      <svg
        viewBox="0 0 640 300"
        role="img"
        aria-label={`${assembly.label} orthographic CAD elevation diagram`}
        className="h-full max-h-[300px] w-full"
      >
        <defs>
          <pattern id="cad-grid" width="24" height="24" patternUnits="userSpaceOnUse">
            <path d="M 24 0 L 0 0 0 24" fill="none" stroke="#e2e8f0" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="640" height="300" fill="url(#cad-grid)" />
        <line x1="36" y1="264" x2="604" y2="264" stroke="#cbd5e1" strokeWidth="1.5" strokeDasharray="6 4" />
        {assembly.id === 'header-manifold' && (
          <g fill="none" stroke="#0c236b" strokeWidth="2.5">
            <rect x="96" y="136" width="448" height="72" rx="4" fill="#ffffff" />
            <rect x="82" y="120" width="14" height="104" rx="2" fill="#e2e8f0" />
            <rect x="544" y="120" width="14" height="104" rx="2" fill="#e2e8f0" />
            {[155, 238, 320, 402, 485].map((x) => (
              <g key={x}>
                <rect x={x - 16} y="64" width="32" height="72" fill="#ffffff" />
                <rect x={x - 24} y="54" width="48" height="10" rx="2" fill="#e2e8f0" />
                <path d={`M ${x - 20} 136 Q ${x} 145 ${x + 20} 136`} stroke={weldStroke} strokeWidth={weldWidth} />
              </g>
            ))}
          </g>
        )}
        {assembly.id === 'saddle-tee' && (
          <g fill="none" stroke="#0c236b" strokeWidth="2.5">
            <rect x="110" y="138" width="420" height="84" fill="#ffffff" />
            <rect x="96" y="124" width="14" height="112" rx="2" fill="#e2e8f0" />
            <rect x="530" y="124" width="14" height="112" rx="2" fill="#e2e8f0" />
            <rect x="278" y="54" width="84" height="84" fill="#ffffff" />
            <rect x="262" y="42" width="116" height="12" rx="2" fill="#e2e8f0" />
            <path d="M 274 138 Q 320 156 366 138" stroke={weldStroke} strokeWidth={weldWidth} />
          </g>
        )}
        {assembly.id === 'heat-exchanger' && (
          <g fill="none" stroke="#0c236b" strokeWidth="2.5">
            <rect x="120" y="114" width="400" height="112" rx="44" fill="#ffffff" />
            <rect x="180" y="98" width="14" height="144" rx="2" fill="#e2e8f0" />
            <rect x="446" y="98" width="14" height="144" rx="2" fill="#e2e8f0" />
            {[240, 400].map((x) => (
              <g key={x}>
                <rect x={x - 16} y="66" width="32" height="48" fill="#ffffff" />
                <rect x={x - 24} y="56" width="48" height="10" rx="2" fill="#e2e8f0" />
                <line x1={x - 20} y1="114" x2={x + 20} y2="114" stroke={weldStroke} strokeWidth={weldWidth} />
              </g>
            ))}
            <rect x="202" y="226" width="28" height="38" fill="#cbd5e1" />
            <rect x="410" y="226" width="28" height="38" fill="#cbd5e1" />
          </g>
        )}
        {assembly.id === 'process-skid' && (
          <g fill="none" stroke="#0c236b" strokeWidth="2.5">
            <rect x="112" y="246" width="416" height="16" rx="2" fill="#cbd5e1" />
            <rect x="172" y="102" width="108" height="144" rx="8" fill="#ffffff" />
            <rect x="360" y="102" width="108" height="144" rx="8" fill="#ffffff" />
            <path d="M 226 102 L 226 60 L 414 60 L 414 102" strokeWidth="16" stroke="#cbd5e1" />
            <path d="M 226 102 L 226 60 L 414 60 L 414 102" strokeWidth="2.5" stroke="#0c236b" />
            <circle cx="320" cy="60" r="8" fill="#ffffff" stroke={weldStroke} strokeWidth={weldWidth} />
            <line x1="172" y1="142" x2="280" y2="142" stroke={weldStroke} strokeWidth={weldWidth} />
            <line x1="360" y1="142" x2="468" y2="142" stroke={weldStroke} strokeWidth={weldWidth} />
          </g>
        )}
        <text x="24" y="30" fill="#0c236b" fontSize="12" fontFamily="monospace" fontWeight="600">
          CAD ORTHOGRAPHIC ELEVATION · {assembly.sku}
        </text>
      </svg>
    </div>
  )
}

export function PipeWeldingThreeStudio() {
  const { add } = useRfq()
  const mountRef = useRef<HTMLDivElement>(null)
  const [assemblyId, setAssemblyId] = useState<AssemblyId>('header-manifold')
  const [alloyId, setAlloyId] = useState<AlloyId>('sus316l')
  const [inspectWelds, setInspectWelds] = useState(true)
  const [autoRotate, setAutoRotate] = useState(true)
  const [cadFallback, setCadFallback] = useState(false)
  const [zoomFactor, setZoomFactor] = useState(1)
  const resetTriggerRef = useRef(0)
  const [resetTick, setResetTick] = useState(0)

  const assembly = useMemo(() => ASSEMBLIES.find((a) => a.id === assemblyId) ?? ASSEMBLIES[0], [assemblyId])
  const alloy = useMemo(() => ALLOYS.find((a) => a.id === alloyId) ?? ALLOYS[0], [alloyId])

  useEffect(() => {
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setCadFallback(true)
    }
  }, [])

  useEffect(() => {
    if (cadFallback) return
    const container = mountRef.current
    if (!container) return

    let renderer: THREE.WebGLRenderer | null = null
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false, powerPreference: 'high-performance' })
    } catch {
      setCadFallback(true)
      return
    }

    const width = container.clientWidth || 720
    const height = container.clientHeight || 420
    renderer.setSize(width, height)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
    renderer.setClearColor(0xffffff, 1)
    container.innerHTML = ''
    container.appendChild(renderer.domElement)

    const scene = new THREE.Scene()
    scene.background = new THREE.Color(0xffffff)

    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100)
    let theta = 0.62
    let phi = 1.06
    let radius = 5.4 / zoomFactor

    const updateCamera = () => {
      const sinPhi = Math.sin(phi)
      camera.position.set(
        radius * sinPhi * Math.sin(theta),
        1.0 + radius * Math.cos(phi),
        radius * sinPhi * Math.cos(theta),
      )
      camera.lookAt(0, 1.05, 0)
    }
    updateCamera()

    const ambient = new THREE.AmbientLight(0xffffff, 0.85)
    const hemi = new THREE.HemisphereLight(0xf8fafc, 0xcbd5e1, 0.9)
    const keyLight = new THREE.DirectionalLight(0xffffff, 1.35)
    keyLight.position.set(5, 8, 6)
    const rimLight = new THREE.DirectionalLight(0x93c5fd, 0.65)
    rimLight.position.set(-5, 4, -5)
    scene.add(ambient, hemi, keyLight, rimLight)

    const grid = new THREE.GridHelper(10, 20, 0xcbd5e1, 0xe2e8f0)
    grid.position.y = 0
    scene.add(grid)

    const metalMat = new THREE.MeshStandardMaterial({
      color: alloy.color,
      metalness: alloy.metalness,
      roughness: alloy.roughness,
    })
    const flangeMat = new THREE.MeshStandardMaterial({
      color: 0xe2e8f0,
      metalness: 0.45,
      roughness: 0.4,
    })
    const weldMat = new THREE.MeshStandardMaterial({
      color: inspectWelds ? 0x0284c7 : 0x94a3b8,
      emissive: inspectWelds ? 0x0284c7 : 0x000000,
      emissiveIntensity: inspectWelds ? 0.55 : 0,
      metalness: 0.35,
      roughness: 0.3,
    })

    const { group, weldMeshes } = buildAssemblyGroup(assemblyId, metalMat, flangeMat, weldMat)
    scene.add(group)

    let dragging = false
    let prevX = 0
    let prevY = 0

    const onDown = (e: PointerEvent) => {
      dragging = true
      prevX = e.clientX
      prevY = e.clientY
      container.setPointerCapture(e.pointerId)
    }
    const onMove = (e: PointerEvent) => {
      if (!dragging) return
      const dx = e.clientX - prevX
      const dy = e.clientY - prevY
      prevX = e.clientX
      prevY = e.clientY
      theta -= dx * 0.008
      phi = Math.max(0.45, Math.min(1.45, phi - dy * 0.007))
      updateCamera()
    }
    const onUp = () => {
      dragging = false
    }

    container.addEventListener('pointerdown', onDown)
    container.addEventListener('pointermove', onMove)
    container.addEventListener('pointerup', onUp)
    container.addEventListener('pointerleave', onUp)

    const ro = new ResizeObserver(() => {
      const w = container.clientWidth
      const h = container.clientHeight
      if (!w || !h || !renderer) return
      camera.aspect = w / h
      camera.updateProjectionMatrix()
      renderer.setSize(w, h)
    })
    ro.observe(container)

    let rafId = 0
    let clock = 0
    const renderLoop = () => {
      clock += 0.016
      if (autoRotate && !dragging) {
        theta += 0.0038
        updateCamera()
      }
      if (inspectWelds) {
        weldMat.emissiveIntensity = 0.45 + 0.25 * Math.sin(clock * 2.4)
      }
      renderer?.render(scene, camera)
      rafId = requestAnimationFrame(renderLoop)
    }
    renderLoop()

    return () => {
      cancelAnimationFrame(rafId)
      ro.disconnect()
      container.removeEventListener('pointerdown', onDown)
      container.removeEventListener('pointermove', onMove)
      container.removeEventListener('pointerup', onUp)
      container.removeEventListener('pointerleave', onUp)
      weldMeshes.forEach((m) => m.geometry.dispose())
      group.traverse((obj) => {
        if ((obj as THREE.Mesh).isMesh) {
          ;(obj as THREE.Mesh).geometry.dispose()
        }
      })
      metalMat.dispose()
      flangeMat.dispose()
      weldMat.dispose()
      grid.geometry.dispose()
      renderer?.dispose()
      container.innerHTML = ''
    }
  }, [assemblyId, alloy, inspectWelds, autoRotate, cadFallback, zoomFactor, resetTick])

  return (
    <section id="three-welding-studio" className="border-b border-border bg-background py-14 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="flex flex-col justify-between gap-4 border-b border-border pb-6 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-brand">
              Interactive 3D Pipe Fitting Welding Lab
            </p>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight text-primary text-balance md:text-4xl">
              Inspect Welded Assemblies &amp; Seam Geometry
            </h2>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <Button
              type="button"
              size="sm"
              variant={inspectWelds ? 'default' : 'outline'}
              onClick={() => setInspectWelds((v) => !v)}
              className={inspectWelds ? 'rounded-full bg-brand text-white hover:bg-brand/90' : 'rounded-full border-border bg-background text-primary'}
            >
              <Sparkles className="size-3.5" />
              Seam Weld Inspection: {inspectWelds ? 'ON' : 'OFF'}
            </Button>
            <Button
              type="button"
              size="sm"
              variant="outline"
              onClick={() => setCadFallback((v) => !v)}
              className="rounded-full border-border bg-background text-primary hover:border-primary"
            >
              <Eye className="size-3.5" />
              {cadFallback ? 'Switch to 3D Stage' : '2D CAD Blueprint'}
            </Button>
          </div>
        </div>

        {/* Assembly Model Selector */}
        <div className="mt-5 flex flex-wrap gap-2" role="tablist" aria-label="Select welded assembly">
          {ASSEMBLIES.map((a) => {
            const selected = a.id === assemblyId
            return (
              <button
                key={a.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setAssemblyId(a.id)}
                className={`rounded-full border px-4 py-2 text-xs font-medium transition-colors ${
                  selected
                    ? 'border-primary bg-primary text-primary-foreground'
                    : 'border-border bg-background text-foreground hover:border-primary hover:text-primary'
                }`}
              >
                <span className="font-mono opacity-80">{a.sku}</span> · {a.label}
              </button>
            )
          })}
        </div>

        {/* Pure #ffffff Studio Panel + Side Engineering Readout (compact single viewport <= 600px height) */}
        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="relative flex min-w-0 flex-col overflow-hidden rounded-2xl border border-border bg-background lg:col-span-8">
            <div className="flex items-center justify-between border-b border-border px-4 py-2.5">
              <span className="font-mono text-xs text-muted-foreground">
                {cadFallback ? 'ORTHOGRAPHIC CAD ELEVATION' : 'DRAG TO ORBIT · REAL-TIME THREE.JS STAGE'}
              </span>
              {!cadFallback && (
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    aria-label={autoRotate ? 'Pause auto rotation' : 'Resume auto rotation'}
                    onClick={() => setAutoRotate((v) => !v)}
                    className="rounded-full border border-border p-1.5 text-primary hover:border-primary"
                  >
                    {autoRotate ? <Pause className="size-3.5" /> : <Play className="size-3.5" />}
                  </button>
                  <button
                    type="button"
                    aria-label="Zoom in 3D view"
                    onClick={() => setZoomFactor((z) => Math.min(1.45, +(z + 0.15).toFixed(2)))}
                    className="rounded-full border border-border p-1.5 text-primary hover:border-primary"
                  >
                    <ZoomIn className="size-3.5" />
                  </button>
                  <button
                    type="button"
                    aria-label="Zoom out 3D view"
                    onClick={() => setZoomFactor((z) => Math.max(0.7, +(z - 0.15).toFixed(2)))}
                    className="rounded-full border border-border p-1.5 text-primary hover:border-primary"
                  >
                    <ZoomOut className="size-3.5" />
                  </button>
                  <button
                    type="button"
                    aria-label="Reset camera view"
                    onClick={() => {
                      setZoomFactor(1)
                      resetTriggerRef.current += 1
                      setResetTick((n) => n + 1)
                    }}
                    className="rounded-full border border-border p-1.5 text-primary hover:border-primary"
                  >
                    <RotateCcw className="size-3.5" />
                  </button>
                </div>
              )}
            </div>

            <div className="relative h-[340px] w-full bg-background sm:h-[400px]">
              {cadFallback ? (
                <CadOrthographicFallback assembly={assembly} inspectWelds={inspectWelds} />
              ) : (
                <div ref={mountRef} className="h-full w-full cursor-grab bg-background active:cursor-grabbing" />
              )}
            </div>
          </div>

          <aside className="flex flex-col justify-between rounded-2xl border border-border bg-background p-6 lg:col-span-4">
            <div>
              <span className="font-mono text-xs font-semibold text-brand">{assembly.sku}</span>
              <h3 className="mt-1 text-xl font-semibold text-primary">{assembly.label}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{assembly.summary}</p>

              <div className="mt-5 border-t border-border pt-4">
                <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  <Layers className="size-3.5 text-brand" /> Alloy Material
                </p>
                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  {ALLOYS.map((al) => (
                    <button
                      key={al.id}
                      type="button"
                      onClick={() => setAlloyId(al.id)}
                      className={`rounded-full border px-3 py-1 text-xs font-medium ${
                        alloyId === al.id
                          ? 'border-primary bg-primary text-primary-foreground'
                          : 'border-border bg-background text-foreground hover:border-primary'
                      }`}
                    >
                      {al.label}
                    </button>
                  ))}
                </div>
              </div>

              <dl className="mt-5 space-y-2.5 border-t border-border pt-4 text-xs">
                <div>
                  <dt className="font-semibold uppercase tracking-wider text-muted-foreground">Welding Process</dt>
                  <dd className="mt-0.5 text-foreground">{assembly.process}</dd>
                </div>
                <div>
                  <dt className="font-semibold uppercase tracking-wider text-muted-foreground">Key Machinery</dt>
                  <dd className="mt-0.5 font-mono text-primary">{assembly.equipment.join(' · ')}</dd>
                </div>
                <div>
                  <dt className="font-semibold uppercase tracking-wider text-muted-foreground">Workshop Verification</dt>
                  <dd className="mt-0.5 text-foreground">{assembly.testSpec}</dd>
                </div>
              </dl>
            </div>

            <div className="mt-6 border-t border-border pt-4">
              <Button
                type="button"
                className="w-full rounded-full bg-primary text-primary-foreground hover:bg-primary/90"
                onClick={() =>
                  add({
                    sku: assembly.sku,
                    name: assembly.label,
                    note: `3D Lab Alloy: ${alloy.label} · Weld Inspection: ${inspectWelds ? 'ON' : 'OFF'}`,
                  })
                }
              >
                <Plus className="size-4" /> Add 3D Spec to RFQ Basket
              </Button>
            </div>
          </aside>
        </div>
      </div>
    </section>
  )
}
