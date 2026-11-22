import { useEffect, useRef } from 'react'
import * as THREE from 'three'

export default function HeroCanvas3D() {
  const mountRef = useRef(null)

  useEffect(() => {
    const mount = mountRef.current
    if (!mount) return

    let width = mount.clientWidth || window.innerWidth * 0.58
    let height = mount.clientHeight || window.innerHeight

    // 1. Scene
    const scene = new THREE.Scene()

    // 2. Camera
    const camera = new THREE.PerspectiveCamera(50, width / height, 0.1, 1000)
    camera.position.set(0, 0, 6.8)

    // 3. High-Quality WebGL Renderer for Physical Glass
    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance'
    })
    renderer.setSize(width, height)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.setClearColor(0x000000, 0)
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    renderer.toneMappingExposure = 1.3
    mount.appendChild(renderer.domElement)

    // 4. Lighting for Glass Caustics & Refraction
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.9)
    scene.add(ambientLight)

    const keyLight = new THREE.DirectionalLight(0xffffff, 2.0)
    keyLight.position.set(5, 8, 6)
    scene.add(keyLight)

    const greenPoint = new THREE.PointLight(0x00ff88, 5, 25)
    greenPoint.position.set(4, 3, 3)
    scene.add(greenPoint)

    const cyanPoint = new THREE.PointLight(0x00e5ff, 4.5, 25)
    cyanPoint.position.set(-4, -3, 2)
    scene.add(cyanPoint)

    const rimLight = new THREE.PointLight(0xffffff, 3.5, 15)
    rimLight.position.set(0, -4, -3)
    scene.add(rimLight)

    // Main Interactive 3D Group
    const liquidGroup = new THREE.Group()
    scene.add(liquidGroup)

    // 5. Outer Liquid Glass Sphere / Fluid Orb
    const outerGeo = new THREE.IcosahedronGeometry(2.35, 3)
    const liquidGlassMat = new THREE.MeshPhysicalMaterial({
      color: 0xffffff,
      transmission: 0.92,
      opacity: 1,
      transparent: true,
      roughness: 0.05,
      ior: 1.52,
      thickness: 2.2,
      specularIntensity: 1.0,
      specularColor: 0xffffff,
      clearcoat: 1.0,
      clearcoatRoughness: 0.04,
      attenuationColor: 0x00e5ff,
      attenuationDistance: 1.2
    })
    const outerGlassMesh = new THREE.Mesh(outerGeo, liquidGlassMat)
    liquidGroup.add(outerGlassMesh)

    // Liquid Glass Wireframe Edge Refraction (Luminous emerald edge)
    const edgeMat = new THREE.MeshBasicMaterial({
      color: 0x00ff88,
      wireframe: true,
      transparent: true,
      opacity: 0.28
    })
    const edgeMesh = new THREE.Mesh(outerGeo, edgeMat)
    liquidGroup.add(edgeMesh)

    // 6. Inner Liquid Nucleus (Emerald & Cyan Fluid Droplet)
    const coreGeo = new THREE.DodecahedronGeometry(1.25, 2)
    const innerLiquidMat = new THREE.MeshPhysicalMaterial({
      color: 0x02161e,
      emissive: 0x00ff88,
      emissiveIntensity: 0.55,
      transmission: 0.75,
      roughness: 0.12,
      metalness: 0.1,
      ior: 1.45,
      thickness: 1.8,
      transparent: true,
      opacity: 0.9,
      clearcoat: 1.0,
      clearcoatRoughness: 0.08
    })
    const coreMesh = new THREE.Mesh(coreGeo, innerLiquidMat)
    liquidGroup.add(coreMesh)

    // Inner White Caustic Ring
    const innerCausticGeo = new THREE.IcosahedronGeometry(1.28, 1)
    const innerCausticMat = new THREE.MeshBasicMaterial({
      color: 0xffffff,
      wireframe: true,
      transparent: true,
      opacity: 0.35
    })
    const innerCausticMesh = new THREE.Mesh(innerCausticGeo, innerCausticMat)
    liquidGroup.add(innerCausticMesh)

    // 7. Liquid Glass Torus Rings (Fluid Concentric Ripples)
    const ring1Geo = new THREE.TorusGeometry(3.2, 0.04, 32, 120)
    const ring1Mat = new THREE.MeshPhysicalMaterial({
      color: 0xffffff,
      transmission: 0.9,
      roughness: 0.04,
      ior: 1.5,
      thickness: 1.5,
      clearcoat: 1.0,
      transparent: true,
      opacity: 0.9,
      emissive: 0x00ff88,
      emissiveIntensity: 0.25
    })
    const ring1 = new THREE.Mesh(ring1Geo, ring1Mat)
    ring1.rotation.x = Math.PI / 3.2
    ring1.rotation.y = Math.PI / 8
    liquidGroup.add(ring1)

    const ring2Geo = new THREE.TorusGeometry(3.7, 0.03, 32, 120)
    const ring2Mat = new THREE.MeshPhysicalMaterial({
      color: 0xffffff,
      transmission: 0.9,
      roughness: 0.04,
      ior: 1.5,
      thickness: 1.5,
      clearcoat: 1.0,
      transparent: true,
      opacity: 0.85,
      emissive: 0x00e5ff,
      emissiveIntensity: 0.25
    })
    const ring2 = new THREE.Mesh(ring2Geo, ring2Mat)
    ring2.rotation.x = -Math.PI / 3.6
    ring2.rotation.y = -Math.PI / 5
    liquidGroup.add(ring2)

    // 8. Orbiting Liquid Glass Droplets / Bubbles
    const droplets = []
    const dropletCount = 7
    const dropletColors = [0x00ff88, 0x00e5ff, 0xffffff, 0x00ff88, 0x00e5ff, 0xffffff, 0x00ff88]

    for (let i = 0; i < dropletCount; i++) {
      const dropGeo = new THREE.SphereGeometry(0.12 + (i % 3) * 0.04, 24, 24)
      const dropMat = new THREE.MeshPhysicalMaterial({
        color: 0xffffff,
        emissive: dropletColors[i],
        emissiveIntensity: 0.6,
        transmission: 0.85,
        roughness: 0.05,
        ior: 1.45,
        thickness: 1.2,
        clearcoat: 1.0,
        transparent: true,
        opacity: 0.95
      })
      const dropMesh = new THREE.Mesh(dropGeo, dropMat)
      scene.add(dropMesh)
      droplets.push({
        mesh: dropMesh,
        radius: 3.2 + (i % 3) * 0.5,
        speed: 0.35 + i * 0.12,
        angleOffset: (i * Math.PI * 2) / dropletCount,
        tilt: (i * Math.PI) / 3.5
      })
    }

    // 9. Floating Liquid Caustic Particles
    const particleCount = 260
    const positions = new Float32Array(particleCount * 3)
    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 16
      positions[i * 3 + 1] = (Math.random() - 0.5) * 14
      positions[i * 3 + 2] = (Math.random() - 0.5) * 12
    }
    const particleGeo = new THREE.BufferGeometry()
    particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3))

    // Crisp Glass Bubble Particle Texture
    const canvas = document.createElement('canvas')
    canvas.width = 64
    canvas.height = 64
    const ctx = canvas.getContext('2d')
    const gradient = ctx.createRadialGradient(32, 32, 0, 32, 32, 32)
    gradient.addColorStop(0, 'rgba(255, 255, 255, 1)')
    gradient.addColorStop(0.3, 'rgba(0, 229, 255, 0.85)')
    gradient.addColorStop(0.7, 'rgba(0, 255, 136, 0.4)')
    gradient.addColorStop(1, 'rgba(0, 0, 0, 0)')
    ctx.fillStyle = gradient
    ctx.fillRect(0, 0, 64, 64)
    const particleTexture = new THREE.CanvasTexture(canvas)

    const particleMat = new THREE.PointsMaterial({
      color: 0xffffff,
      size: 0.22,
      map: particleTexture,
      transparent: true,
      opacity: 0.8,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    })
    const particles = new THREE.Points(particleGeo, particleMat)
    scene.add(particles)

    // 10. Mouse Interaction with Fluid Spring Lag
    let mouseX = 0
    let mouseY = 0
    let targetX = 0
    let targetY = 0

    const handleMouseMove = (e) => {
      targetX = (e.clientX / window.innerWidth - 0.5) * 2
      targetY = -(e.clientY / window.innerHeight - 0.5) * 2
    }
    window.addEventListener('mousemove', handleMouseMove)

    // Resize
    const handleResize = () => {
      if (!mount) return
      width = mount.clientWidth || window.innerWidth * 0.58
      height = mount.clientHeight || window.innerHeight
      camera.aspect = width / height
      camera.updateProjectionMatrix()
      renderer.setSize(width, height)
    }
    window.addEventListener('resize', handleResize)

    // 11. Animation Loop with Fluid Wave Wobble
    let frameId
    let clock = new THREE.Clock()

    const animate = () => {
      frameId = requestAnimationFrame(animate)
      const elapsed = clock.getElapsedTime()

      // Smooth fluid spring lag
      mouseX += (targetX - mouseX) * 0.045
      mouseY += (targetY - mouseY) * 0.045

      // Core rotation with fluid precession
      liquidGroup.rotation.y = elapsed * 0.22 + mouseX * 0.45
      liquidGroup.rotation.x = Math.sin(elapsed * 0.12) * 0.18 + mouseY * 0.35

      outerGlassMesh.rotation.y += 0.003
      outerGlassMesh.rotation.z += 0.002
      edgeMesh.rotation.y += 0.003
      edgeMesh.rotation.z += 0.002

      coreMesh.rotation.y -= 0.006
      coreMesh.rotation.x -= 0.004
      innerCausticMesh.rotation.y -= 0.006
      innerCausticMesh.rotation.x -= 0.004

      ring1.rotation.z = elapsed * 0.14
      ring2.rotation.z = -elapsed * 0.11

      // Fluid breathing pulsation (liquid expansion & contraction)
      const fluidPulse1 = 1 + Math.sin(elapsed * 1.6) * 0.035
      const fluidPulse2 = 1 + Math.cos(elapsed * 1.8) * 0.04
      outerGlassMesh.scale.set(fluidPulse1, fluidPulse2, fluidPulse1)
      edgeMesh.scale.set(fluidPulse1, fluidPulse2, fluidPulse1)

      const corePulse = 1 + Math.sin(elapsed * 2.2) * 0.05
      coreMesh.scale.set(corePulse, corePulse, corePulse)
      innerCausticMesh.scale.set(corePulse, corePulse, corePulse)

      // Orbiting fluid droplets with sinusoidal floating elevation
      droplets.forEach((drop) => {
        const ang = elapsed * drop.speed + drop.angleOffset
        const x = Math.cos(ang) * drop.radius
        const z = Math.sin(ang) * drop.radius
        const y = Math.sin(ang * 1.6 + drop.tilt) * (drop.radius * 0.42)
        drop.mesh.position.set(x, y, z)
        // Gentle droplet scaling (fluid surface tension)
        const dropScale = 1 + Math.sin(elapsed * 3 + drop.angleOffset) * 0.08
        drop.mesh.scale.set(dropScale, dropScale, dropScale)
      })

      // Particle drift
      particles.rotation.y = elapsed * 0.025
      particles.rotation.x = Math.sin(elapsed * 0.02) * 0.06

      renderer.render(scene, camera)
    }
    animate()

    return () => {
      cancelAnimationFrame(frameId)
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('resize', handleResize)
      renderer.dispose()
      particleTexture.dispose()
      if (mount.contains(renderer.domElement)) {
        mount.removeChild(renderer.domElement)
      }
    }
  }, [])

  return (
    <div
      ref={mountRef}
      className="hero-canvas-3d"
      style={{
        position: 'absolute',
        top: 0,
        right: 0,
        width: '58%',
        height: '100%',
        zIndex: 1,
        pointerEvents: 'none',
        overflow: 'hidden'
      }}
    />
  )
}
