import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { useReducedMotion } from '../hooks/useReducedMotion';

function createGlowSpriteTexture(): THREE.CanvasTexture | null {
  const canvas = document.createElement('canvas');
  canvas.width = 64;
  canvas.height = 64;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  const gradient = ctx.createRadialGradient(32, 32, 2, 32, 32, 30);
  gradient.addColorStop(0, 'rgba(255,255,255,1)');
  gradient.addColorStop(0.35, 'rgba(255,255,255,0.8)');
  gradient.addColorStop(1, 'rgba(255,255,255,0)');

  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, 64, 64);

  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  return texture;
}

/**
 * Lightweight Three.js rotating 3D glowing particle sphere for the Contact section.
 * Reduces particle count on mobile and renders statically under prefers-reduced-motion.
 */
export function ParticleSphere() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const width = container.clientWidth || 320;
    const height = container.clientHeight || 320;
    const isMobile = window.innerWidth < 768;
    const count = isMobile ? 140 : 280;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.z = 3.6;

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: 'low-power',
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    container.appendChild(renderer.domElement);

    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);

    const palette = [
      new THREE.Color('#E11D1D'),
      new THREE.Color('#FF5A1F'),
      new THREE.Color('#FFFFFF'),
      new THREE.Color('#FF8A65'),
    ];

    // Fibonacci sphere distribution for even 3D placement
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));
    const radius = 1.25;

    for (let i = 0; i < count; i++) {
      const y = 1 - (i / (count - 1)) * 2;
      const r = Math.sqrt(Math.max(0, 1 - y * y));
      const theta = goldenAngle * i;

      positions[i * 3] = Math.cos(theta) * r * radius;
      positions[i * 3 + 1] = y * radius;
      positions[i * 3 + 2] = Math.sin(theta) * r * radius;

      const color = palette[i % palette.length];
      colors[i * 3] = color.r;
      colors[i * 3 + 1] = color.g;
      colors[i * 3 + 2] = color.b;
    }

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const sprite = createGlowSpriteTexture();
    const material = new THREE.PointsMaterial({
      size: isMobile ? 0.14 : 0.12,
      map: sprite ?? undefined,
      vertexColors: true,
      transparent: true,
      opacity: 0.92,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });

    const points = new THREE.Points(geometry, material);
    scene.add(points);

    let rafId = 0;
    const renderFrame = () => {
      renderer.render(scene, camera);
    };

    const animate = () => {
      points.rotation.y += 0.0045;
      points.rotation.x += 0.0015;
      renderFrame();
      rafId = requestAnimationFrame(animate);
    };

    if (prefersReducedMotion) {
      points.rotation.y = 0.6;
      points.rotation.x = 0.25;
      renderFrame();
    } else {
      animate();
    }

    const handleResize = () => {
      if (!container) return;
      const nextW = container.clientWidth || 320;
      const nextH = container.clientHeight || 320;
      camera.aspect = nextW / nextH;
      camera.updateProjectionMatrix();
      renderer.setSize(nextW, nextH);
      if (prefersReducedMotion) renderFrame();
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      if (rafId) cancelAnimationFrame(rafId);
      geometry.dispose();
      material.dispose();
      sprite?.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [prefersReducedMotion]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="mx-auto h-[260px] w-[260px] sm:h-[320px] sm:w-[320px] lg:h-[350px] lg:w-[350px]"
    />
  );
}
