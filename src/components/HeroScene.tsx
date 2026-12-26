import { useEffect, useRef } from 'react'
import * as THREE from 'three'

/**
 * Interactive 3D hero background: a point-cloud globe with an orbiting
 * satellite, a noise-displaced crystal blob, neon orbit rings and drifting
 * particles. Pointer parallax + scroll fade are applied by the parent.
 */
export default function HeroScene() {
  const mountRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const mount = mountRef.current
    if (!mount) return

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    })
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75))
    renderer.setSize(mount.clientWidth, mount.clientHeight)
    renderer.domElement.style.display = 'block'
    mount.appendChild(renderer.domElement)

    const scene = new THREE.Scene()
    scene.fog = new THREE.FogExp2(0x06080c, 0.03)

    const camera = new THREE.PerspectiveCamera(42, mount.clientWidth / mount.clientHeight, 0.1, 100)
    camera.position.set(0, 0, 10.5)

    scene.add(new THREE.AmbientLight(0xffffff, 0.55))
    const limeLight = new THREE.DirectionalLight(0xd4f34a, 2.6)
    limeLight.position.set(6, 7, 5)
    const cyanLight = new THREE.DirectionalLight(0x6ee7ff, 1.8)
    cyanLight.position.set(-7, -4, 4)
    scene.add(limeLight, cyanLight)

    const world = new THREE.Group()
    scene.add(world)

    /* ---------- Point-cloud globe ---------- */
    const globe = new THREE.Group()
    globe.position.set(0.7, 0, -2.6)

    const GLOBE_POINTS = 1700
    const GLOBE_RADIUS = 2.95
    const globePositions = new Float32Array(GLOBE_POINTS * 3)
    const goldenAngle = Math.PI * (3 - Math.sqrt(5))
    for (let i = 0; i < GLOBE_POINTS; i++) {
      const y = 1 - (i / (GLOBE_POINTS - 1)) * 2
      const ringRadius = Math.sqrt(Math.max(0, 1 - y * y))
      const theta = goldenAngle * i
      globePositions[i * 3] = Math.cos(theta) * ringRadius * GLOBE_RADIUS
      globePositions[i * 3 + 1] = y * GLOBE_RADIUS
      globePositions[i * 3 + 2] = Math.sin(theta) * ringRadius * GLOBE_RADIUS
    }
    const globeGeometry = new THREE.BufferGeometry()
    globeGeometry.setAttribute('position', new THREE.BufferAttribute(globePositions, 3))
    const globeMaterial = new THREE.PointsMaterial({
      color: 0xd4f34a,
      size: 0.024,
      transparent: true,
      opacity: 0.85,
      sizeAttenuation: true,
      depthWrite: false,
    })
    globe.add(new THREE.Points(globeGeometry, globeMaterial))

    // Occluder sphere keeps the far side of the point cloud hidden.
    const occluder = new THREE.Mesh(
      new THREE.SphereGeometry(3.02, 40, 40),
      new THREE.MeshBasicMaterial({ color: 0x070a10 }),
    )
    globe.add(occluder)

    const shell = new THREE.Mesh(
      new THREE.SphereGeometry(3.12, 26, 18),
      new THREE.MeshBasicMaterial({ color: 0x6ee7ff, wireframe: true, transparent: true, opacity: 0.07 }),
    )
    globe.add(shell)
    world.add(globe)

    // Orbiting satellite
    const satellite = new THREE.Mesh(
      new THREE.IcosahedronGeometry(0.32, 1),
      new THREE.MeshStandardMaterial({ color: 0x1a2430, metalness: 0.7, roughness: 0.3, flatShading: true }),
    )
    world.add(satellite)

    /* ---------- Noise-displaced crystal blob ---------- */
    const blobGeometry = new THREE.IcosahedronGeometry(1.15, 14)
    const basePositions = (blobGeometry.attributes.position.array as Float32Array).slice()
    const blobMaterial = new THREE.MeshStandardMaterial({
      color: 0x182230,
      metalness: 0.65,
      roughness: 0.28,
      flatShading: true,
      emissive: 0x05080d,
    })
    const blob = new THREE.Mesh(blobGeometry, blobMaterial)
    blob.position.set(4.4, -1.9, -1.6)
    world.add(blob)

    /* ---------- Orbit rings ---------- */
    const ringSpecs = [
      { radius: 4.0, color: 0xd4f34a, opacity: 0.22, tilt: Math.PI / 2.35, speed: 0.1 },
      { radius: 4.65, color: 0x6ee7ff, opacity: 0.15, tilt: Math.PI / 1.85, speed: -0.07 },
      { radius: 5.3, color: 0xa78bfa, opacity: 0.1, tilt: Math.PI / 2.9, speed: 0.05 },
    ]
    const rings: { mesh: THREE.Mesh; speed: number }[] = []
    ringSpecs.forEach((spec) => {
      const mesh = new THREE.Mesh(
        new THREE.TorusGeometry(spec.radius, 0.006, 8, 200),
        new THREE.MeshBasicMaterial({ color: spec.color, transparent: true, opacity: spec.opacity }),
      )
      mesh.rotation.x = spec.tilt
      world.add(mesh)
      rings.push({ mesh, speed: spec.speed })
    })

    /* ---------- Drifting particles ---------- */
    const PARTICLE_COUNT = 850
    const particlePositions = new Float32Array(PARTICLE_COUNT * 3)
    const particleSpeeds = new Float32Array(PARTICLE_COUNT)
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      particlePositions[i * 3] = (Math.random() - 0.5) * 26
      particlePositions[i * 3 + 1] = (Math.random() - 0.5) * 17
      particlePositions[i * 3 + 2] = (Math.random() - 0.5) * 13 - 2
      particleSpeeds[i] = 0.15 + Math.random() * 0.45
    }
    const particleGeometry = new THREE.BufferGeometry()
    particleGeometry.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3))
    const particles = new THREE.Points(
      particleGeometry,
      new THREE.PointsMaterial({
        color: 0xffffff,
        size: 0.035,
        transparent: true,
        opacity: 0.45,
        depthWrite: false,
      }),
    )
    world.add(particles)

    /* ---------- Interaction + loop ---------- */
    const pointer = { x: 0, y: 0 }
    const onPointerMove = (event: PointerEvent) => {
      pointer.x = (event.clientX / window.innerWidth) * 2 - 1
      pointer.y = (event.clientY / window.innerHeight) * 2 - 1
    }
    window.addEventListener('pointermove', onPointerMove, { passive: true })

    const clock = new THREE.Clock()
    const vertex = new THREE.Vector3()
    let raf = 0
    let visible = true

    const observer = new IntersectionObserver(
      (entries) => {
        visible = entries[0]?.isIntersecting ?? true
      },
      { threshold: 0 },
    )
    observer.observe(mount)

    const renderFrame = (time: number) => {
      globe.rotation.y = time * 0.07 + pointer.x * 0.25
      globe.rotation.x = Math.sin(time * 0.16) * 0.12 + pointer.y * 0.08
      shell.rotation.y = -time * 0.05

      // Satellite orbit
      const orbit = time * 0.35
      satellite.position.set(
        globe.position.x + Math.cos(orbit) * 4.1,
        Math.sin(orbit) * 1.6,
        globe.position.z + Math.sin(orbit) * 4.1,
      )
      satellite.rotation.x = time * 0.6
      satellite.rotation.y = time * 0.4

      // Blob displacement
      const position = blobGeometry.attributes.position
      for (let i = 0; i < position.count; i++) {
        vertex.set(basePositions[i * 3], basePositions[i * 3 + 1], basePositions[i * 3 + 2])
        const noise =
          Math.sin(vertex.x * 2.1 + time * 1.05) * 0.15 +
          Math.sin(vertex.y * 2.6 + time * 1.35) * 0.13 +
          Math.sin(vertex.z * 1.8 + time * 0.75) * 0.11
        vertex.multiplyScalar(1 + noise)
        position.setXYZ(i, vertex.x, vertex.y, vertex.z)
      }
      position.needsUpdate = true
      blob.rotation.y = time * 0.14
      blob.rotation.z = time * 0.06

      rings.forEach(({ mesh, speed }) => {
        mesh.rotation.z = time * speed
      })

      // Particles drift upward
      const array = particleGeometry.attributes.position.array as Float32Array
      for (let i = 0; i < PARTICLE_COUNT; i++) {
        array[i * 3 + 1] += particleSpeeds[i] * 0.008
        if (array[i * 3 + 1] > 9) array[i * 3 + 1] = -9
      }
      particleGeometry.attributes.position.needsUpdate = true

      camera.position.x += (pointer.x * 0.8 - camera.position.x) * 0.045
      camera.position.y += (-pointer.y * 0.55 - camera.position.y) * 0.045
      camera.lookAt(0.4, 0, -2)

      renderer.render(scene, camera)
    }

    const loop = () => {
      raf = requestAnimationFrame(loop)
      if (!visible) return
      renderFrame(clock.getElapsedTime())
    }

    if (prefersReducedMotion) {
      renderFrame(1.4)
    } else {
      loop()
    }

    const onResize = () => {
      const width = mount.clientWidth
      const height = mount.clientHeight
      camera.aspect = width / height
      camera.updateProjectionMatrix()
      renderer.setSize(width, height)
      if (prefersReducedMotion) renderFrame(1.4)
    }
    window.addEventListener('resize', onResize)

    return () => {
      observer.disconnect()
      window.removeEventListener('pointermove', onPointerMove)
      window.removeEventListener('resize', onResize)
      cancelAnimationFrame(raf)
      scene.traverse((object) => {
        if (object instanceof THREE.Mesh || object instanceof THREE.Points) {
          object.geometry?.dispose()
          const material = object.material as THREE.Material | THREE.Material[]
          if (Array.isArray(material)) material.forEach((m) => m.dispose())
          else material?.dispose()
        }
      })
      renderer.dispose()
      if (renderer.domElement.parentNode === mount) mount.removeChild(renderer.domElement)
    }
  }, [])

  return <div ref={mountRef} className="absolute inset-0" aria-hidden="true" />
}
