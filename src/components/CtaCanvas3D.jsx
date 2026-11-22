import { useEffect, useRef } from 'react'
import * as THREE from 'three'

export default function CtaCanvas3D() {
  const mountRef = useRef(null)

  useEffect(() => {
    const mount = mountRef.current
    if (!mount) return

    let width = mount.clientWidth || 600
    let height = mount.clientHeight || 450

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100)
    camera.position.set(0, 0, 5.5)

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance'
    })
    renderer.setSize(width, height)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.setClearColor(0x000000, 0)
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    renderer.toneMappingExposure = 1.2
    mount.appendChild(renderer.domElement)

    // Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.8)
    scene.add(ambientLight)

    const pointWhite = new THREE.PointLight(0xffffff, 4.5, 20)
    pointWhite.position.set(3, 4, 4)
    scene.add(pointWhite)

    const pointGreen = new THREE.PointLight(0x00ff88, 4.0, 20)
    pointGreen.position.set(-3, -3, 3)
    scene.add(pointGreen)

    const pointCyan = new THREE.PointLight(0x00e5ff, 4.0, 20)
    pointCyan.position.set(2, -3, 3)
    scene.add(pointCyan)

    // Liquid Glass Torus Knot
    const knotGeo = new THREE.TorusKnotGeometry(1.4, 0.32, 128, 32, 2, 3)
    const knotGlassMat = new THREE.MeshPhysicalMaterial({
      color: 0xffffff,
      transmission: 0.92,
      opacity: 1,
      transparent: true,
      roughness: 0.05,
      ior: 1.5,
      thickness: 2.0,
      clearcoat: 1.0,
      clearcoatRoughness: 0.05,
      emissive: 0x00e5ff,
      emissiveIntensity: 0.25,
      attenuationColor: 0x00ff88,
      attenuationDistance: 1.4
    })
    const knotMesh = new THREE.Mesh(knotGeo, knotGlassMat)
    scene.add(knotMesh)

    // Liquid wireframe refraction highlight
    const wireMat = new THREE.MeshBasicMaterial({
      color: 0x00ff88,
      wireframe: true,
      transparent: true,
      opacity: 0.3
    })
    const wireMesh = new THREE.Mesh(knotGeo, wireMat)
    knotMesh.add(wireMesh)

    // Floating glass micro-droplets
    const dustCount = 80
    const dustPos = new Float32Array(dustCount * 3)
    for (let i = 0; i < dustCount; i++) {
      dustPos[i * 3] = (Math.random() - 0.5) * 8
      dustPos[i * 3 + 1] = (Math.random() - 0.5) * 6
      dustPos[i * 3 + 2] = (Math.random() - 0.5) * 6
    }
    const dustGeo = new THREE.BufferGeometry()
    dustGeo.setAttribute('position', new THREE.BufferAttribute(dustPos, 3))
    const dustMat = new THREE.PointsMaterial({
      color: 0x00e5ff,
      size: 0.08,
      transparent: true,
      opacity: 0.8
    })
    const dustSystem = new THREE.Points(dustGeo, dustMat)
    scene.add(dustSystem)

    // Animation
    let frameId
    let clock = new THREE.Clock()

    const handleResize = () => {
      if (!mount) return
      width = mount.clientWidth || 600
      height = mount.clientHeight || 450
      camera.aspect = width / height
      camera.updateProjectionMatrix()
      renderer.setSize(width, height)
    }
    window.addEventListener('resize', handleResize)

    const animate = () => {
      frameId = requestAnimationFrame(animate)
      const elapsed = clock.getElapsedTime()

      knotMesh.rotation.x = elapsed * 0.25
      knotMesh.rotation.y = elapsed * 0.35
      dustSystem.rotation.y = -elapsed * 0.08

      const liquidWave = 1 + Math.sin(elapsed * 1.5) * 0.03
      knotMesh.scale.set(liquidWave, liquidWave, liquidWave)

      renderer.render(scene, camera)
    }
    animate()

    return () => {
      cancelAnimationFrame(frameId)
      window.removeEventListener('resize', handleResize)
      renderer.dispose()
      if (mount.contains(renderer.domElement)) {
        mount.removeChild(renderer.domElement)
      }
    }
  }, [])

  return (
    <div
      ref={mountRef}
      className="cta-canvas-3d"
      style={{
        position: 'absolute',
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        width: '500px',
        height: '450px',
        zIndex: 0,
        pointerEvents: 'none',
        opacity: 0.5
      }}
    />
  )
}
