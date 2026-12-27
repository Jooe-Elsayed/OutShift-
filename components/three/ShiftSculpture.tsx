"use client";

import { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { colors } from "@/lib/brand/tokens";

type SceneProps = {
  pointer: React.MutableRefObject<{ x: number; y: number }>;
  reducedMotion: boolean;
  active: boolean;
};

/**
 * Procedural 3D geometric sculpture inspired by The Shift Mark:
 * two extruded architectural semicircles displaced along a shared horizon,
 * connected by a precision orbit ring and a floating cobalt core.
 */
function ShiftGeometry({ pointer, reducedMotion, active }: SceneProps) {
  const rootRef = useRef<THREE.Group>(null);
  const upperRef = useRef<THREE.Mesh>(null);
  const lowerRef = useRef<THREE.Mesh>(null);
  const ringRef = useRef<THREE.Mesh>(null);
  const satRef = useRef<THREE.Mesh>(null);

  const { upperGeo, lowerGeo, ringGeo, satGeo, upperMat, lowerMat, ringMat, satMat } = useMemo(() => {
    const createSemi = (upper: boolean) => {
      const shape = new THREE.Shape();
      const r = 1.45;
      if (upper) {
        shape.absarc(0, 0, r, 0, Math.PI, false);
      } else {
        shape.absarc(0, 0, r, Math.PI, Math.PI * 2, false);
      }
      shape.closePath();
      const geo = new THREE.ExtrudeGeometry(shape, {
        depth: 0.48,
        bevelEnabled: true,
        bevelThickness: 0.08,
        bevelSize: 0.06,
        bevelSegments: 8,
        curveSegments: 48,
      });
      geo.center();
      return geo;
    };

    return {
      upperGeo: createSemi(true),
      lowerGeo: createSemi(false),
      ringGeo: new THREE.TorusGeometry(2.15, 0.032, 24, 96),
      satGeo: new THREE.OctahedronGeometry(0.22, 0),
      upperMat: new THREE.MeshPhysicalMaterial({
        color: colors.cobalt,
        roughness: 0.22,
        metalness: 0.12,
        clearcoat: 0.85,
        clearcoatRoughness: 0.15,
      }),
      lowerMat: new THREE.MeshPhysicalMaterial({
        color: "#1B38D4",
        roughness: 0.28,
        metalness: 0.18,
        clearcoat: 0.7,
        clearcoatRoughness: 0.2,
      }),
      ringMat: new THREE.MeshStandardMaterial({
        color: colors.carbon,
        roughness: 0.35,
        metalness: 0.6,
      }),
      satMat: new THREE.MeshPhysicalMaterial({
        color: colors.ice,
        roughness: 0.2,
        metalness: 0.1,
        clearcoat: 0.9,
      }),
    };
  }, []);

  useEffect(() => {
    return () => {
      upperGeo.dispose();
      lowerGeo.dispose();
      ringGeo.dispose();
      satGeo.dispose();
      upperMat.dispose();
      lowerMat.dispose();
      ringMat.dispose();
      satMat.dispose();
    };
  }, [upperGeo, lowerGeo, ringGeo, satGeo, upperMat, lowerMat, ringMat, satMat]);

  useFrame((state, delta) => {
    if (!active || !rootRef.current) return;
    const t = state.clock.getElapsedTime();
    const dt = Math.min(delta, 0.05);

    const targetRotY = pointer.current.x * 0.42 + (reducedMotion ? 0 : Math.sin(t * 0.35) * 0.18);
    const targetRotX = -pointer.current.y * 0.28 + (reducedMotion ? 0 : Math.cos(t * 0.28) * 0.08);

    rootRef.current.rotation.y = THREE.MathUtils.lerp(rootRef.current.rotation.y, targetRotY, dt * 3.2);
    rootRef.current.rotation.x = THREE.MathUtils.lerp(rootRef.current.rotation.x, targetRotX, dt * 3.2);

    if (!reducedMotion) {
      const shift = Math.sin(t * 0.85) * 0.12;
      if (upperRef.current) {
        upperRef.current.position.x = 0.24 + shift;
        upperRef.current.position.y = 0.78 + Math.sin(t * 0.6) * 0.04;
      }
      if (lowerRef.current) {
        lowerRef.current.position.x = -0.24 - shift;
        lowerRef.current.position.y = -0.78 - Math.sin(t * 0.6) * 0.04;
      }
      if (ringRef.current) {
        ringRef.current.rotation.z = t * 0.14;
      }
      if (satRef.current) {
        satRef.current.position.x = Math.cos(t * 0.7) * 2.15;
        satRef.current.position.y = Math.sin(t * 0.7) * 2.15 * Math.cos(0.95);
        satRef.current.position.z = Math.sin(t * 0.7) * 2.15 * Math.sin(0.95);
        satRef.current.rotation.y = t * 0.9;
        satRef.current.rotation.x = t * 0.6;
      }
    }
  });

  return (
    <group ref={rootRef} position={[0, 0, 0]} rotation={[0.16, -0.26, 0]}>
      <mesh ref={upperRef} geometry={upperGeo} material={upperMat} position={[0.24, 0.78, 0.08]} castShadow receiveShadow />
      <mesh ref={lowerRef} geometry={lowerGeo} material={lowerMat} position={[-0.24, -0.78, -0.08]} castShadow receiveShadow />
      <mesh ref={ringRef} geometry={ringGeo} material={ringMat} rotation={[0.95, 0.25, 0]} />
      <mesh ref={satRef} geometry={satGeo} material={satMat} position={[2.15, 0, 0]} castShadow />
    </group>
  );
}

export function ShiftSculptureCanvas({ pointer, reducedMotion, active }: SceneProps) {
  return (
    <Canvas
      dpr={[1, 1.75]}
      shadows
      frameloop={active ? "always" : "never"}
      camera={{ position: [0, 0, 6.2], fov: 36 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      aria-hidden="true"
    >
      <ambientLight intensity={0.85} color={colors.ivory} />
      <hemisphereLight args={[colors.white, colors.ice, 0.9]} />
      <directionalLight
        position={[5, 6, 6]}
        intensity={2.2}
        color={colors.white}
        castShadow
        shadow-mapSize={[512, 512]}
      />
      <directionalLight position={[-5, -3, 3]} intensity={0.9} color={colors.ice} />
      <pointLight position={[0, 0, 4]} intensity={0.7} color={colors.cobalt} />
      <ShiftGeometry pointer={pointer} reducedMotion={reducedMotion} active={active} />
    </Canvas>
  );
}
