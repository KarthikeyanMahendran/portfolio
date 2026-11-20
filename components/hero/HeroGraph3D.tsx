'use client';

import { Canvas, useFrame } from '@react-three/fiber';
import { Html } from '@react-three/drei';
import { useEffect, useMemo, useRef, useState } from 'react';
import type { RefObject } from 'react';
import * as THREE from 'three';
import { readToken, useInView } from '@/lib/hooks';
import { usePrefs } from '@/lib/prefs';
import { heroEdges, heroGraphLabel, heroNodes } from './graphData';
import styles from './Hero.module.css';

interface Palette {
  accent: THREE.Color;
  edge: THREE.Color;
  node: THREE.Color;
}

const RADIUS = 2.1;
const PACKETS_PER_EDGE = 2;

/** Evenly spread points on a sphere (Fibonacci lattice). */
function spherePoints(n: number, r: number): THREE.Vector3[] {
  const golden = Math.PI * (3 - Math.sqrt(5));
  return Array.from({ length: n }, (_, i) => {
    const y = 1 - (i / (n - 1)) * 2;
    const radius = Math.sqrt(1 - y * y);
    const theta = golden * i;
    return new THREE.Vector3(Math.cos(theta) * radius * r, y * r, Math.sin(theta) * radius * r);
  });
}

function makeGlowTexture(): THREE.Texture {
  const size = 64;
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const g = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
    g.addColorStop(0, 'rgba(255,255,255,1)');
    g.addColorStop(0.25, 'rgba(255,255,255,0.45)');
    g.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, size, size);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function Network({
  palette,
  pointer,
}: {
  palette: Palette;
  pointer: RefObject<{ x: number; y: number }>;
}) {
  const tilt = useRef<THREE.Group>(null);
  const spin = useRef<THREE.Group>(null);
  const packetsRef = useRef<THREE.InstancedMesh>(null);
  const [hovered, setHovered] = useState<number | null>(null);

  const positions = useMemo(() => spherePoints(heroNodes.length, RADIUS), []);
  const index = useMemo(() => new Map(heroNodes.map((n, i) => [n, i])), []);
  const edges = useMemo(
    () =>
      heroEdges
        .map(([a, b]) => [index.get(a), index.get(b)] as const)
        .filter((e): e is readonly [number, number] => e[0] !== undefined && e[1] !== undefined),
    [index],
  );

  const edgeGeometry = useMemo(() => {
    const pts: number[] = [];
    for (const [a, b] of edges) {
      const p = positions[a];
      const q = positions[b];
      if (p && q) pts.push(p.x, p.y, p.z, q.x, q.y, q.z);
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(pts, 3));
    return geo;
  }, [edges, positions]);

  const packets = useMemo(
    () =>
      edges.flatMap((_, e) =>
        Array.from({ length: PACKETS_PER_EDGE }, (_, k) => ({
          edge: e,
          offset: k / PACKETS_PER_EDGE + Math.random() * 0.2,
          speed: 0.12 + Math.random() * 0.12,
          reverse: Math.random() > 0.5,
        })),
      ),
    [edges],
  );

  const glow = useMemo(() => makeGlowTexture(), []);
  const dummy = useMemo(() => new THREE.Object3D(), []);

  useEffect(
    () => () => {
      edgeGeometry.dispose();
      glow.dispose();
    },
    [edgeGeometry, glow],
  );

  useFrame((state, delta) => {
    const d = Math.min(delta, 1 / 30);
    if (spin.current) spin.current.rotation.y += d * 0.12;
    if (tilt.current) {
      const p = pointer.current ?? { x: 0, y: 0 };
      tilt.current.rotation.x = THREE.MathUtils.damp(tilt.current.rotation.x, p.y * 0.35, 4, d);
      tilt.current.rotation.z = THREE.MathUtils.damp(tilt.current.rotation.z, -p.x * 0.2, 4, d);
    }
    const mesh = packetsRef.current;
    if (!mesh) return;
    const t = state.clock.elapsedTime;
    packets.forEach((pk, i) => {
      const edge = edges[pk.edge];
      if (!edge) return;
      const a = positions[pk.reverse ? edge[1] : edge[0]];
      const b = positions[pk.reverse ? edge[0] : edge[1]];
      if (!a || !b) return;
      const u = (pk.offset + t * pk.speed) % 1;
      dummy.position.lerpVectors(a, b, u);
      const s = Math.sin(u * Math.PI) * 0.9 + 0.1;
      dummy.scale.setScalar(s);
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
    });
    mesh.instanceMatrix.needsUpdate = true;
  });

  return (
    <group ref={tilt}>
      <group ref={spin}>
        <lineSegments geometry={edgeGeometry}>
          <lineBasicMaterial color={palette.edge} transparent opacity={0.55} />
        </lineSegments>

        <instancedMesh ref={packetsRef} args={[undefined, undefined, packets.length]}>
          <sphereGeometry args={[0.035, 8, 8]} />
          <meshBasicMaterial color={palette.accent} toneMapped={false} />
        </instancedMesh>

        {positions.map((p, i) => {
          const active = hovered === i;
          return (
            <group key={heroNodes[i]} position={p}>
              <sprite scale={active ? 0.95 : 0.6}>
                <spriteMaterial
                  map={glow}
                  color={palette.accent}
                  transparent
                  opacity={active ? 0.9 : 0.45}
                  depthWrite={false}
                  blending={THREE.AdditiveBlending}
                />
              </sprite>
              <mesh
                onPointerOver={(e) => {
                  e.stopPropagation();
                  setHovered(i);
                }}
                onPointerOut={() => setHovered((h) => (h === i ? null : h))}
              >
                <sphereGeometry args={[active ? 0.11 : 0.08, 20, 20]} />
                <meshBasicMaterial
                  color={active ? palette.accent : palette.node}
                  toneMapped={false}
                />
              </mesh>
              {/* Larger invisible hit target */}
              <mesh
                visible={false}
                onPointerOver={(e) => {
                  e.stopPropagation();
                  setHovered(i);
                }}
                onPointerOut={() => setHovered((h) => (h === i ? null : h))}
              >
                <sphereGeometry args={[0.28, 8, 8]} />
              </mesh>
              {active ? (
                <Html
                  center
                  distanceFactor={7}
                  zIndexRange={[10, 0]}
                  className={styles.nodeLabelWrap}
                >
                  <span className={styles.nodeLabel}>{heroNodes[i]}</span>
                </Html>
              ) : null}
            </group>
          );
        })}
      </group>
    </group>
  );
}

export default function HeroGraph3D() {
  const [wrapRef, inView] = useInView<HTMLDivElement>({ once: false });
  const pointer = useRef({ x: 0, y: 0 });
  const { theme } = usePrefs();
  const [palette, setPalette] = useState<Palette | null>(null);

  useEffect(() => {
    setPalette({
      accent: new THREE.Color(readToken('--c-accent')),
      edge: new THREE.Color(readToken('--c-border-strong')),
      node: new THREE.Color(readToken('--c-text')),
    });
  }, [theme]);

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, []);

  return (
    <div ref={wrapRef} className={styles.canvasWrap} role="img" aria-label={heroGraphLabel}>
      {palette ? (
        <Canvas
          frameloop={inView ? 'always' : 'never'}
          dpr={[1, 1.75]}
          camera={{ position: [0, 0, 6.2], fov: 45 }}
          gl={{ antialias: true, alpha: true, powerPreference: 'low-power' }}
          aria-hidden="true"
        >
          <Network palette={palette} pointer={pointer} />
        </Canvas>
      ) : null}
    </div>
  );
}
