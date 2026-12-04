'use client';

import { useEffect, useRef, useState } from 'react';

const THREE_CDNS = [
  '/js/three.min.js',
  'https://cdnjs.cloudflare.com/ajax/libs/three.js/0.158.0/three.min.js',
  'https://cdn.jsdelivr.net/npm/three@0.158.0/build/three.min.js',
];

function loadThreeFrom(src: string): Promise<any> {
  const w = window as any;
  if (w.THREE) return Promise.resolve(w.THREE);
  return new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = src;
    script.async = true;
    const timer = setTimeout(() => reject(new Error('three load timeout: ' + src)), 20000);
    script.onload = () => {
      clearTimeout(timer);
      if ((window as any).THREE) resolve((window as any).THREE);
      else reject(new Error('three missing after load: ' + src));
    };
    script.onerror = () => {
      clearTimeout(timer);
      reject(new Error('three load failed: ' + src));
    };
    document.head.appendChild(script);
  });
}

async function loadThree(): Promise<any> {
  if (typeof window === 'undefined') throw new Error('no window');
  const w = window as any;
  if (w.THREE) return w.THREE;
  let lastError: Error | null = null;
  for (const src of THREE_CDNS) {
    try {
      return await loadThreeFrom(src);
    } catch (e) {
      lastError = e as Error;
    }
  }
  throw lastError || new Error('three failed on all CDNs');
}

function ridgeHeight(x: number, z: number): number {
  const n =
    2.4 * Math.sin(x * 0.32) * Math.cos(z * 0.28) +
    1.5 * Math.sin(x * 0.85 + z * 0.6) +
    0.9 * Math.sin(x * 1.7 - z * 1.1) +
    0.5 * Math.cos(z * 2.1);
  const edge = Math.max(0, 1 - (x * x) / 130 - (z * z) / 90);
  return n * edge;
}

export default function Mountain3D() {
  const mountRef = useRef<HTMLDivElement>(null);
  const [failed, setFailed] = useState(false);
  const [failedReason, setFailedReason] = useState('');
  const [ready, setReady] = useState(false);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let cancelled = false;
    let raf = 0;
    let renderer: any;
    let cleanup: (() => void) | null = null;
    setFailed(false);
    setFailedReason('');
    setReady(false);

    const probe = document.createElement('canvas');
    const gl = probe.getContext('webgl2') || probe.getContext('webgl');
    if (!gl) {
      setFailed(true);
      setFailedReason('This browser has no WebGL, so the 3D model cannot start here.');
      return;
    }

    loadThree()
      .then((THREE) => {
        if (cancelled || !mountRef.current) return;
        const mount = mountRef.current;
        const width = mount.clientWidth;
        const height = mount.clientHeight;

        const scene = new THREE.Scene();
        scene.fog = new THREE.Fog(0xfbfbf9, 14, 30);

        const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
        camera.position.set(0, 7.5, 15);
        camera.lookAt(0, 0.5, 0);

        renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
        renderer.setSize(width, height);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        mount.appendChild(renderer.domElement);

        scene.add(new THREE.HemisphereLight(0xfbfbf9, 0x15221e, 0.9));
        const sun = new THREE.DirectionalLight(0xffffff, 1.1);
        sun.position.set(6, 10, 4);
        scene.add(sun);

        const group = new THREE.Group();
        scene.add(group);

        const geo = new THREE.PlaneGeometry(26, 18, 64, 44);
        geo.rotateX(-Math.PI / 2);
        const pos = geo.attributes.position;
        const colors = new Float32Array(pos.count * 3);
        const teal = new THREE.Color(0x0f6b5c);
        const pine = new THREE.Color(0x15221e);
        const mist = new THREE.Color(0xf2efe9);
        const c = new THREE.Color();
        for (let i = 0; i < pos.count; i++) {
          const x = pos.getX(i);
          const z = pos.getZ(i);
          const h = ridgeHeight(x, z);
          pos.setY(i, h);
          const t = Math.max(0, Math.min(1, (h + 1.5) / 5.5));
          if (t < 0.45) c.copy(teal).lerp(pine, t / 0.45);
          else c.copy(pine).lerp(mist, (t - 0.45) / 0.55);
          colors[i * 3] = c.r;
          colors[i * 3 + 1] = c.g;
          colors[i * 3 + 2] = c.b;
        }
        geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
        geo.computeVertexNormals();
        const terrain = new THREE.Mesh(
          geo,
          new THREE.MeshStandardMaterial({ vertexColors: true, flatShading: true, roughness: 0.95 })
        );
        group.add(terrain);

        const markerGeo = new THREE.SphereGeometry(0.22, 16, 16);
        const markerMat = new THREE.MeshStandardMaterial({ color: 0x8f530b, emissive: 0x8f530b, emissiveIntensity: 0.5 });
        const peaks = [
          { x: -7, z: -3, label: 'Dawki valley' },
          { x: 1.5, z: -5.5, label: 'Sohra plateau' },
          { x: 7.5, z: 2.5, label: 'Laitlum ridge' },
        ];
        const markers = peaks.map((p) => {
          const m = new THREE.Mesh(markerGeo, markerMat);
          m.position.set(p.x, ridgeHeight(p.x, p.z) + 0.35, p.z);
          group.add(m);
          return m;
        });

        const particleCount = 220;
        const pGeo = new THREE.BufferGeometry();
        const pPos = new Float32Array(particleCount * 3);
        for (let i = 0; i < particleCount; i++) {
          pPos[i * 3] = (Math.random() - 0.5) * 26;
          pPos[i * 3 + 1] = Math.random() * 5 + 0.5;
          pPos[i * 3 + 2] = (Math.random() - 0.5) * 18;
        }
        pGeo.setAttribute('position', new THREE.BufferAttribute(pPos, 3));
        const mistPoints = new THREE.Points(
          pGeo,
          new THREE.PointsMaterial({ color: 0xffffff, size: 0.14, transparent: true, opacity: 0.7 })
        );
        group.add(mistPoints);

        let targetRotY = 0;
        let rotY = 0;
        let dragging = false;
        let lastX = 0;
        let autoSpin = true;

        const onDown = (e: PointerEvent) => {
          dragging = true;
          lastX = e.clientX;
          autoSpin = false;
          mount.style.cursor = 'grabbing';
        };
        const onMove = (e: PointerEvent) => {
          if (!dragging) return;
          targetRotY += (e.clientX - lastX) * 0.006;
          lastX = e.clientX;
        };
        const onUp = () => {
          dragging = false;
          mount.style.cursor = 'grab';
          setTimeout(() => {
            autoSpin = true;
          }, 4000);
        };
        mount.style.cursor = 'grab';
        mount.style.touchAction = 'pan-y';
        mount.addEventListener('pointerdown', onDown);
        window.addEventListener('pointermove', onMove);
        window.addEventListener('pointerup', onUp);

        const onResize = () => {
          const w = mount.clientWidth;
          const h = mount.clientHeight;
          camera.aspect = w / h;
          camera.updateProjectionMatrix();
          renderer.setSize(w, h);
        };
        window.addEventListener('resize', onResize);

        const clock = new THREE.Clock();
        const animate = () => {
          raf = requestAnimationFrame(animate);
          const t = clock.getElapsedTime();
          if (autoSpin) targetRotY += 0.0012;
          rotY += (targetRotY - rotY) * 0.06;
          group.rotation.y = rotY;
          mistPoints.position.y = Math.sin(t * 0.25) * 0.3;
          markers.forEach((m, i) => {
            const s = 1 + Math.sin(t * 2 + i * 2.1) * 0.25;
            m.scale.set(s, s, s);
          });
          renderer.render(scene, camera);
        };
        animate();
        setReady(true);

        cleanup = () => {
          cancelAnimationFrame(raf);
          mount.removeEventListener('pointerdown', onDown);
          window.removeEventListener('pointermove', onMove);
          window.removeEventListener('pointerup', onUp);
          window.removeEventListener('resize', onResize);
          geo.dispose();
          renderer.dispose();
          if (renderer.domElement.parentNode === mount) mount.removeChild(renderer.domElement);
        };
      })
      .catch((e: Error) => {
        if (!cancelled) {
          setFailed(true);
          setFailedReason('The 3D model library did not load: ' + (e?.message || 'unknown error'));
        }
      });

    return () => {
      cancelled = true;
      cancelAnimationFrame(raf);
      if (cleanup) cleanup();
    };
  }, [attempt]);

  if (failed) {
    return (
      <div className="relative w-full h-[420px] md:h-[520px] rounded-xl overflow-hidden border border-stoneBorder">
        <img
          src="/images/dawki-umngot-hero.webp"
          alt="Clear winter water on the Umngot River in Dawki, Meghalaya"
          className="w-full h-full object-cover"
        />
        <div className="absolute bottom-0 left-0 right-0 bg-pineInk/85 text-cloudPaper px-4 py-4">
          <p className="text-sm">
            {failedReason || '3D needs WebGL and a network connection for the model library, so here is the Dawki photo instead.'}
          </p>
          <button
            type="button"
            onClick={() => setAttempt((a) => a + 1)}
            className="mt-3 inline-flex items-center bg-umngotTeal text-white text-sm font-semibold px-4 py-2.5 rounded-md hover:bg-umngotTealDark transition-colors"
          >
            Retry the 3D hills
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="relative">
      <div
        ref={mountRef}
        className="relative w-full h-[420px] md:h-[520px] rounded-xl overflow-hidden border border-stoneBorder bg-gradient-to-b from-cloudPaper to-mistSurface"
        role="img"
        aria-label="Interactive low-poly 3D model of the Meghalaya hills, drag to rotate"
      />
      {!ready && (
        <p className="absolute inset-0 flex items-center justify-center text-pineMuted text-sm">
          Building the hills in 3D...
        </p>
      )}
      <div className="flex flex-wrap gap-2 mt-3">
        <span className="text-xs font-bold bg-sohraTint text-sohraAmber px-3 py-1.5 rounded-full">Drag to rotate</span>
        <span className="text-xs font-semibold bg-mistSurface text-pineMuted px-3 py-1.5 rounded-full">Dawki valley</span>
        <span className="text-xs font-semibold bg-mistSurface text-pineMuted px-3 py-1.5 rounded-full">Sohra plateau</span>
        <span className="text-xs font-semibold bg-mistSurface text-pineMuted px-3 py-1.5 rounded-full">Laitlum ridge</span>
      </div>
    </div>
  );
}
