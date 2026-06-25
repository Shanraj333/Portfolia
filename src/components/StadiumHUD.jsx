import React, { useEffect, useRef, useState } from "react";
import { Play, Square, Volume2, VolumeX, Shield, Briefcase, Award, Zap, Code } from "lucide-react";

export default function StadiumHUD({ 
  activePosition, 
  onNext, 
  onPrev, 
  matchMode, 
  setMatchMode,
  scoreInfo,
  ballArrived
}) {
  const [isPlayingSound, setIsPlayingSound] = useState(false);
  const audioContextRef = useRef(null);
  const synthNodesRef = useRef([]);

  // Synthesize ambient stadium atmosphere using Web Audio API
  const toggleSound = () => {
    if (isPlayingSound) {
      // Stop synth
      synthNodesRef.current.forEach(node => node.stop());
      synthNodesRef.current = [];
      setIsPlayingSound(false);
    } else {
      // Start synth
      try {
        const AudioContext = window.AudioContext || window.webkitAudioContext;
        const ctx = new AudioContext();
        audioContextRef.current = ctx;

        // Generate low rumble (stadium hum)
        const osc1 = ctx.createOscillator();
        const osc2 = ctx.createOscillator();
        const filter = ctx.createBiquadFilter();
        const gain = ctx.createGain();

        osc1.type = "sine";
        osc1.frequency.setValueAtTime(55, ctx.currentTime); // low G pitch
        
        osc2.type = "sawtooth";
        osc2.frequency.setValueAtTime(55.2, ctx.currentTime); // detuned

        filter.type = "lowpass";
        filter.frequency.setValueAtTime(120, ctx.currentTime);

        gain.gain.setValueAtTime(0.25, ctx.currentTime);

        // Connect
        osc1.connect(filter);
        osc2.connect(filter);
        filter.connect(gain);
        gain.connect(ctx.destination);

        // Start
        osc1.start();
        osc2.start();

        synthNodesRef.current = [osc1, osc2];
        setIsPlayingSound(true);
      } catch (err) {
        console.warn("Web Audio not supported or blocked: ", err);
      }
    }
  };

  useEffect(() => {
    return () => {
      // Clean up synth nodes on unmount
      synthNodesRef.current.forEach(node => {
        try { node.stop(); } catch(e) {}
      });
    };
  }, []);

  return (
    <div className="scouter-hud">
      {/* SCOUTER GRID EFFECTS */}
      <div className="scouter-visor-effects">
        <div className="scouter-grid-bracket bracket-tl"></div>
        <div className="scouter-grid-bracket bracket-tr"></div>
        <div className="scouter-grid-bracket bracket-bl"></div>
        <div className="scouter-grid-bracket bracket-br"></div>
        <div className="visor-glitch-bar"></div>
      </div>

      {/* TOP SCOREBOARD */}
      <div className="stadium-scoreboard">
        <div className="scoreboard-matchday">MATCHDAY 01</div>
        
        <div className="scoreboard-teams">
          <span className="team-scout">SHANRAJ C FC</span>
          <span className="team-score">{scoreInfo.goals} - {scoreInfo.assists}</span>
          <span className="team-scout">SCOUT AI</span>
        </div>

        {/* Dynamic score summary based on mode */}
        <div className="scoreboard-stats">
          <div className="stat-item-hud" title="Experience Points">
            XP: <span>{scoreInfo.xp}</span>
          </div>
          <div className="stat-item-hud" title="Acquired Projects">
            GOALS: <span>{scoreInfo.goals}</span>
          </div>
          <div className="stat-item-hud" title="Certifications unlocked">
            AST: <span>{scoreInfo.assists}</span>
          </div>
        </div>

        {/* Match Mode Toggle */}
        <button 
          className={`scoreboard-mode-btn ${matchMode ? "active-match" : ""}`}
          onClick={() => setMatchMode(prev => !prev)}
        >
          {matchMode ? "⚡ CAREER MATCH MODE" : "🛡️ CLASSIC PORTFOLIO"}
        </button>
      </div>

      {/* SIDE CONTROLS AND NAVIGATION VISOR */}
      <div className="scouter-side-panel">
        {/* We place these controls here. Actual info cards render separately */}
        <div style={{ flex: 1 }}></div>

        {/* BOTTOM SCOUTER CONTROLLER */}
        <div className="scouter-bottom-bar">
          <button className="scouter-nav-btn" onClick={onPrev}>
            ◀ SCOUT PREV
          </button>
          
          <div className={`scouter-position-indicator ${!ballArrived ? "transit" : ""}`}>
            {!ballArrived 
              ? `⚽ PASSING TO ${activePosition ? activePosition.role : "BEACON"}`
              : activePosition ? activePosition.role : "TUNNEL INTERSECTION"
            }
          </div>

          <button className="scouter-nav-btn" onClick={onNext}>
            SCOUT NEXT ▶
          </button>

          {/* Synthesizer audio hud controls */}
          <div className="stadium-sound-hud">
            <button className="sound-toggle-btn" onClick={toggleSound} title="Toggle Stadium Rumble Sound">
              {isPlayingSound ? <Volume2 size={16} /> : <VolumeX size={16} />}
            </button>
            <div className="sound-bar-container">
              <div className={`sound-bar ${isPlayingSound ? "" : "paused"}`}></div>
              <div className={`sound-bar ${isPlayingSound ? "" : "paused"}`}></div>
              <div className={`sound-bar ${isPlayingSound ? "" : "paused"}`}></div>
              <div className={`sound-bar ${isPlayingSound ? "" : "paused"}`}></div>
            </div>
          </div>
        </div>

        <div style={{ flex: 1 }}></div>
      </div>
    </div>
  );
}
