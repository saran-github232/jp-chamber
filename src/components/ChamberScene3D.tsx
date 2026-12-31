import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

function createSoftParticleTexture(): THREE.CanvasTexture {
  const size = 64;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
    grad.addColorStop(0, 'rgba(230, 201, 141, 0.95)');
    grad.addColorStop(0.35, 'rgba(199, 167, 108, 0.45)');
    grad.addColorStop(1, 'rgba(199, 167, 108, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

/**
 * Interactive Three.js background sculpture for the JP Law Chamber hero.
 * Uses soft radial dust motes, pauses rAF when hidden, handles WebGL context
 * loss gracefully, replaces deprecated THREE.Clock with performance.now(),
 * and respects prefers-reduced-motion including on window resize.
 */
export function ChamberScene3D() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [fallback, setFallback] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let prefersReduced = motionQuery.matches;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setFallback(true);
      return;
    }

    const canvas = renderer.domElement;
    const onContextLost = (e: Event) => {
      e.preventDefault();
      setFallback(true);
    };
    canvas.addEventListener('webglcontextlost', onContextLost, false);

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.setClearColor(0x000000, 0);
    container.appendChild(canvas);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(0, 0.1, 12.5);

    const ambient = new THREE.AmbientLight(0xd9e8df, 0.42);
    scene.add(ambient);

    const hemi = new THREE.HemisphereLight(0xf6e6c3, 0x0b2923, 0.72);
    hemi.position.set(0, 12, 0);
    scene.add(hemi);

    const keyLight = new THREE.DirectionalLight(0xf8e2b0, 2.2);
    keyLight.position.set(7, 8, 9);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x6fa692, 1.3);
    rimLight.position.set(-8, -3, -6);
    scene.add(rimLight);

    const warmPoint = new THREE.PointLight(0xd4b77d, 16, 28, 2);
    warmPoint.position.set(1.2, 2.0, 6);
    scene.add(warmPoint);

    const monument = new THREE.Group();
    scene.add(monument);

    const brassMaterial = new THREE.MeshStandardMaterial({
      color: new THREE.Color('#c7a76c'),
      metalness: 0.88,
      roughness: 0.34,
      transparent: true,
      opacity: 0.22,
    });

    const brassBrightMaterial = new THREE.MeshStandardMaterial({
      color: new THREE.Color('#e6c98d'),
      metalness: 0.92,
      roughness: 0.26,
      transparent: true,
      opacity: 0.3,
    });

    const emeraldGlassRing = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#1b5143'),
      metalness: 0.35,
      roughness: 0.34,
      clearcoat: 0.8,
      clearcoatRoughness: 0.22,
      transparent: true,
      opacity: 0.24,
    });

    const outerRingGeo = new THREE.TorusGeometry(4.35, 0.042, 20, 140);
    const outerRing = new THREE.Mesh(outerRingGeo, brassMaterial);
    monument.add(outerRing);

    const midBandGeo = new THREE.TorusGeometry(3.45, 0.13, 24, 128);
    const midBand = new THREE.Mesh(midBandGeo, emeraldGlassRing);
    monument.add(midBand);

    const meridianGeo = new THREE.TorusGeometry(3.15, 0.024, 16, 128);
    const meridian = new THREE.Mesh(meridianGeo, brassBrightMaterial);
    meridian.rotation.x = Math.PI * 0.34;
    meridian.rotation.y = Math.PI * 0.18;
    monument.add(meridian);

    const meridian2Geo = new THREE.TorusGeometry(2.65, 0.02, 16, 128);
    const meridian2 = new THREE.Mesh(meridian2Geo, brassMaterial);
    meridian2.rotation.x = -Math.PI * 0.28;
    meridian2.rotation.y = Math.PI * 0.42;
    monument.add(meridian2);

    const tickGroup = new THREE.Group();
    const tickGeo = new THREE.BoxGeometry(0.026, 0.2, 0.026);
    const tickCount = 36;
    for (let i = 0; i < tickCount; i++) {
      const angle = (i / tickCount) * Math.PI * 2;
      const tick = new THREE.Mesh(tickGeo, i % 3 === 0 ? brassBrightMaterial : brassMaterial);
      const radius = 4.6;
      tick.position.set(Math.cos(angle) * radius, Math.sin(angle) * radius, 0);
      tick.rotation.z = angle - Math.PI / 2;
      tick.scale.y = i % 3 === 0 ? 1.5 : 0.7;
      tickGroup.add(tick);
    }
    monument.add(tickGroup);

    const coreGeo = new THREE.OctahedronGeometry(0.84, 0);
    const coreMeshMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#c7a76c'),
      metalness: 0.9,
      roughness: 0.28,
      wireframe: true,
      transparent: true,
      opacity: 0.16,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMeshMat);
    monument.add(coreMesh);

    const innerSolidGeo = new THREE.OctahedronGeometry(0.42, 0);
    const innerSolid = new THREE.Mesh(innerSolidGeo, brassBrightMaterial);
    monument.add(innerSolid);

    // Soft circular bokeh dust motes (hidden on narrow mobile screens for clean copy)
    const particleCount = 72;
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 20;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 11;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 9 - 2;
    }
    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const particleTex = createSoftParticleTexture();
    const particleMat = new THREE.PointsMaterial({
      map: particleTex,
      color: 0xe6c98d,
      size: 0.18,
      transparent: true,
      opacity: 0.26,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    const pointer = { x: 0, y: 0, targetX: 0, targetY: 0 };
    const handlePointerMove = (e: PointerEvent) => {
      if (prefersReduced) return;
      pointer.targetX = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.targetY = -((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener('pointermove', handlePointerMove, { passive: true });

    const renderOnce = () => {
      renderer.render(scene, camera);
    };

    const updateLayout = () => {
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      if (w < 768) {
        monument.position.set(1.2, 1.4, -4.0);
        monument.scale.setScalar(0.62);
        particles.visible = false;
      } else if (w < 1100) {
        monument.position.set(0.95, 0.2, -2.6);
        monument.scale.setScalar(0.84);
        particles.visible = true;
      } else {
        monument.position.set(1.35, 0.05, -2.2);
        monument.scale.setScalar(1.0);
        particles.visible = true;
      }
      renderOnce();
    };
    updateLayout();
    window.addEventListener('resize', updateLayout);

    let animId: number | null = null;
    const startTime = performance.now();

    const stopLoop = () => {
      if (animId !== null) {
        cancelAnimationFrame(animId);
        animId = null;
      }
    };

    const tick = (now: number) => {
      if (document.hidden || prefersReduced) {
        stopLoop();
        return;
      }
      const elapsed = (now - startTime) * 0.001;

      pointer.x += (pointer.targetX - pointer.x) * 0.04;
      pointer.y += (pointer.targetY - pointer.y) * 0.04;

      outerRing.rotation.z = elapsed * 0.03;
      tickGroup.rotation.z = -elapsed * 0.015;
      meridian.rotation.y = Math.PI * 0.18 + elapsed * 0.09;
      meridian.rotation.x = Math.PI * 0.34 + Math.sin(elapsed * 0.18) * 0.07;
      meridian2.rotation.x = -Math.PI * 0.28 + elapsed * 0.08;
      coreMesh.rotation.y = elapsed * 0.14;
      coreMesh.rotation.x = elapsed * 0.09;
      innerSolid.rotation.y = -elapsed * 0.2;
      innerSolid.rotation.z = elapsed * 0.1;
      particles.rotation.y = elapsed * 0.01;
      particles.rotation.x = Math.sin(elapsed * 0.07) * 0.03;

      monument.rotation.y = pointer.x * 0.18;
      monument.rotation.x = -pointer.y * 0.12;
      warmPoint.position.x = 1.2 + pointer.x * 2.2;
      warmPoint.position.y = 2.0 + pointer.y * 1.6;

      renderer.render(scene, camera);
      animId = requestAnimationFrame(tick);
    };

    const startLoop = () => {
      if (!document.hidden && !prefersReduced && animId === null) {
        animId = requestAnimationFrame(tick);
      }
    };

    const onVisibility = () => {
      if (document.hidden) {
        stopLoop();
      } else {
        startLoop();
      }
    };

    const onMotionChange = (e: MediaQueryListEvent) => {
      prefersReduced = e.matches;
      if (prefersReduced) {
        stopLoop();
        renderOnce();
      } else {
        startLoop();
      }
    };

    document.addEventListener('visibilitychange', onVisibility);
    motionQuery.addEventListener('change', onMotionChange);

    if (prefersReduced) {
      renderOnce();
    } else {
      startLoop();
    }

    return () => {
      stopLoop();
      canvas.removeEventListener('webglcontextlost', onContextLost);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('resize', updateLayout);
      document.removeEventListener('visibilitychange', onVisibility);
      motionQuery.removeEventListener('change', onMotionChange);
      renderer.dispose();
      outerRingGeo.dispose();
      midBandGeo.dispose();
      meridianGeo.dispose();
      meridian2Geo.dispose();
      tickGeo.dispose();
      coreGeo.dispose();
      innerSolidGeo.dispose();
      particleGeo.dispose();
      particleTex.dispose();
      brassMaterial.dispose();
      brassBrightMaterial.dispose();
      emeraldGlassRing.dispose();
      coreMeshMat.dispose();
      particleMat.dispose();
      if (canvas.parentNode === container) {
        container.removeChild(canvas);
      }
    };
  }, []);

  if (fallback) {
    return (
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute right-[-120px] top-1/2 -translate-y-1/2 w-[520px] h-[520px] rounded-full border border-[#C7A76C]/20" />
        <div className="absolute right-4 top-1/2 -translate-y-1/2 w-[360px] h-[360px] rounded-full border border-[#C7A76C]/15" />
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 w-full h-full overflow-hidden"
    />
  );
}
