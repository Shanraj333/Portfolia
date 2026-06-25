import React from "react";

export default function SquadRoster({ positions, activePosition, setActivePosition, ballArrived }) {
  return (
    <div className="glass-card" style={{ width: "280px", pointerEvents: "auto" }}>
      <div className="card-title-scout">
        <span>TACTICAL SQUAD ROSTER</span>
        <span className="scout-index">LINEUP</span>
      </div>
      <p style={{ fontSize: "0.75rem", color: "#a5c7ae", marginBottom: "0.8rem", lineHeight: "1.3" }}>
        Tap any position to execute a direct pass!
      </p>

      <div 
        style={{ 
          display: "flex", 
          flexDirection: "column", 
          gap: "0.4rem", 
          maxHeight: "360px", 
          overflowY: "auto", 
          paddingRight: "4px" 
        }} 
        className="custom-scrollbar"
      >
        {positions.map((pos) => {
          const isActive = activePosition && activePosition.id === pos.id;
          
          // Generate role initials (e.g. GK, CB, LB, ST, AM)
          const initials = pos.role
            .split(" ")
            .map(w => w[0])
            .join("");

          return (
            <button
              key={pos.id}
              onClick={() => {
                if (ballArrived && !isActive) {
                  setActivePosition(pos);
                }
              }}
              disabled={!ballArrived}
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                width: "100%",
                background: isActive 
                  ? "rgba(0, 255, 136, 0.12)" 
                  : "rgba(6, 18, 12, 0.45)",
                border: isActive 
                  ? "1px solid var(--neon-green)" 
                  : "1px solid rgba(0, 255, 136, 0.15)",
                borderRadius: "4px",
                padding: "6px 10px",
                cursor: !ballArrived ? "not-allowed" : "pointer",
                textAlign: "left",
                transition: "all 0.2s",
                fontFamily: "var(--font-body)",
                opacity: !ballArrived && !isActive ? 0.5 : 1
              }}
              className="roster-item"
            >
              <div style={{ display: "flex", alignItems: "center", gap: "0.6rem" }}>
                <span style={{
                  fontFamily: "var(--font-title)",
                  fontSize: "9px",
                  fontWeight: "900",
                  color: isActive ? "#020604" : "var(--neon-cyan)",
                  background: isActive ? "var(--neon-green)" : "rgba(0, 229, 255, 0.1)",
                  border: `1px solid ${isActive ? "var(--neon-green)" : "var(--neon-cyan)"}`,
                  borderRadius: "3px",
                  padding: "2px 5px",
                  minWidth: "32px",
                  textAlign: "center"
                }}>
                  {initials}
                </span>
                <div style={{ display: "flex", flexDirection: "column" }}>
                  <span style={{
                    fontSize: "0.75rem",
                    color: isActive ? "#fff" : "#c4ded0",
                    fontWeight: isActive ? "700" : "700"
                  }}>
                    {pos.character?.avatar} {pos.character?.name || pos.name}
                  </span>
                  <span style={{
                    fontSize: "0.6rem",
                    color: isActive ? "var(--neon-green)" : "rgba(165, 199, 174, 0.65)",
                    fontFamily: "var(--font-title)",
                    marginTop: "1px"
                  }}>
                    {pos.name}
                  </span>
                </div>
              </div>

              <div>
                {isActive ? (
                  <span style={{ fontSize: "0.7rem", color: "var(--neon-green)", fontWeight: "bold", letterSpacing: "1px" }}>
                    ⚽ BALL
                  </span>
                ) : (
                  <span style={{ fontSize: "0.65rem", color: "rgba(0, 255, 136, 0.3)" }} className="roster-pass-hint">
                    PASS ➔
                  </span>
                )}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
