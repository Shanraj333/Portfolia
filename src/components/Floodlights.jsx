import React, { useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

function SpotlightTower({ corner, index }) {
  const spotLightRef = useRef();
  const coneGroupRef = useRef();
  const coneMeshRef = useRef();
  const headRef = useRef();

  // Create explicit target object and bind it to the spotlight
  const [targetObj] = useState(() => new THREE.Object3D());

  const [x, y, z] = corner.pos;
  const [tx, ty, tz] = corner.targetPos;

  // Dynamic spotlight sweep variables
  const speed = 0.25 + index * 0.05; // natural slow sweeping speeds
  const rx = 18; // loop radius in X
  const rz = 12; // loop radius in Z
  const phase = index * (Math.PI / 2);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    
    // Choose unique sweep path styles per tower corner to mimic authentic stadium setups
    let tx_anim = tx;
    let tz_anim = tz;

    if (index === 0) {
      // Circular sweep
      tx_anim = tx + Math.sin(t * speed + phase) * rx;
      tz_anim = tz + Math.cos(t * speed + phase) * rz;
    } else if (index === 1) {
      // Figure-8 (Lissajous) sweep
      tx_anim = tx + Math.sin(t * speed * 2 + phase) * rx;
      tz_anim = tz + Math.sin(t * speed + phase) * rz;
    } else if (index === 2) {
      // Elliptical sweep with phase shift
      tx_anim = tx + Math.cos(t * speed + phase) * rx * 1.15;
      tz_anim = tz + Math.sin(t * speed * 1.3 + phase) * rz * 0.85;
    } else {
      // Fast sweeping wave
      tx_anim = tx + Math.sin(t * speed * 1.5 + phase) * rx * 0.9;
      tz_anim = tz + Math.cos(t * speed * 0.7 + phase) * rz * 1.1;
    }

    const ty_anim = 0.15; // Point targets slightly above the pitch

    // Update target object position in 3D scene
    targetObj.position.set(tx_anim, ty_anim, tz_anim);
    
    // Crucial: Update world matrix of the target so Three.js spotlights can compute direction
    targetObj.updateMatrixWorld();

    if (spotLightRef.current) {
      if (spotLightRef.current.target !== targetObj) {
        spotLightRef.current.target = targetObj;
      }
    }

    // Physically orient the light grid head to face the moving target
    if (headRef.current) {
      headRef.current.lookAt(tx_anim, ty_anim, tz_anim);
    }

    // Orient volumetric light cone group and scale/offset its geometry center
    if (coneGroupRef.current && coneMeshRef.current) {
      // Rotate group towards the target
      coneGroupRef.current.lookAt(tx_anim, ty_anim, tz_anim);

      // Distance from spotlight [x, 24, z] to target [tx_anim, ty_anim, tz_anim]
      const dist = Math.sqrt(
        (tx_anim - x) ** 2 +
        (ty_anim - 24) ** 2 +
        (tz_anim - z) ** 2
      );

      // Update cylinder length along its height axis (local Y) and offset it along local Z
      coneMeshRef.current.scale.set(1, dist, 1);
      coneMeshRef.current.position.set(0, 0, dist / 2);
    }
  });

  return (
    <group>
      {/* Add the target object node to the scene graph */}
      <primitive object={targetObj} />

      {/* The Tower Pole */}
      <mesh position={[x, 12, z]} castShadow>
        <cylinderGeometry args={[0.3, 0.5, 24, 8]} />
        <meshStandardMaterial color="#08100c" metalness={0.85} roughness={0.2} />
      </mesh>

      {/* Light Head */}
      <group ref={headRef} position={[x, 24, z]}>
        <mesh castShadow>
          <boxGeometry args={[4, 2, 0.8]} />
          <meshStandardMaterial color="#050a08" metalness={0.9} />
        </mesh>
        {/* Bulb emissive panel facing forward (+Z of the head group) */}
        <mesh position={[0, 0, 0.45]}>
          <boxGeometry args={[3.8, 1.8, 0.1]} />
          <meshBasicMaterial color={corner.color} />
        </mesh>
      </group>

      {/* Volumetric Spotlight Cone (starts at [x, 24, z]) */}
      <group ref={coneGroupRef} position={[x, 24, z]}>
        {/* Cylinder is rotated around X so its length lies along local Z, and offset along local Z */}
        <mesh ref={coneMeshRef} rotation={[Math.PI / 2, 0, 0]}>
          {/* Base geometry height is 1, open-ended */}
          <cylinderGeometry args={[0.4, 7, 1, 16, 1, true]} />
          <meshBasicMaterial
            color={corner.color}
            transparent
            opacity={0.07}
            blending={THREE.AdditiveBlending}
            side={THREE.DoubleSide}
            depthWrite={false}
          />
        </mesh>
      </group>

      {/* Actual R3F Spotlight pointing to the targetObj */}
      <spotLight
        ref={spotLightRef}
        position={[x, 24, z]}
        target={targetObj}
        color={corner.color}
        intensity={35}
        distance={150}
        angle={0.6}
        penumbra={0.65}
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
      />
    </group>
  );
}

export default function Floodlights() {
  const corners = [
    { name: "TL", pos: [-35, 0, -50], targetPos: [-10, 0, -15], color: "#00ffff" },
    { name: "TR", pos: [35, 0, -50], targetPos: [10, 0, -15], color: "#00ff88" },
    { name: "BL", pos: [-35, 0, 50], targetPos: [-10, 0, 15], color: "#00ff88" },
    { name: "BR", pos: [35, 0, 50], targetPos: [10, 0, 15], color: "#00e5ff" }
  ];

  return (
    <group>
      {/* Ambient environment lighting */}
      <ambientLight intensity={0.45} />
      
      {/* Global directional turf lighting */}
      <directionalLight
        position={[0, 40, 0]}
        intensity={0.3}
        color="#00ff88"
      />
      
      {/* Four corner moving spotlight towers */}
      {corners.map((corner, index) => (
        <SpotlightTower key={index} corner={corner} index={index} />
      ))}
    </group>
  );
}

