"use client";

import React, { useMemo, useRef, useState, useEffect } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { useTheme } from "./ThemeProvider";

function MinimalRing({
  radius,
  tube,
  rotation,
  color,
  opacity,
  speed,
  nodeAngle,
  reducedMotion,
}: {
  radius: number;
  tube: number;
  rotation: [number, number, number];
  color: string;
  opacity: number;
  speed: number;
  nodeAngle: number;
  reducedMotion: boolean;
}) {
  const ref = useRef<THREE.Group>(null);
  useFrame((_, delta) => {
    if (reducedMotion || !ref.current) return;
    ref.current.rotation.z += delta * speed;
  });

  const x = Math.cos(nodeAngle) * radius;
  const y = Math.sin(nodeAngle) * radius;

  return (
    <group rotation={rotation}>
      <group ref={ref}>
        <mesh>
          <torusGeometry args={[radius, tube, 12, 128]} />
          <meshBasicMaterial color={color} transparent opacity={opacity} />
        </mesh>
        <mesh position={[x, y, 0]}>
          <sphereGeometry args={[0.052, 16, 16]} />
          <meshBasicMaterial color={color} />
        </mesh>
      </group>
    </group>
  );
}

function AmbientStars({
  color,
  reducedMotion,
}: {
  color: string;
  reducedMotion: boolean;
}) {
  const ref = useRef<THREE.Points>(null);
  const positions = useMemo(() => {
    const count = 88;
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const t = (i + 0.5) / count;
      const phi = Math.acos(1 - 2 * t);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;
      const r = 2.6 + ((i * 29) % 100) / 90;
      arr[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      arr[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      arr[i * 3 + 2] = r * Math.cos(phi);
    }
    return arr;
  }, []);

  useFrame((_, delta) => {
    if (reducedMotion || !ref.current) return;
    ref.current.rotation.y -= delta * 0.03;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.03}
        color={color}
        transparent
        opacity={0.55}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  );
}

function HaloSculpture({
  isLight,
  reducedMotion,
}: {
  isLight: boolean;
  reducedMotion: boolean;
}) {
  const rootRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (!rootRef.current) return;
    const tx = state.pointer.y * 0.14;
    const ty = state.pointer.x * 0.18;
    rootRef.current.rotation.x = THREE.MathUtils.lerp(
      rootRef.current.rotation.x,
      tx,
      0.04
    );
    rootRef.current.rotation.y = THREE.MathUtils.lerp(
      rootRef.current.rotation.y,
      ty,
      0.04
    );
  });

  const ringColor = isLight ? "#6d28d9" : "#c4b5fd";
  const ringSoft = isLight ? "#111118" : "#f5f3ee";

  return (
    <group ref={rootRef}>
      <MinimalRing
        radius={2.1}
        tube={0.008}
        rotation={[Math.PI * 0.42, 0.24, 0.1]}
        color={ringColor}
        opacity={isLight ? 0.42 : 0.5}
        speed={0.2}
        nodeAngle={0.6}
        reducedMotion={reducedMotion}
      />
      <MinimalRing
        radius={2.48}
        tube={0.006}
        rotation={[-Math.PI * 0.32, Math.PI * 0.22, -0.2]}
        color={ringSoft}
        opacity={isLight ? 0.2 : 0.26}
        speed={-0.13}
        nodeAngle={2.9}
        reducedMotion={reducedMotion}
      />
      <MinimalRing
        radius={2.82}
        tube={0.005}
        rotation={[Math.PI * 0.5, -0.18, 0.3]}
        color={ringColor}
        opacity={isLight ? 0.2 : 0.24}
        speed={0.09}
        nodeAngle={4.6}
        reducedMotion={reducedMotion}
      />
      <AmbientStars color={ringColor} reducedMotion={reducedMotion} />
    </group>
  );
}

class ErrorGuard extends React.Component<
  { children: React.ReactNode },
  { failed: boolean }
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { failed: false };
  }
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}

export function HeroOrbCanvas() {
  const { theme } = useTheme();
  const [ready, setReady] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const handler = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener("change", handler);
    try {
      const c = document.createElement("canvas");
      if (c.getContext("webgl2") || c.getContext("webgl")) {
        setReady(true);
      }
    } catch {
      setReady(false);
    }
    return () => mq.removeEventListener("change", handler);
  }, []);

  if (!ready) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      <ErrorGuard>
        <Canvas
          camera={{ position: [0, 0, 7.6], fov: 44 }}
          dpr={[1, 1.5]}
          gl={{
            antialias: true,
            alpha: true,
            powerPreference: "high-performance",
          }}
        >
          <HaloSculpture
            isLight={theme === "light"}
            reducedMotion={reducedMotion}
          />
        </Canvas>
      </ErrorGuard>
    </div>
  );
}
