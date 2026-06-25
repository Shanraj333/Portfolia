import React from "react";
import { Html } from "@react-three/drei";

export default function Scoreboard3D({ activePosition }) {
  const currentTitle = activePosition 
    ? activePosition.section.toUpperCase()
    : "SCOUT VISOR LOADED";

  const currentRole = activePosition
    ? activePosition.role.toUpperCase()
    : "STANDBY";

  return (
    <group position={[0, 12, -47]}>
      {/* Heavy Jumbotron Metal Frame */}
      <mesh castShadow receiveShadow>
        <boxGeometry args={[22, 10, 0.6]} />
        <meshStandardMaterial color="#0b1712" metalness={0.8} roughness={0.3} />
      </mesh>

      {/* Support pillars */}
      <mesh position={[-9, -6, 0]}>
        <cylinderGeometry args={[0.2, 0.2, 12]} />
        <meshStandardMaterial color="#050a08" metalness={0.9} />
      </mesh>
      <mesh position={[9, -6, 0]}>
        <cylinderGeometry args={[0.2, 0.2, 12]} />
        <meshStandardMaterial color="#050a08" metalness={0.9} />
      </mesh>

      {/* Glowing screen backing */}
      <mesh position={[0, 0, 0.31]}>
        <planeGeometry args={[21.4, 9.4]} />
        <meshBasicMaterial color="#030805" />
      </mesh>

      {/* Interactive HTML screen transformed into 3D */}
      <Html
        transform
        distanceFactor={6.2}
        position={[0, 0, 0.35]}
        scale={[1, 1, 1]}
        style={{
          width: "800px",
          height: "350px",
          pointerEvents: "none",
          userSelect: "none"
        }}
      >
        <div
          style={{
            width: "100%",
            height: "100%",
            background: "radial-gradient(circle, #021a11 0%, #010805 100%)",
            border: "2px solid #00ff88",
            boxShadow: "0 0 25px rgba(0, 255, 136, 0.3)",
            padding: "20px",
            color: "#e5ffe8",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            fontFamily: "'Orbitron', sans-serif",
            position: "relative"
          }}
        >
          {/* Futuristic corner screen elements */}
          <div style={{ position: "absolute", top: "10px", left: "10px", color: "#00e5ff", fontSize: "12px", opacity: 0.6 }}>[ VISOR-3D SYSTEM ]</div>
          <div style={{ position: "absolute", top: "10px", right: "10px", color: "#ffaa00", fontSize: "12px", opacity: 0.6 }}>SYS: ONLINE</div>
          <div style={{ position: "absolute", bottom: "10px", left: "10px", color: "#00ff88", fontSize: "11px", opacity: 0.5 }}>SHANRAJ C FC · CALICUT, KERALA</div>

          {/* Jumbotron Title Header */}
          <div style={{ display: "flex", justifyContent: "space-between", borderBottom: "1px dashed rgba(0, 255, 136, 0.3)", paddingBottom: "10px" }}>
            <div style={{ fontSize: "14px", fontWeight: "700", color: "#00ff88" }}>SCOUT REPORTING STADIUM</div>
            <div style={{ fontSize: "14px", color: "#00e5ff" }}>MATCH MIN: 90:00</div>
          </div>

          {/* Scouter details central display */}
          <div style={{ textAlign: "center", margin: "10px 0" }}>
            <h1 
              style={{ 
                fontSize: "36px", 
                fontWeight: "900", 
                color: "#fff", 
                letterSpacing: "0.1em",
                margin: "5px 0",
                textShadow: "0 0 15px rgba(255,255,255,0.4)" 
              }}
            >
              SHANRAJ C
            </h1>
            <p style={{ color: "#00ff88", fontSize: "14px", letterSpacing: "0.2em", textTransform: "uppercase" }}>
              AI &amp; FULL STACK DEVELOPER
            </p>
          </div>

          {/* Scouter visualizer bars */}
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderTop: "1px dashed rgba(0, 255, 136, 0.3)", paddingTop: "10px" }}>
            <div style={{ textAlign: "left" }}>
              <div style={{ fontSize: "10px", color: "#93b39c" }}>SCOUT TARGET POSITION</div>
              <div style={{ fontSize: "18px", fontWeight: "900", color: "#00e5ff" }}>{currentRole}</div>
            </div>
            
            <div style={{ display: "flex", gap: "6px" }}>
              {[...Array(8)].map((_, i) => (
                <div 
                  key={i} 
                  style={{ 
                    width: "10px", 
                    height: `${20 + Math.sin(i * 1.2) * 15}px`, 
                    background: "#00ff88",
                    opacity: 0.5 + (i * 0.05),
                    borderRadius: "2px"
                  }} 
                />
              ))}
            </div>

            <div style={{ textAlign: "right" }}>
              <div style={{ fontSize: "10px", color: "#93b39c" }}>VISOR SCOUT SECTION</div>
              <div style={{ fontSize: "14px", fontWeight: "700", color: "#00ff88" }}>{currentTitle}</div>
            </div>
          </div>
        </div>
      </Html>
    </group>
  );
}
