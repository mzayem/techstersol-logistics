"use client";
import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { smooth, truckX, type Progress } from "./timeline";

const WHEEL_R = 0.52;

/** Tire + hub; the group spins about its z axis (axle). */
function Wheel({ x, z, w = 0.34, spin }: { x: number; z: number; w?: number; spin: React.RefObject<THREE.Group[]> }) {
  return (
    <group position={[x, WHEEL_R, z]}>
      <group ref={(g) => { if (g && spin.current && !spin.current.includes(g)) spin.current.push(g); }}>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[WHEEL_R, WHEEL_R, w, 20]} />
          <meshStandardMaterial color="#0a0a0c" roughness={0.9} />
        </mesh>
        <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0, Math.sign(z) * (w / 2 + 0.005)]}>
          <cylinderGeometry args={[0.3, 0.3, 0.03, 16]} />
          <meshStandardMaterial color="#9aa3ad" metalness={0.9} roughness={0.3} />
        </mesh>
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <mesh key={i} position={[Math.cos((i / 6) * Math.PI * 2) * 0.2, Math.sin((i / 6) * Math.PI * 2) * 0.2, Math.sign(z) * (w / 2 + 0.03)]}>
            <boxGeometry args={[0.07, 0.07, 0.04]} />
            <meshStandardMaterial color="#dfe3e8" metalness={1} roughness={0.2} />
          </mesh>
        ))}
        <mesh position={[0.36, 0, Math.sign(z) * (w / 2 + 0.02)]}>
          <boxGeometry args={[0.1, 0.06, 0.03]} />
          <meshStandardMaterial color="#f5a524" emissive="#f5a524" emissiveIntensity={0.4} />
        </mesh>
      </group>
    </group>
  );
}

const PALLETS = 8;
const row = (i: number) => Math.floor(i / 2);
const palletTarget = (i: number): [number, number] => [1.6 + row(i) * 3.2, i % 2 ? 0.62 : -0.62];

export function Truck({ progress }: { progress: Progress }) {
  const rig = useRef<THREE.Group>(null);
  const body = useRef<THREE.Group>(null);
  const doorL = useRef<THREE.Group>(null);
  const doorR = useRef<THREE.Group>(null);
  const spin = useRef<THREE.Group[]>([]);
  const heads = useRef<THREE.SpotLight>(null);
  const headMats = useRef<THREE.MeshStandardMaterial[]>([]);
  const inner = useRef<THREE.PointLight>(null);
  const pallets = useRef<(THREE.Group | null)[]>([]);
  const cables = useRef<(THREE.Mesh | null)[]>([]);
  const lastX = useRef(0);
  const target = useMemo(() => new THREE.Object3D(), []);

  useFrame((_, dt) => {
    const p = progress.current;
    const x = truckX(p);
    if (rig.current) rig.current.position.x = x;
    const speed = dt > 0 ? (x - lastX.current) / dt : 0;
    lastX.current = x;
    for (const g of spin.current) g.rotation.z = -x / WHEEL_R;
    if (body.current) {
      const s = Math.min(1, Math.abs(speed) / 40);
      body.current.position.y = Math.sin(performance.now() * 0.02) * 0.012 * s;
      body.current.rotation.z = -smooth(0.66, 0.78, p) * 0.006 + Math.sin(performance.now() * 0.013) * 0.002 * s;
    }
    const open = 1 - smooth(0.54, 0.64, p);
    if (doorR.current) doorR.current.rotation.y = open * 1.75;
    if (doorL.current) doorL.current.rotation.y = -open * 1.75;
    const on = smooth(0.56, 0.62, p);
    if (heads.current) heads.current.intensity = on * 900;
    headMats.current.forEach((m) => (m.emissiveIntensity = 0.15 + on * 4));
    if (inner.current) inner.current.intensity = 60 * open;

    for (let i = 0; i < PALLETS; i++) {
      const g = pallets.current[i];
      if (!g) continue;
      const a = 0.015 + i * 0.034;
      const t = (p - a) / 0.06; // descent
      const [tx, tz] = palletTarget(i);
      const d = Math.min(1, Math.max(0, t));
      const s = Math.min(1, Math.max(0, (p - a - 0.06) / 0.04)); // slide in
      const e = s * s * (3 - 2 * s);
      const fall = d * d;
      let y = 8 - (8 - 1.3) * fall;
      if (d >= 1) y += Math.abs(Math.sin((p - a - 0.06) * 120)) * 0.08 * Math.max(0, 1 - (p - a - 0.06) / 0.025);
      g.visible = t > 0;
      g.position.set(-5 + (tx + 5) * e, y, tz * e);
      g.rotation.y = (1 - d) * 0.5 * (i % 2 ? 1 : -1) * (1 - e);
      const c = cables.current[i];
      if (c) {
        c.visible = t > 0 && s <= 0;
        c.scale.y = Math.max(0.01, 12 - (y + 1.6));
        c.position.set(-5, (y + 1.6 + 12) / 2, 0);
      }
    }
    target.position.set(x + 40, 1, 0);
    target.updateMatrixWorld();
  });

  const paint = <meshPhysicalMaterial color="#12223a" metalness={0.6} roughness={0.28} clearcoat={1} clearcoatRoughness={0.15} />;
  const chrome = <meshStandardMaterial color="#c9d0d8" metalness={1} roughness={0.18} />;
  const trailerPaint = <meshStandardMaterial color="#d6dbe1" roughness={0.55} metalness={0.15} />;
  const frame = <meshStandardMaterial color="#14171c" roughness={0.8} metalness={0.5} />;

  return (
    <group ref={rig}>
      <group ref={body}>
        {/* ---------- trailer: 53 ft (16.15 m) dry van ---------- */}
        <mesh position={[8.07, 1.25, 0]}><boxGeometry args={[16.15, 0.12, 2.6]} />{frame}</mesh>
        <mesh position={[8.07, 2.65, 1.3]}><boxGeometry args={[16.15, 2.7, 0.08]} />{trailerPaint}</mesh>
        <mesh position={[8.07, 2.65, -1.3]}><boxGeometry args={[16.15, 2.7, 0.08]} />{trailerPaint}</mesh>
        <mesh position={[8.07, 4.03, 0]}><boxGeometry args={[16.15, 0.08, 2.68]} />{trailerPaint}</mesh>
        <mesh position={[16.1, 2.65, 0]}><boxGeometry args={[0.08, 2.7, 2.6]} />{trailerPaint}</mesh>
        <mesh position={[8.07, 1.32, 0]}><boxGeometry args={[16, 0.04, 2.5]} />
          <meshStandardMaterial color="#6b5236" roughness={0.9} />
        </mesh>
        {/* ribs + brand stripe on both sides */}
        {Array.from({ length: 15 }).map((_, i) => (
          <group key={i}>
            <mesh position={[1 + i * 1.05, 2.65, 1.35]}><boxGeometry args={[0.05, 2.6, 0.03]} /><meshStandardMaterial color="#aeb5bd" roughness={0.6} /></mesh>
            <mesh position={[1 + i * 1.05, 2.65, -1.35]}><boxGeometry args={[0.05, 2.6, 0.03]} /><meshStandardMaterial color="#aeb5bd" roughness={0.6} /></mesh>
          </group>
        ))}
        {[1.345, -1.345].map((z) => (
          <mesh key={z} position={[8.07, 2.9, z]}><boxGeometry args={[15.6, 0.22, 0.02]} /><meshStandardMaterial color="#f5a524" emissive="#f5a524" emissiveIntensity={0.25} /></mesh>
        ))}
        {/* side skirts, landing gear, rear impact bar */}
        {[1.2, -1.2].map((z) => (
          <mesh key={z} position={[6.5, 0.95, z]}><boxGeometry args={[7, 0.35, 0.04]} /><meshStandardMaterial color="#20262d" roughness={0.7} /></mesh>
        ))}
        {[0.85, -0.85].map((z) => (
          <mesh key={z} position={[11.5, 0.65, z]}><boxGeometry args={[0.12, 1.2, 0.12]} />{frame}</mesh>
        ))}
        <mesh position={[-0.12, 0.85, 0]}><boxGeometry args={[0.1, 0.22, 2.5]} /><meshStandardMaterial color="#cfd5db" metalness={0.8} roughness={0.3} /></mesh>
        {[0.95, -0.95].map((z) => (
          <mesh key={z} position={[-0.06, 1.05, z]}>
            <boxGeometry args={[0.05, 0.16, 0.34]} />
            <meshStandardMaterial color="#ff2d2d" emissive="#ff2d2d" emissiveIntensity={1.6} />
          </mesh>
        ))}
        {/* swinging rear doors (hinged at rear corners) */}
        <group ref={doorR} position={[0, 2.65, 1.3]}>
          <mesh position={[0, 0, -0.65]}><boxGeometry args={[0.06, 2.7, 1.28]} />{trailerPaint}</mesh>
          <mesh position={[0.04, 0, -0.65]}><boxGeometry args={[0.03, 2.5, 0.06]} /><meshStandardMaterial color="#9aa3ad" metalness={0.9} roughness={0.3} /></mesh>
        </group>
        <group ref={doorL} position={[0, 2.65, -1.3]}>
          <mesh position={[0, 0, 0.65]}><boxGeometry args={[0.06, 2.7, 1.28]} />{trailerPaint}</mesh>
          <mesh position={[0.04, 0, 0.65]}><boxGeometry args={[0.03, 2.5, 0.06]} /><meshStandardMaterial color="#9aa3ad" metalness={0.9} roughness={0.3} /></mesh>
        </group>
        <pointLight ref={inner} position={[3, 3.4, 0]} color="#ffcf8a" distance={14} decay={2} intensity={60} />

        {/* ---------- tractor ---------- */}
        <mesh position={[18.5, 1.0, 0.45]}><boxGeometry args={[9, 0.2, 0.2]} />{frame}</mesh>
        <mesh position={[18.5, 1.0, -0.45]}><boxGeometry args={[9, 0.2, 0.2]} />{frame}</mesh>
        <mesh position={[15.6, 1.2, 0]}><cylinderGeometry args={[0.7, 0.8, 0.14, 20]} />{frame}</mesh>
        <mesh position={[18.0, 2.6, 0]}><boxGeometry args={[2.3, 2.4, 2.5]} />{paint}</mesh>
        <mesh position={[19.95, 2.55, 0]}><boxGeometry args={[1.9, 2.7, 2.5]} />{paint}</mesh>
        <mesh position={[19.2, 4.05, 0]} rotation={[0, 0, -0.18]}><boxGeometry args={[2.4, 0.3, 2.3]} />{paint}</mesh>
        <mesh position={[22.15, 1.95, 0]}><boxGeometry args={[2.5, 1.15, 1.9]} />{paint}</mesh>
        <mesh position={[20.92, 3.05, 0]} rotation={[0, 0, 0.08]}><boxGeometry args={[0.05, 1.2, 2.2]} /><meshStandardMaterial color="#05080c" metalness={1} roughness={0.08} /></mesh>
        {[1.26, -1.26].map((z) => (
          <mesh key={z} position={[20.2, 3.0, z]}><boxGeometry args={[1.0, 1.0, 0.04]} /><meshStandardMaterial color="#05080c" metalness={1} roughness={0.08} /></mesh>
        ))}
        {[1.26, -1.26].map((z) => (
          <mesh key={z} position={[18.3, 3.0, z]}><boxGeometry args={[0.8, 0.5, 0.04]} /><meshStandardMaterial color="#05080c" metalness={1} roughness={0.08} /></mesh>
        ))}
        <mesh position={[22.2, 2.4, 0]}><boxGeometry args={[2.0, 0.04, 0.4]} /><meshStandardMaterial color="#f5a524" emissive="#f5a524" emissiveIntensity={0.3} /></mesh>
        <mesh position={[23.42, 1.9, 0]}><boxGeometry args={[0.12, 1.05, 1.5]} />{chrome}</mesh>
        {[-0.5, -0.25, 0, 0.25, 0.5].map((z) => (
          <mesh key={z} position={[23.5, 1.9, z]}><boxGeometry args={[0.03, 0.95, 0.04]} /><meshStandardMaterial color="#05070a" /></mesh>
        ))}
        <mesh position={[23.55, 0.95, 0]}><boxGeometry args={[0.25, 0.3, 2.5]} />{chrome}</mesh>
        {[0.78, -0.78].map((z, i) => (
          <mesh key={z} position={[23.42, 1.5, z]}>
            <boxGeometry args={[0.12, 0.28, 0.4]} />
            <meshStandardMaterial ref={(m) => { if (m) headMats.current[i] = m; }} color="#fff4d6" emissive="#fff0c0" emissiveIntensity={0.15} />
          </mesh>
        ))}
        <spotLight ref={heads} position={[23.5, 1.5, 0]} angle={0.5} penumbra={0.7} distance={70} decay={1.4} intensity={0} color="#fff1cf" target={target} />
        <primitive object={target} />
        {[1.45, -1.45].map((z) => (
          <group key={z}>
            <mesh position={[19.2, 3.1, z]}><cylinderGeometry args={[0.08, 0.08, 2.9, 10]} />{chrome}</mesh>
            <mesh position={[17.3, 0.88, Math.sign(z) * 1.3]} rotation={[0, 0, Math.PI / 2]}><cylinderGeometry args={[0.32, 0.32, 2.2, 14]} />{chrome}</mesh>
            <mesh position={[20.9, 2.8, Math.sign(z) * 1.4]}><boxGeometry args={[0.1, 0.5, 0.06]} />{chrome}</mesh>
          </group>
        ))}
        <mesh position={[17.9, 4.2, 0]}><boxGeometry args={[0.1, 0.08, 1.9]} /><meshStandardMaterial color="#f5a524" emissive="#f5a524" emissiveIntensity={1.2} /></mesh>

        {/* ---------- wheels ---------- */}
        {[2.4, 3.7].flatMap((x) => [1.1, -1.1].map((z) => <Wheel key={`t${x}${z}`} x={x} z={z} w={0.5} spin={spin} />))}
        {[14.9, 16.3].flatMap((x) => [1.1, -1.1].map((z) => <Wheel key={`d${x}${z}`} x={x} z={z} w={0.5} spin={spin} />))}
        {[1.05, -1.05].map((z) => <Wheel key={`s${z}`} x={22.0} z={z} w={0.4} spin={spin} />)}
      </group>

      {/* ---------- palletised freight (descends into the trailer) ---------- */}
      {Array.from({ length: PALLETS }).map((_, i) => (
        <group key={i}>
          <mesh ref={(m) => { cables.current[i] = m; }} visible={false}>
            <cylinderGeometry args={[0.015, 0.015, 1, 6]} />
            <meshStandardMaterial color="#222" />
          </mesh>
          <group ref={(g) => { pallets.current[i] = g; }} visible={false}>
            <mesh position={[0, 0.08, 0]}><boxGeometry args={[1.15, 0.16, 1.05]} /><meshStandardMaterial color="#8a6a3f" roughness={0.9} /></mesh>
            <mesh position={[0, 0.82, 0]}><boxGeometry args={[1.08, 1.3, 0.98]} /><meshStandardMaterial color={i % 3 === 0 ? "#b5915f" : "#a98350"} roughness={0.85} /></mesh>
            <mesh position={[0, 0.82, 0]}><boxGeometry args={[1.1, 0.06, 1.0]} /><meshStandardMaterial color="#e8e1d2" roughness={0.8} /></mesh>
            <mesh position={[0, 1.5, 0]}><boxGeometry args={[1.0, 0.04, 0.9]} /><meshStandardMaterial color="#d8d2c4" /></mesh>
          </group>
        </group>
      ))}
    </group>
  );
}
