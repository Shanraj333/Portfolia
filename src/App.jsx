import React, { useState, useEffect } from "react";
import confetti from "canvas-confetti";
import { Shield, Play } from "lucide-react";

import { playerPositions } from "./data/positions";
import StadiumCanvas from "./components/StadiumCanvas";
import StadiumHUD from "./components/StadiumHUD";
import ScoutingCard from "./components/ScoutingCard";
import SquadRoster from "./components/SquadRoster";

export default function App() {
  const [tunnelActive, setTunnelActive] = useState(true);
  const [activePosition, setActivePosition] = useState(null);
  const [matchMode, setMatchMode] = useState(true);
  const [ballArrived, setBallArrived] = useState(true);
  const [shootTrigger, setShootTrigger] = useState(0);
  const [positions, setPositions] = useState(playerPositions);
  const [shootGoalZ, setShootGoalZ] = useState(null);
  
  const handleUpdatePosition = (id, newCoords) => {
    setPositions(prev => prev.map(pos => {
      if (pos.id === id) {
        const deltaX = newCoords[0] - pos.coords[0];
        const deltaZ = newCoords[2] - pos.coords[2];
        const updatedPos = {
          ...pos,
          coords: [newCoords[0], pos.coords[1], newCoords[2]],
          cameraPos: [pos.cameraPos[0] + deltaX, pos.cameraPos[1], pos.cameraPos[2] + deltaZ],
          cameraLookAt: [pos.cameraLookAt[0] + deltaX, pos.cameraLookAt[1], pos.cameraLookAt[2] + deltaZ]
        };
        if (activePosition && activePosition.id === id) {
          setActivePosition(updatedPos);
        }
        return updatedPos;
      }
      return pos;
    }));
  };
  
  // Game state scores
  const [scoreInfo, setScoreInfo] = useState({
    goals: 1, // matches featured projects count (Votrix ZKP)
    assists: 4, // certs count
    xp: 891 // based on CGPA 8.91
  });

  const handleEnterStadium = () => {
    setTunnelActive(false);
    // Focus GK (first position) on entry
    setTimeout(() => {
      setActivePosition(positions[0]);
    }, 1000);
  };

  const handleNextPosition = () => {
    if (tunnelActive) return;
    if (!activePosition) {
      setActivePosition(positions[0]);
      return;
    }
    const curIdx = positions.findIndex((p) => p.id === activePosition.id);
    const nextIdx = (curIdx + 1) % positions.length;
    setActivePosition(positions[nextIdx]);
  };

  const handlePrevPosition = () => {
    if (tunnelActive) return;
    if (!activePosition) {
      setActivePosition(positions[positions.length - 1]);
      return;
    }
    const curIdx = positions.findIndex((p) => p.id === activePosition.id);
    const prevIdx = (curIdx - 1 + positions.length) % positions.length;
    setActivePosition(positions[prevIdx]);
  };

  // Triggered when football is kicked (from click or spacebar)
  const handleFootballKick = (targetZ) => {
    const goalZ = targetZ !== undefined ? targetZ : (activePosition ? (activePosition.coords[2] > 0 ? -45.5 : 45.5) : -45.5);
    setShootGoalZ(goalZ);

    // Increment goals / projects score
    setScoreInfo(prev => ({
      ...prev,
      goals: prev.goals + 1,
      xp: prev.xp + 150 // award xp for kick
    }));

    // Trigger visual confetti rewards
    confetti({
      particleCount: 120,
      spread: 80,
      origin: { y: 0.6 }
    });

    // Reset shootGoalZ after 4.8 seconds to return camera to player
    setTimeout(() => {
      setShootGoalZ(null);
    }, 4800);
  };

  const handleDirectionalPass = (direction) => {
    if (tunnelActive || !activePosition || !ballArrived) return;

    const [cx, , cz] = activePosition.coords;
    let dirVec = [0, 0];

    switch (direction) {
      case "up":
        dirVec = [0, -1]; // Forward (Negative Z)
        break;
      case "down":
        dirVec = [0, 1]; // Backward (Positive Z)
        break;
      case "left":
        dirVec = [-1, 0]; // Left (Negative X)
        break;
      case "right":
        dirVec = [1, 0]; // Right (Positive X)
        break;
      default:
        return;
    }

    let bestCandidate = null;
    let highestScore = -Infinity;

    positions.forEach((pos) => {
      if (pos.id === activePosition.id) return; // Skip self

      const [px, , pz] = pos.coords;
      const dx = px - cx;
      const dz = pz - cz;
      const dist = Math.sqrt(dx * dx + dz * dz);

      if (dist === 0) return;

      // Cosine similarity
      const cosSim = (dx * dirVec[0] + dz * dirVec[1]) / dist;

      // Accept candidates within roughly 75 degrees of target direction
      if (cosSim > 0.25) {
        // Favor directness and proximity
        const score = cosSim / Math.pow(dist, 0.7);
        if (score > highestScore) {
          highestScore = score;
          bestCandidate = pos;
        }
      }
    });

    if (bestCandidate) {
      setActivePosition(bestCandidate);
    }
  };

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (tunnelActive) return;
      if (e.key === "ArrowRight") {
        handleDirectionalPass("right");
      } else if (e.key === "ArrowLeft") {
        handleDirectionalPass("left");
      } else if (e.key === "ArrowUp") {
        handleDirectionalPass("up");
      } else if (e.key === "ArrowDown") {
        handleDirectionalPass("down");
      } else if (e.key === " " || e.code === "Space") {
        e.preventDefault();
        if (ballArrived) {
          setShootTrigger(prev => prev + 1);
        }
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [tunnelActive, activePosition, ballArrived]);

  return (
    <div style={{ width: "100vw", height: "100vh", position: "relative", overflow: "hidden" }}>
      {/* TUNNEL INTRO SPLASH SCREEN */}
      <div className={`tunnel-intro-screen ${!tunnelActive ? "hide-tunnel" : ""}`}>
        <div style={{ textAlign: "center", maxWidth: "600px" }}>
          <div style={{ display: "flex", justifyContent: "center", marginBottom: "1.5rem" }}>
            <Shield size={64} color="#00ff88" style={{ filter: "drop-shadow(0 0 15px rgba(0, 255, 136, 0.4))" }} />
          </div>
          <h1 className="tunnel-header">SHANRAJ C</h1>
          <p className="tunnel-sub">SCOUTER AI &amp; FULL STACK PORTFOLIO</p>
          
          <p style={{ fontSize: "0.85rem", color: "#a5c7ae", lineHeight: "1.6", marginBottom: "2.5rem" }}>
            A scout report tracking the B.Tech Computer Science graduate under stadium floodlights. Walk into the ground and scan positions to analyze capabilities.
          </p>

          <button className="tunnel-action-btn" onClick={handleEnterStadium}>
            ENTER STADIUM
          </button>

          <p className="mobile-view-hud-warning">
            ⚠️ Scout visor panels are optimized for larger viewports. Rotate device for best results.
          </p>
        </div>
      </div>

      {/* R3F 3D CANVAS STADIUM ENVIRONMENT */}
      <StadiumCanvas
        positions={positions}
        activePosition={activePosition}
        setActivePosition={setActivePosition}
        tunnelActive={tunnelActive}
        onFootballKick={handleFootballKick}
        onBallArrival={() => setBallArrived(true)}
        onBallStartPass={() => setBallArrived(false)}
        shootTrigger={shootTrigger}
        onUpdatePosition={handleUpdatePosition}
        shootGoalZ={shootGoalZ}
      />

      {/* HUD SCOUTER OVERLAYS (visible when out of the tunnel) */}
      {!tunnelActive && (
        <>
          {/* Main Scouter hud panel */}
          <StadiumHUD
            activePosition={activePosition}
            onNext={handleNextPosition}
            onPrev={handlePrevPosition}
            matchMode={matchMode}
            setMatchMode={setMatchMode}
            scoreInfo={scoreInfo}
            ballArrived={ballArrived}
          />

          {/* Left panel showing the active scouting card details */}
          <div style={{ position: "absolute", left: "1.5rem", top: "7rem", zIndex: 12, pointerEvents: "none" }}>
            <ScoutingCard
              activePosition={activePosition}
              matchMode={matchMode}
              ballArrived={ballArrived}
            />
          </div>

          {/* Right panel showing the squad lineup roster */}
          <div style={{ position: "absolute", right: "1.5rem", top: "7rem", zIndex: 12 }}>
            <SquadRoster
              positions={positions}
              activePosition={activePosition}
              setActivePosition={setActivePosition}
              ballArrived={ballArrived}
            />
          </div>
        </>
      )}
    </div>
  );
}
