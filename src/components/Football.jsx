import React, { useRef, useState, useEffect } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

export default function Football({ activePosition, onArrival, onStartPass, onShoot, shootTrigger }) {
  const groupRef = useRef();
  const ballRef = useRef();
  const shadowRef = useRef();
  const [hovered, setHovered] = useState(false);

  // Custom flight variables
  const isFlying = useRef(false);
  const isPassing = useRef(false);

  const startTime = useRef(0);
  const passStartTime = useRef(0);

  const posX = useRef(0);
  const posY = useRef(0.2);
  const posZ = useRef(38); // Starts at Goalkeeper position

  const shootStartCoords = useRef([0, 0.2, 38]);
  const shootTargetCoords = useRef([0, 2.2, -45.5]);
  const passStartCoords = useRef([0, 0.2, 38]);
  const passTargetCoords = useRef([0, 0.2, 38]);

  const prevActiveId = useRef(null);

  // Monitor activePosition change to trigger pass transitions
  useEffect(() => {
    if (!activePosition) return;

    if (prevActiveId.current === null) {
      // First position set (GK on entry) - snap ball directly
      prevActiveId.current = activePosition.id;
      posX.current = activePosition.coords[0];
      posY.current = activePosition.coords[1];
      posZ.current = activePosition.coords[2];
      return;
    }

    if (activePosition.id !== prevActiveId.current) {
      isPassing.current = true;
      isFlying.current = false; // cancel any active shot
      passStartTime.current = -1; // flag to set on next frame
      
      passStartCoords.current = [posX.current, posY.current, posZ.current];
      passTargetCoords.current = [...activePosition.coords];

      prevActiveId.current = activePosition.id;
      if (onStartPass) onStartPass();
    }
  }, [activePosition]);

  // Monitor shootTrigger change (from Space bar keyboard shortcut)
  useEffect(() => {
    if (shootTrigger && shootTrigger > 0) {
      if (isFlying.current || isPassing.current) return;

      startTime.current = -1;
      shootStartCoords.current = [posX.current, posY.current, posZ.current];
      
      const targetZ = shootStartCoords.current[2] > 0 ? -45.5 : 45.5;
      const targetX = (Math.random() - 0.5) * 5;
      const targetY = 1.0 + Math.random() * 2.2;
      shootTargetCoords.current = [targetX, targetY, targetZ];
      
      isFlying.current = true;

      if (onShoot) onShoot(targetZ);
    }
  }, [shootTrigger]);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();

    if (isPassing.current) {
      if (passStartTime.current === -1) {
        passStartTime.current = t;
      }
      const elapsed = t - passStartTime.current;
      const duration = 0.8; // swift pass transition
      
      if (elapsed < duration) {
        const pct = elapsed / duration;
        posX.current = passStartCoords.current[0] + pct * (passTargetCoords.current[0] - passStartCoords.current[0]);
        posZ.current = passStartCoords.current[2] + pct * (passTargetCoords.current[2] - passStartCoords.current[2]);
        
        // Low loft pass trajectory
        const startY = passStartCoords.current[1];
        const targetY = passTargetCoords.current[1];
        posY.current = startY + pct * (targetY - startY) + Math.sin(pct * Math.PI) * 1.5;

        // Spin the ball during pass
        if (ballRef.current) {
          ballRef.current.rotation.x += 0.2;
          ballRef.current.rotation.y += 0.25;
        }
      } else {
        isPassing.current = false;
        posX.current = passTargetCoords.current[0];
        posY.current = passTargetCoords.current[1];
        posZ.current = passTargetCoords.current[2];
        if (onArrival) onArrival();
      }
    } else if (isFlying.current) {
      if (startTime.current === -1) {
        startTime.current = t;
      }
      const elapsed = t - startTime.current;
      const duration = 1.6; // shoot duration
      
      if (elapsed < duration) {
        const pct = elapsed / duration;
        
        // X moves from start x to target x
        posX.current = shootStartCoords.current[0] + pct * (shootTargetCoords.current[0] - shootStartCoords.current[0]);
        
        // Z moves from start z to target z
        posZ.current = shootStartCoords.current[2] + pct * (shootTargetCoords.current[2] - shootStartCoords.current[2]);
        
        // Y follows a clean arc peaking at ~3.5m above start line
        const startY = shootStartCoords.current[1];
        posY.current = startY + pct * (shootTargetCoords.current[1] - startY) + Math.sin(pct * Math.PI) * 2.5;

        // Fast spin during shot
        if (ballRef.current) {
          ballRef.current.rotation.x += 0.4;
          ballRef.current.rotation.z += 0.2;
        }
      } else if (elapsed < duration + 0.8) {
        // Drop bounce in the net
        const dropPct = (elapsed - duration) / 0.8;
        posX.current = shootTargetCoords.current[0];
        posZ.current = shootTargetCoords.current[2];
        posY.current = shootTargetCoords.current[1] - dropPct * (shootTargetCoords.current[1] - 0.2) + Math.abs(Math.sin(dropPct * Math.PI * 2) * 0.3);
        
        if (ballRef.current) {
          ballRef.current.rotation.x += 0.05;
        }
      } else if (elapsed < duration + 3.2) {
        // Standby at goal net
        posX.current = shootTargetCoords.current[0];
        posY.current = 0.2;
        posZ.current = shootTargetCoords.current[2];
      } else {
        // Reset back to the current active position
        isFlying.current = false;
        posX.current = shootStartCoords.current[0];
        posY.current = shootStartCoords.current[1];
        posZ.current = shootStartCoords.current[2];
      }
    } else {
      // Idle floating
      posY.current = 0.32 + Math.sin(t * 3.5) * 0.06;
      if (activePosition) {
        posX.current = activePosition.coords[0];
        posZ.current = activePosition.coords[2];
      }
      if (ballRef.current) {
        ballRef.current.rotation.y = t * 0.8;
        ballRef.current.rotation.x = Math.sin(t * 0.4) * 0.1;
      }
    }

    // Update group position
    if (groupRef.current) {
      groupRef.current.position.set(posX.current, posY.current, posZ.current);
    }

    // Update shadow position and scale inside the group
    if (shadowRef.current) {
      shadowRef.current.position.set(0, -posY.current + 0.01, 0);
      const heightOffset = posY.current - 0.2;
      const opacity = Math.max(0.6 * (1 - heightOffset / 6), 0.05);
      shadowRef.current.material.opacity = opacity;
      
      const scale = Math.max(1 - heightOffset / 10, 0.45);
      shadowRef.current.scale.set(scale, scale, 1);
    }
  });

  const handleKick = (e) => {
    e.stopPropagation();
    if (isFlying.current || isPassing.current) return;

    startTime.current = -1;
    shootStartCoords.current = [posX.current, posY.current, posZ.current];

    const targetZ = shootStartCoords.current[2] > 0 ? -45.5 : 45.5;
    const targetX = (Math.random() - 0.5) * 5;
    const targetY = 1.0 + Math.random() * 2.2;
    shootTargetCoords.current = [targetX, targetY, targetZ];

    isFlying.current = true;

    if (onShoot) onShoot(targetZ);
  };

  const ballColor = hovered ? "#ffaa00" : "#00ff88";

  return (
    <group ref={groupRef}>
      {/* Interactive Trigger Zone */}
      <mesh
        onClick={handleKick}
        onPointerOver={(e) => {
          e.stopPropagation();
          setHovered(true);
          document.body.style.cursor = "pointer";
        }}
        onPointerOut={() => {
          setHovered(false);
          document.body.style.cursor = "default";
        }}
      >
        <boxGeometry args={[1.5, 1.5, 1.5]} />
        <meshBasicMaterial visible={false} />
      </mesh>

      {/* The Football Mesh */}
      <mesh ref={ballRef} castShadow>
        <sphereGeometry args={[0.35, 32, 32]} />
        <meshStandardMaterial
          color={hovered ? "#222" : "#111"}
          roughness={0.1}
          metalness={0.8}
        />
        <mesh>
          <icosahedronGeometry args={[0.36, 2]} />
          <meshBasicMaterial
            color={ballColor}
            wireframe
            transparent
            opacity={hovered ? 0.95 : 0.65}
          />
        </mesh>
      </mesh>

      {/* Ground Shadow */}
      <mesh ref={shadowRef} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[0.4, 16]} />
        <meshBasicMaterial color="#000000" transparent opacity={0.6} />
      </mesh>
    </group>
  );
}
