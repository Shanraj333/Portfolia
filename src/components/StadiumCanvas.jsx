import React, { useEffect, useRef } from "react";
import { Canvas, useThree } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import { EffectComposer, Bloom } from "@react-three/postprocessing";
import gsap from "gsap";
import * as THREE from "three";

import Pitch from "./Pitch";
import Floodlights from "./Floodlights";
import PlayerPosition from "./PlayerPosition";
import Football from "./Football";
import Scoreboard3D from "./Scoreboard3D";

// Custom R3F component to manage camera transitions using GSAP
function CameraController({ activePosition, tunnelActive, shootGoalZ }) {
  const { camera } = useThree();
  const controlsRef = useRef();

  useEffect(() => {
    if (tunnelActive) {
      // Starting camera view inside the tunnel entrance looking out
      gsap.to(camera.position, {
        x: 0,
        y: 4,
        z: 60,
        duration: 1.5,
        ease: "power2.out"
      });
      return;
    }

    if (shootGoalZ !== null) {
      const directionZ = shootGoalZ > 0 ? -1 : 1;
      const camX = activePosition ? activePosition.coords[0] * 0.7 : 0;
      const camY = activePosition ? activePosition.coords[1] + 5.5 : 8;
      const camZ = activePosition ? activePosition.coords[2] + directionZ * 12 : 0;

      gsap.to(camera.position, {
        x: camX,
        y: camY,
        z: camZ,
        duration: 1.5,
        ease: "power2.out"
      });

      if (controlsRef.current) {
        gsap.to(controlsRef.current.target, {
          x: 0,
          y: 2.2,
          z: shootGoalZ,
          duration: 1.2,
          ease: "power2.out",
          onUpdate: () => {
            if (controlsRef.current) controlsRef.current.update();
          }
        });
      }
      return;
    }

    if (activePosition) {
      const [tx, ty, tz] = activePosition.cameraLookAt;
      const [px, py, pz] = activePosition.cameraPos;

      // Animate Camera Position
      gsap.to(camera.position, {
        x: px,
        y: py,
        z: pz,
        duration: 2.2,
        ease: "power3.inOut"
      });

      // Animate LookAt / Orbit Controls Target
      if (controlsRef.current) {
        gsap.to(controlsRef.current.target, {
          x: tx,
          y: ty,
          z: tz,
          duration: 2.2,
          ease: "power3.inOut",
          onUpdate: () => {
            if (controlsRef.current) controlsRef.current.update();
          }
        });
      }
    } else {
      // Default overall scouter view
      gsap.to(camera.position, {
        x: 0,
        y: 28,
        z: 68,
        duration: 2.5,
        ease: "power3.inOut"
      });
      if (controlsRef.current) {
        gsap.to(controlsRef.current.target, {
          x: 0,
          y: 1,
          z: 0,
          duration: 2.5,
          ease: "power3.inOut",
          onUpdate: () => {
            if (controlsRef.current) controlsRef.current.update();
          }
        });
      }
    }
  }, [activePosition, tunnelActive, camera, shootGoalZ]);

  return (
    <OrbitControls
      ref={controlsRef}
      enableDamping
      dampingFactor={0.05}
      maxPolarAngle={Math.PI / 2 - 0.05} // don't go under pitch plane
      minDistance={10}
      maxDistance={90}
    />
  );
}

export default function StadiumCanvas({ 
  positions, 
  activePosition, 
  setActivePosition, 
  tunnelActive,
  onFootballKick,
  onBallArrival,
  onBallStartPass,
  shootTrigger,
  onUpdatePosition,
  shootGoalZ
}) {
  return (
    <div className="three-canvas-container">
      <Canvas
        shadows
        camera={{ position: [0, 4, 75], fov: 45 }}
        gl={{ antialias: true, toneMapping: THREE.ACESFilmicToneMapping }}
      >
        {/* Pitch ground */}
        <Pitch />

        {/* Floodlights and volumetric towers */}
        <Floodlights />

        {/* Scoreboard Jumbotron screen */}
        <Scoreboard3D activePosition={activePosition} />

        {/* Player lineup beacons */}
        {positions.map((pos) => {
          const isCurrent = activePosition && activePosition.id === pos.id;
          return (
            <PlayerPosition
              key={pos.id}
              data={pos}
              isActive={isCurrent}
              onClick={() => setActivePosition(pos)}
              onUpdatePosition={(newCoords) => onUpdatePosition(pos.id, newCoords)}
            />
          );
        })}

        {/* Global interactive passing Football */}
        {!tunnelActive && (
          <Football
            activePosition={activePosition}
            onArrival={onBallArrival}
            onStartPass={onBallStartPass}
            onShoot={onFootballKick}
            shootTrigger={shootTrigger}
          />
        )}

        {/* Camera transitions logic */}
        <CameraController activePosition={activePosition} tunnelActive={tunnelActive} shootGoalZ={shootGoalZ} />

        {/* Post-processing Bloom for scouter glow */}
        <EffectComposer>
          <Bloom
            luminanceThreshold={0.25}
            luminanceSmoothing={0.7}
            height={300}
            intensity={1.2}
          />
        </EffectComposer>
      </Canvas>
    </div>
  );
}
