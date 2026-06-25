import React from "react";
import * as THREE from "three";

export default function Pitch() {
  const pitchWidth = 60;
  const pitchLength = 90;
  const borderEmissive = new THREE.Color("#00ff88");

  // Create coordinates for pitch lines
  const lines = [
    // Outer boundary
    [-pitchWidth / 2, 0, -pitchLength / 2, pitchWidth / 2, 0, -pitchLength / 2],
    [pitchWidth / 2, 0, -pitchLength / 2, pitchWidth / 2, 0, pitchLength / 2],
    [pitchWidth / 2, 0, pitchLength / 2, -pitchWidth / 2, 0, pitchLength / 2],
    [-pitchWidth / 2, 0, pitchLength / 2, -pitchWidth / 2, 0, -pitchLength / 2],
    
    // Halfway line
    [-pitchWidth / 2, 0, 0, pitchWidth / 2, 0, 0],

    // Goal Box 1 (z = 45)
    [-10, 0, 45, -10, 0, 39],
    [-10, 0, 39, 10, 0, 39],
    [10, 0, 39, 10, 0, 45],

    // Penalty Box 1 (z = 45)
    [-20, 0, 45, -20, 0, 32],
    [-20, 0, 32, 20, 0, 32],
    [20, 0, 32, 20, 0, 45],

    // Goal Box 2 (z = -45)
    [-10, 0, -45, -10, 0, -39],
    [-10, 0, -39, 10, 0, -39],
    [10, 0, -39, 10, 0, -45],

    // Penalty Box 2 (z = -45)
    [-20, 0, -45, -20, 0, -32],
    [-20, 0, -32, 20, 0, -32],
    [20, 0, -32, 20, 0, -45],
  ];

  return (
    <group>
      {/* Reflective wet turf */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[100, 130]} />
        <meshStandardMaterial
          color="#031208"
          roughness={0.25}
          metalness={0.15}
        />
      </mesh>

      {/* Goal Posts - North Goal (z = -45) */}
      <group position={[0, 0, -45]}>
        {/* Left Post */}
        <mesh position={[-4, 2.5, 0]}>
          <cylinderGeometry args={[0.08, 0.08, 5]} />
          <meshStandardMaterial color="#ffffff" roughness={0.2} emissive="#333333" />
        </mesh>
        {/* Right Post */}
        <mesh position={[4, 2.5, 0]}>
          <cylinderGeometry args={[0.08, 0.08, 5]} />
          <meshStandardMaterial color="#ffffff" roughness={0.2} emissive="#333333" />
        </mesh>
        {/* Crossbar */}
        <mesh position={[0, 5, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.08, 0.08, 8]} />
          <meshStandardMaterial color="#ffffff" roughness={0.2} emissive="#333333" />
        </mesh>
        {/* Goal Net */}
        <mesh position={[0, 2.5, -1.5]} rotation={[0, 0, 0]}>
          <boxGeometry args={[8, 5, 3]} />
          <meshBasicMaterial color="#00ff88" wireframe transparent opacity={0.12} />
        </mesh>
      </group>

      {/* Goal Posts - South Goal (z = 45) */}
      <group position={[0, 0, 45]}>
        {/* Left Post */}
        <mesh position={[-4, 2.5, 0]}>
          <cylinderGeometry args={[0.08, 0.08, 5]} />
          <meshStandardMaterial color="#ffffff" roughness={0.2} emissive="#333333" />
        </mesh>
        {/* Right Post */}
        <mesh position={[4, 2.5, 0]}>
          <cylinderGeometry args={[0.08, 0.08, 5]} />
          <meshStandardMaterial color="#ffffff" roughness={0.2} emissive="#333333" />
        </mesh>
        {/* Crossbar */}
        <mesh position={[0, 5, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.08, 0.08, 8]} />
          <meshStandardMaterial color="#ffffff" roughness={0.2} emissive="#333333" />
        </mesh>
        {/* Goal Net */}
        <mesh position={[0, 2.5, 1.5]} rotation={[0, 0, 0]}>
          <boxGeometry args={[8, 5, 3]} />
          <meshBasicMaterial color="#00ff88" wireframe transparent opacity={0.12} />
        </mesh>
      </group>

      {/* Draw pitch lines */}
      {lines.map((line, idx) => {
        const start = new THREE.Vector3(line[0], line[1] + 0.01, line[2]);
        const end = new THREE.Vector3(line[3], line[4] + 0.01, line[5]);
        const points = [start, end];
        
        const lineGeo = new THREE.BufferGeometry().setFromPoints(points);

        return (
          <line key={idx} geometry={lineGeo}>
            <lineBasicMaterial color="#00ff88" linewidth={2} transparent opacity={0.6} />
          </line>
        );
      })}

      {/* Center Circle */}
      <mesh position={[0, 0.01, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[10, 10.15, 64]} />
        <meshBasicMaterial color="#00ff88" side={THREE.DoubleSide} transparent opacity={0.5} />
      </mesh>

      {/* Center Spot */}
      <mesh position={[0, 0.01, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[0.3, 16]} />
        <meshBasicMaterial color="#00ff88" side={THREE.DoubleSide} transparent opacity={0.8} />
      </mesh>
    </group>
  );
}
