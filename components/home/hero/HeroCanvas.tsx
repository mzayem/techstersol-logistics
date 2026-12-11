"use client";
import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Stars } from "@react-three/drei";
import * as THREE from "three";
import { Truck } from "./Truck";
import { World } from "./World";
import { cameraAt, type Progress } from "./timeline";

function Rig({ progress, day }: { progress: Progress; day: boolean }) {
  const smoothP = useRef(0);
  const pos = useRef([0, 0, 0]);
  const look = useRef([0, 0, 0]);
  const skyRef = useRef<THREE.Group>(null);
  const lookV = useRef(new THREE.Vector3());
  useFrame(({ camera }, dt) => {
    smoothP.current = THREE.MathUtils.damp(smoothP.current, progress.current, 6, Math.min(dt, 0.05));
    cameraAt(smoothP.current, pos.current, look.current);
    camera.position.set(pos.current[0], pos.current[1], pos.current[2]);
    lookV.current.set(look.current[0], look.current[1], look.current[2]);
    camera.lookAt(lookV.current);
    if (skyRef.current) skyRef.current.position.x = camera.position.x;
  });
  return (
    <group ref={skyRef}>
      {!day && <Stars radius={160} depth={30} count={500} factor={5} saturation={0} fade speed={0} />}
    </group>
  );
}

export default function HeroCanvas({ progress, active, onReady, day = false }: { progress: Progress; active: boolean; onReady: () => void; day?: boolean }) {
  const bg = day ? "#bcdcf5" : "#0b0f14";
  return (
    <Canvas
      key={day ? "day" : "night"}
      dpr={1}
      frameloop={active ? "always" : "never"}
      camera={{ fov: 38, near: 0.1, far: 420, position: [-13, 5, 12] }}
      gl={{ antialias: true, powerPreference: "high-performance", stencil: false, depth: true }}
      onCreated={({ gl, scene }) => {
        gl.setClearColor(bg);
        scene.fog = new THREE.Fog(bg, 45, day ? 320 : 260);
        requestAnimationFrame(onReady);
      }}
    >
      <ambientLight intensity={day ? 1.1 : 0.55} color={day ? "#ffffff" : "#6a7fa0"} />
      <hemisphereLight args={day ? ["#cfe6ff", "#6b6a55", 1] : ["#7d93ba", "#1a1410", 0.6]} />
      <directionalLight position={[-20, 30, 25]} intensity={day ? 2.2 : 0.9} color={day ? "#fff4dc" : "#9ab6ff"} />
      <Rig progress={progress} day={day} />
      <World day={day} />
      <Truck progress={progress} />
    </Canvas>
  );
}
