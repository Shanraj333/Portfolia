import React, { useRef, useState } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { Html } from "@react-three/drei";
import * as THREE from "three";

// Custom 3D stylized holographic player model
function PlayerCharacter({ roleId, isActive, hovered, color }) {
  const torsoRef = useRef();
  const headRef = useRef();
  const leftArmRef = useRef();
  const rightArmRef = useRef();
  const leftLegRef = useRef();
  const rightLegRef = useRef();
  const groupRef = useRef();

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    const isGK = roleId === "gk";
    const isDef = ["cb1", "cb2", "lb", "rb"].includes(roleId);
    const isMid = ["dm", "lm", "rm", "am"].includes(roleId);
    const isAtt = ["lw", "rw", "st"].includes(roleId);

    // Subtle breathing / floating animation (higher frequency for goalkeeper)
    const bounceFreq = isGK ? 4.0 : 2.5;
    const bounceAmp = isGK ? 0.03 : 0.015;
    const breathe = Math.sin(t * bounceFreq + roleId.charCodeAt(0)) * bounceAmp;
    
    if (groupRef.current) {
      groupRef.current.position.y = breathe;
    }

    if (isGK) {
      // GK ready stance: bent knees, arms spread high and wide
      const gkOsc = Math.sin(t * 4);
      if (leftArmRef.current) {
        leftArmRef.current.rotation.z = Math.PI / 3.5 + gkOsc * 0.05;
        leftArmRef.current.rotation.y = -Math.PI / 6;
      }
      if (rightArmRef.current) {
        rightArmRef.current.rotation.z = -Math.PI / 3.5 - gkOsc * 0.05;
        rightArmRef.current.rotation.y = Math.PI / 6;
      }
      if (leftLegRef.current) leftLegRef.current.rotation.z = 0.15;
      if (rightLegRef.current) rightLegRef.current.rotation.z = -0.15;
    } else if (isDef) {
      // Defender stance: solid, steady, arms tucked behind back
      if (leftArmRef.current) {
        leftArmRef.current.rotation.x = -Math.PI / 5;
        leftArmRef.current.rotation.y = -Math.PI / 10;
        leftArmRef.current.rotation.z = 0.05;
      }
      if (rightArmRef.current) {
        rightArmRef.current.rotation.x = -Math.PI / 5;
        rightArmRef.current.rotation.y = Math.PI / 10;
        rightArmRef.current.rotation.z = -0.05;
      }
    } else if (isMid) {
      // Midfielder stance: scanning the pitch, head rotating slowly left/right
      if (headRef.current) {
        headRef.current.rotation.y = Math.sin(t * 1.5) * 0.35;
      }
      if (leftArmRef.current) {
        leftArmRef.current.rotation.x = Math.PI / 6 + Math.sin(t * 2) * 0.08;
        leftArmRef.current.rotation.z = 0.1;
      }
      if (rightArmRef.current) {
        rightArmRef.current.rotation.x = -Math.PI / 12 + Math.sin(t * 2) * 0.08;
        rightArmRef.current.rotation.z = -0.1;
      }
    } else if (isAtt) {
      // Attacker stance: sprinter ready posture, body tilted forward, arms pumped
      if (torsoRef.current) {
        torsoRef.current.rotation.x = 0.22;
      }
      if (headRef.current) {
        headRef.current.rotation.x = -0.12; // tilt head up slightly
      }
      if (leftArmRef.current) {
        leftArmRef.current.rotation.x = -Math.PI / 4.5 + Math.sin(t * 4.5) * 0.18;
      }
      if (rightArmRef.current) {
        rightArmRef.current.rotation.x = Math.PI / 3.5 - Math.sin(t * 4.5) * 0.18;
      }
      if (leftLegRef.current) {
        leftLegRef.current.rotation.x = 0.3 + Math.sin(t * 2) * 0.06;
      }
      if (rightLegRef.current) {
        rightLegRef.current.rotation.x = -0.2 - Math.sin(t * 2) * 0.06;
      }
    }
  });

  const isGK = roleId === "gk";
  
  // Custom scouter/hologram look
  const emissiveIntensity = isActive ? 2.5 : hovered ? 1.5 : 0.35;
  const bodyMetalness = 0.3; // lowered to ensure visibility in shadow
  const bodyRoughness = 0.4;

  const jerseyColor = isGK ? "#ff5b00" : color;
  const skinColor = "#0f231b";
  const shortsColor = "#060a08";

  return (
    <group ref={groupRef}>
      {/* Torso / Jersey (colored) */}
      <mesh ref={torsoRef} position={[0, 0.72, 0]} castShadow>
        <boxGeometry args={[0.38, 0.46, 0.22]} />
        <meshStandardMaterial 
          color={jerseyColor} 
          emissive={jerseyColor} 
          emissiveIntensity={emissiveIntensity} 
          metalness={bodyMetalness} 
          roughness={bodyRoughness} 
        />
      </mesh>

      {/* Head / Helmet */}
      <group position={[0, 1.1, 0]}>
        <mesh ref={headRef} castShadow>
          <sphereGeometry args={[0.15, 12, 12]} />
          <meshStandardMaterial 
            color={skinColor} 
            emissive={color}
            emissiveIntensity={emissiveIntensity * 0.4}
            metalness={0.5} 
            roughness={0.2} 
          />
        </mesh>
        {/* Holographic visor */}
        <mesh position={[0, 0.02, 0.1]}>
          <boxGeometry args={[0.18, 0.05, 0.07]} />
          <meshBasicMaterial color={color} />
        </mesh>
      </group>

      {/* Left Arm */}
      <group position={[-0.24, 0.86, 0]}>
        <mesh ref={leftArmRef} position={[0, -0.18, 0]} castShadow>
          <cylinderGeometry args={[0.045, 0.035, 0.36, 6]} />
          <meshStandardMaterial 
            color={jerseyColor} 
            emissive={jerseyColor}
            emissiveIntensity={emissiveIntensity}
            metalness={bodyMetalness} 
            roughness={bodyRoughness} 
          />
        </mesh>
      </group>

      {/* Right Arm */}
      <group position={[0.24, 0.86, 0]}>
        <mesh ref={rightArmRef} position={[0, -0.18, 0]} castShadow>
          <cylinderGeometry args={[0.045, 0.035, 0.36, 6]} />
          <meshStandardMaterial 
            color={jerseyColor} 
            emissive={jerseyColor}
            emissiveIntensity={emissiveIntensity}
            metalness={bodyMetalness} 
            roughness={bodyRoughness} 
          />
        </mesh>
      </group>

      {/* Shorts */}
      <mesh position={[0, 0.44, 0]} castShadow>
        <boxGeometry args={[0.36, 0.12, 0.2]} />
        <meshStandardMaterial 
          color={shortsColor} 
          emissive={color}
          emissiveIntensity={emissiveIntensity * 0.15}
          metalness={0.4} 
          roughness={0.5} 
        />
      </mesh>

      {/* Left Leg */}
      <group position={[-0.12, 0.38, 0]}>
        <mesh ref={leftLegRef} position={[0, -0.18, 0]} castShadow>
          <cylinderGeometry args={[0.055, 0.045, 0.38, 6]} />
          <meshStandardMaterial 
            color={skinColor} 
            emissive={color}
            emissiveIntensity={emissiveIntensity * 0.3}
            metalness={bodyMetalness} 
            roughness={bodyRoughness} 
          />
        </mesh>
      </group>

      {/* Right Leg */}
      <group position={[0.12, 0.38, 0]}>
        <mesh ref={rightLegRef} position={[0, -0.18, 0]} castShadow>
          <cylinderGeometry args={[0.055, 0.045, 0.38, 6]} />
          <meshStandardMaterial 
            color={skinColor} 
            emissive={color}
            emissiveIntensity={emissiveIntensity * 0.3}
            metalness={bodyMetalness} 
            roughness={bodyRoughness} 
          />
        </mesh>
      </group>
    </group>
  );
}

export default function PlayerPosition({ data, isActive, onClick, onUpdatePosition }) {
  const ringRef = useRef();
  const [hovered, setHovered] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const { raycaster } = useThree();

  // Set color according to status
  const neonColor = isActive 
    ? "#00ff88" // active green
    : isDragging
      ? "#ffaa00" // drag orange
      : hovered 
        ? "#00e5ff" // hover cyan
        : "#0088ff"; // inactive blue

  useFrame((state) => {
    const t = state.clock.getElapsedTime();

    // Pulse ring scale and rotation
    if (ringRef.current) {
      const pulseScale = isDragging
        ? 1.25
        : 1.0 + Math.sin(t * 5) * 0.08;
      ringRef.current.scale.set(pulseScale, pulseScale, 1);
      ringRef.current.rotation.z = t * (isDragging ? 1.5 : 0.5);
    }
  });

  const handlePointerDown = (e) => {
    e.stopPropagation();
    e.target.setPointerCapture(e.pointerId);
    setIsDragging(true);
    onClick();
    document.body.style.cursor = "grabbing";
  };

  const handlePointerMove = (e) => {
    e.stopPropagation();
    if (isDragging) {
      const plane = new THREE.Plane(new THREE.Vector3(0, 1, 0), -0.2); // horizontal plane at y = 0.2
      const target = new THREE.Vector3();
      raycaster.ray.intersectPlane(plane, target);
      
      const clampedX = Math.max(-28, Math.min(28, target.x));
      const clampedZ = Math.max(-43, Math.min(43, target.z));
      
      onUpdatePosition([clampedX, 0.2, clampedZ]);
      document.body.style.cursor = "grabbing";
    }
  };

  const handlePointerUp = (e) => {
    e.stopPropagation();
    e.target.releasePointerCapture(e.pointerId);
    setIsDragging(false);
    document.body.style.cursor = hovered ? "pointer" : "default";
  };

  return (
    <group position={data.coords}>
      {/* Interactive Trigger Zone */}
      <mesh
        position={[0, 1, 0]}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerOver={(e) => {
          e.stopPropagation();
          setHovered(true);
          document.body.style.cursor = isDragging ? "grabbing" : "pointer";
        }}
        onPointerOut={() => {
          setHovered(false);
          if (!isDragging) {
            document.body.style.cursor = "default";
          }
        }}
      >
        <boxGeometry args={[3, 3, 3]} />
        <meshBasicMaterial visible={false} />
      </mesh>

      {/* Ground Ring */}
      <mesh 
        ref={ringRef}
        rotation={[-Math.PI / 2, 0, 0]} 
        position={[0, 0.02, 0]}
      >
        <ringGeometry args={[1.2, 1.35, 32]} />
        <meshBasicMaterial color={neonColor} side={THREE.DoubleSide} transparent opacity={0.8} />
      </mesh>

      {/* Inner Glowing Disk */}
      <mesh 
        rotation={[-Math.PI / 2, 0, 0]} 
        position={[0, 0.01, 0]}
      >
        <circleGeometry args={[1.2, 32]} />
        <meshBasicMaterial color={neonColor} transparent opacity={hovered || isActive ? 0.35 : 0.15} />
      </mesh>

      {/* Futuristic 3D Player Mannequin, facing down the pitch (rotation-y=Math.PI) */}
      <group rotation={[0, Math.PI, 0]} position={[0, 0.05, 0]}>
        <PlayerCharacter 
          roleId={data.id} 
          isActive={isActive} 
          hovered={hovered} 
          color={neonColor} 
        />
      </group>

      {/* Tag Overlay Label */}
      <Html
        position={[0, 1.95, 0]}
        center
        distanceFactor={24}
        style={{
          pointerEvents: "none"
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "2px" }}>
          <div
            style={{
              fontFamily: "'Orbitron', sans-serif",
              fontSize: "8px",
              fontWeight: "900",
              color: isActive ? "#020604" : "#fff",
              background: isActive ? "rgba(0, 255, 136, 0.9)" : "rgba(3, 10, 6, 0.75)",
              border: `1px solid ${neonColor}`,
              boxShadow: `0 0 8px ${neonColor}55`,
              padding: "1px 5px",
              borderRadius: "2px",
              whiteSpace: "nowrap",
              textTransform: "uppercase",
              letterSpacing: "0.05em",
              transition: "all 0.3s"
            }}
          >
            {data.role}
          </div>
          <div
            style={{
              fontFamily: "var(--font-body)",
              fontSize: "10px",
              fontWeight: "800",
              color: "#fff",
              background: "rgba(6, 18, 12, 0.85)",
              border: `1px solid ${neonColor}`,
              borderRadius: "3px",
              padding: "2px 6px",
              whiteSpace: "nowrap",
              boxShadow: `0 0 12px ${neonColor}44`,
              textShadow: "0 0 4px rgba(255,255,255,0.4)",
              transition: "all 0.3s",
              transform: hovered || isActive ? "scale(1.05)" : "scale(1.0)"
            }}
          >
            {data.character?.avatar} {data.character?.name}
          </div>
        </div>
      </Html>
    </group>
  );
}

