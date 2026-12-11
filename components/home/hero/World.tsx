"use client";
import { useLayoutEffect, useMemo, useRef } from "react";
import * as THREE from "three";

function signTexture(line1: string, line2: string) {
  const c = document.createElement("canvas");
  c.width = 512;
  c.height = 256;
  const g = c.getContext("2d")!;
  g.fillStyle = "#0e5a37";
  g.fillRect(0, 0, 512, 256);
  g.strokeStyle = "#f4f2ee";
  g.lineWidth = 8;
  g.strokeRect(10, 10, 492, 236);
  g.fillStyle = "#f4f2ee";
  g.textAlign = "center";
  g.font = "600 44px ui-monospace, Consolas, monospace";
  g.fillText(line1, 256, 105);
  g.font = "800 62px Arial Narrow, Arial, sans-serif";
  g.fillText(line2, 256, 185);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

function glowTexture(day: boolean) {
  const c = document.createElement("canvas");
  c.width = 4;
  c.height = 256;
  const g = c.getContext("2d")!;
  const grad = g.createLinearGradient(0, 0, 0, 256);
  const stops = day
    ? ["#6fb0ec", "#b9dbf7", "#f1ead2", "#f7d9a0"]
    : ["#0b0f14", "#12223a", "#3a2c22", "#7a5210"];
  grad.addColorStop(0, stops[0]);
  grad.addColorStop(0.55, stops[1]);
  grad.addColorStop(0.85, stops[2]);
  grad.addColorStop(1, stops[3]);
  g.fillStyle = grad;
  g.fillRect(0, 0, 4, 256);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

function seeded(i: number) {
  const s = Math.sin(i * 127.1 + 311.7) * 43758.5453;
  return s - Math.floor(s);
}

const ROAD_END = 340;
const DASH_COUNT = 34;
const POLE_COUNT = 11;

function Instances({ count, geometry, material, place }: {
  count: number;
  geometry: THREE.BufferGeometry;
  material: THREE.Material;
  place: (i: number, o: THREE.Object3D) => void;
}) {
  const ref = useRef<THREE.InstancedMesh>(null);
  useLayoutEffect(() => {
    const m = ref.current;
    if (!m) return;
    const o = new THREE.Object3D();
    for (let i = 0; i < count; i++) {
      o.position.set(0, 0, 0);
      o.rotation.set(0, 0, 0);
      o.scale.set(1, 1, 1);
      place(i, o);
      o.updateMatrix();
      m.setMatrixAt(i, o.matrix);
    }
    m.instanceMatrix.needsUpdate = true;
  }, [count, place]);
  return <instancedMesh ref={ref} args={[geometry, material, count]} frustumCulled={false} />;
}

const concrete = new THREE.MeshStandardMaterial({ color: "#2b3037", roughness: 0.95 });
const asphalt = new THREE.MeshStandardMaterial({ color: "#15191f", roughness: 0.92 });
const paintWhite = new THREE.MeshStandardMaterial({ color: "#e8eaed", emissive: "#e8eaed", emissiveIntensity: 0.25, roughness: 0.6 });
const paintAmber = new THREE.MeshStandardMaterial({ color: "#f5a524", emissive: "#f5a524", emissiveIntensity: 0.35, roughness: 0.6 });
const lampMat = new THREE.MeshBasicMaterial({ color: "#ffd9a0" });
const steel = new THREE.MeshStandardMaterial({ color: "#3a424c", metalness: 0.7, roughness: 0.5 });
const barrierMat = new THREE.MeshStandardMaterial({ color: "#6d747d", roughness: 0.85 });
const pool = new THREE.MeshBasicMaterial({ color: "#f5a524", transparent: true, opacity: 0.1, depthWrite: false });
const city = new THREE.MeshStandardMaterial({ color: "#0d141d", roughness: 1 });
const cityDay = new THREE.MeshStandardMaterial({ color: "#9fb0c2", roughness: 1 });
const windows = new THREE.MeshBasicMaterial({ color: "#ffcf8a" });
const dashGeo = new THREE.BoxGeometry(3.6, 0.02, 0.18);
const poleGeo = new THREE.CylinderGeometry(0.1, 0.14, 9, 8);
const lampGeo = new THREE.BoxGeometry(1.2, 0.12, 0.4);
const poolGeo = new THREE.CircleGeometry(7, 20);
const boxGeo = new THREE.BoxGeometry(1, 1, 1);

const placeDashA = (i: number, o: THREE.Object3D) => o.position.set(32 + i * 9.5, 0.03, 1.85);
const placeDashB = (i: number, o: THREE.Object3D) => o.position.set(32 + i * 9.5, 0.03, -1.85);
const placePole = (i: number, o: THREE.Object3D) => o.position.set(20 + i * 30, 4.5, -9);
const placeLamp = (i: number, o: THREE.Object3D) => o.position.set(20 + i * 30, 9, -8.4);
const placePool = (i: number, o: THREE.Object3D) => { o.position.set(20 + i * 30, 0.05, -4); o.rotation.x = -Math.PI / 2; };
const placeCity = (i: number, o: THREE.Object3D) => {
  const w = 6 + seeded(i) * 14;
  const h = 6 + seeded(i + 50) * 34;
  const far = i % 3;
  o.position.set(-60 + i * 8.7 + seeded(i + 9) * 4, h / 2, -42 - far * 28 - seeded(i + 3) * 10);
  o.scale.set(w, h, 8 + seeded(i + 7) * 10);
};
const placeWin = (i: number, o: THREE.Object3D) => {
  o.position.set(-60 + (i % 46) * 8.2 + seeded(i) * 5, 3 + seeded(i + 11) * 22, -37 - (i % 3) * 25);
  o.scale.set(0.5, 0.5, 0.1);
};

const SIGNS: [number, string, string][] = [
  [75, "MILE 002", "SERVICES"],
  [125, "MILE 003", "HOT LANES"],
  [180, "MILE 004", "EQUIPMENT"],
];

export function World({ day = false }: { day?: boolean }) {
  const sky = useMemo(() => glowTexture(day), [day]);
  const signs = useMemo(() => SIGNS.map(([, a, b]) => signTexture(a, b)), []);
  const lights = useMemo(() => Array.from({ length: 4 }), []);
  return (
    <group>
      {/* sky glow + ground */}
      <mesh position={[150, 45, -170]}><planeGeometry args={[900, 160]} /><meshBasicMaterial map={sky} fog={false} toneMapped={false} /></mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[150, -0.05, 0]}><planeGeometry args={[900, 500]} /><meshStandardMaterial color={day ? "#7d8b72" : "#0a0e12"} roughness={1} /></mesh>
      {/* highway */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[(ROAD_END + 14) / 2, 0.005, 0]}><planeGeometry args={[ROAD_END - 14, 15.4]} />{<primitive object={asphalt} attach="material" />}</mesh>
      {[5.6, -5.6].map((z) => (
        <mesh key={z} position={[(ROAD_END + 28) / 2, 0.03, z]}><boxGeometry args={[ROAD_END - 28, 0.02, 0.2]} /><primitive object={z > 0 ? paintWhite : paintAmber} attach="material" /></mesh>
      ))}
      <Instances count={DASH_COUNT} geometry={dashGeo} material={paintWhite} place={placeDashA} />
      <Instances count={DASH_COUNT} geometry={dashGeo} material={paintWhite} place={placeDashB} />
      {/* barriers */}
      {[8, -8].map((z) => (
        <mesh key={z} position={[(ROAD_END + 28) / 2, 0.42, z]}><boxGeometry args={[ROAD_END - 28, 0.84, 0.5]} /><primitive object={barrierMat} attach="material" /></mesh>
      ))}
      {/* light poles + pools */}
      <Instances count={POLE_COUNT} geometry={poleGeo} material={steel} place={placePole} />
      <Instances count={POLE_COUNT} geometry={lampGeo} material={lampMat} place={placeLamp} />
      <Instances count={POLE_COUNT} geometry={poolGeo} material={pool} place={placePool} />
      {SIGNS.map(([x], i) => (
        <group key={x} position={[x, 0, -10.5]} rotation={[0, -0.6, 0]}>
          {[-1.8, 1.8].map((dx) => (<mesh key={dx} position={[dx, 2, 0]}><cylinderGeometry args={[0.08, 0.08, 4, 8]} /><primitive object={steel} attach="material" /></mesh>))}
          <mesh position={[0, 4.4, 0]}><planeGeometry args={[6, 3]} /><meshBasicMaterial map={signs[i]} toneMapped={false} /></mesh>
        </group>
      ))}
      {/* distant skyline (parallax layers) */}
      <Instances count={60} geometry={boxGeo} material={day ? cityDay : city} place={placeCity} />
      {!day && <Instances count={140} geometry={boxGeo} material={windows} place={placeWin} />}

      {/* ---------- loading dock ---------- */}
      <mesh position={[-1.2, -0.05, 0]}><boxGeometry args={[50, 0.1, 36]} /><primitive object={concrete} attach="material" /></mesh>
      <mesh position={[-8, 0.65, 0]}><boxGeometry args={[16, 1.3, 14]} /><primitive object={concrete} attach="material" /></mesh>
      <mesh position={[-16.2, 5.2, 0]}><boxGeometry args={[0.6, 10.4, 26]} /><meshStandardMaterial color="#1a222d" roughness={0.9} /></mesh>
      {[-8, 0, 8].map((z) => (
        <group key={z}>
          <mesh position={[-15.8, 3.6, z]}><boxGeometry args={[0.3, 4.6, 5.4]} /><meshStandardMaterial color="#222c3a" metalness={0.5} roughness={0.5} /></mesh>
          {Array.from({ length: 8 }).map((_, k) => (
            <mesh key={k} position={[-15.62, 1.6 + k * 0.58, z]}><boxGeometry args={[0.05, 0.05, 5.2]} /><meshStandardMaterial color="#394556" /></mesh>
          ))}
        </group>
      ))}
      <mesh position={[-8, 8.4, -6.8]}><boxGeometry args={[16, 0.5, 14]} /><meshStandardMaterial color="#10161e" roughness={0.9} /></mesh>
      <mesh position={[-8.2, 5.2, -13]}><boxGeometry args={[16, 10, 0.4]} /><meshStandardMaterial color="#141b25" roughness={0.9} /></mesh>
      {lights.map((_, i) => (
        <mesh key={i} position={[-14 + i * 4, 8.1, -2]}><boxGeometry args={[0.5, 0.08, 6]} /><meshBasicMaterial color="#ffe2b0" /></mesh>
      ))}
      <pointLight position={[-5, 7, 1]} color="#ffb867" intensity={170} distance={34} decay={1.6} />
      <pointLight position={[-9, 6, -4]} color="#ffb867" intensity={90} distance={26} decay={1.6} />
      {/* dock bumpers, dock leveler, stacked reserve freight, forklift-ish bollards */}
      <mesh position={[-0.4, 0.9, 0]}><boxGeometry args={[0.5, 1.8, 3.2]} /><meshStandardMaterial color="#10141a" roughness={0.9} /></mesh>
      {[-5, 5].map((z) => (<mesh key={z} position={[-7, 1.8, z * 0.7]}><boxGeometry args={[1.2, 1, 1]} /><meshStandardMaterial color="#9d7a4a" roughness={0.9} /></mesh>))}
      {[-4, 4].map((z) => (<mesh key={z} position={[2, 0.5, z * 1.9]}><cylinderGeometry args={[0.15, 0.15, 1, 8]} /><primitive object={paintAmber} attach="material" /></mesh>))}
      {/* yard stripes */}
      {Array.from({ length: 8 }).map((_, i) => (
        <mesh key={i} position={[3 + i * 3, 0.02, 4.2]}><boxGeometry args={[1.6, 0.02, 0.14]} /><primitive object={paintAmber} attach="material" /></mesh>
      ))}
    </group>
  );
}
