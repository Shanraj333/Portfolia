import React from "react";
import { Shield, Award, Calendar, BookOpen, Layers, Terminal, Sparkles, Send, Download } from "lucide-react";



export default function ScoutingCard({ activePosition, matchMode, ballArrived }) {
  if (!activePosition) {
    return (
      <div className="glass-card" style={{ width: "350px", pointerEvents: "auto" }}>
        <div className="card-title-scout">
          <span>Scouter Visor HUD</span>
          <span className="scout-index">STANDBY</span>
        </div>
        <p style={{ fontSize: "0.85rem", color: "#a5c7ae", lineHeight: "1.5" }}>
          Visor tracking is set to standby. Use the scouter buttons below or click on any player node on the field to start scanning Shanraj C's profile.
        </p>
        <div style={{ marginTop: "1rem", display: "flex", gap: "0.5rem", alignItems: "center" }}>
          <span style={{ width: "8px", height: "8px", background: "#00ff88", borderRadius: "50%", display: "inline-block", animation: "pulse 1s infinite" }}></span>
          <span style={{ fontSize: "0.75rem", fontFamily: "var(--font-title)", color: "#00ff88" }}>SCANNING FIELD...</span>
        </div>
      </div>
    );
  }

  if (!ballArrived) {
    return (
      <div className="glass-card scanning" style={{ width: "350px", pointerEvents: "none" }}>
        <div className="card-title-scout">
          <span>VECTOR IN TRANSIT</span>
          <span className="scout-index" style={{ color: "var(--neon-green)" }}>PASSING...</span>
        </div>
        <div style={{ padding: "1.5rem 0", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
          <div className="scouter-radar">
            <div className="radar-sweep"></div>
          </div>
          <p style={{ 
            fontFamily: "var(--font-title)", 
            fontSize: "0.8rem", 
            color: "var(--neon-green)", 
            marginTop: "1.5rem", 
            letterSpacing: "1.5px", 
            textAlign: "center",
            textTransform: "uppercase",
            animation: "blink 1s infinite"
          }}>
            Passing ball to {activePosition.role}...
          </p>
          <div className="scouter-progress-bar">
            <div className="scouter-progress-fill"></div>
          </div>
        </div>
      </div>
    );
  }

  const { id, role, section, badge, details, character } = activePosition;

  // Compute Career Match Mode mappings
  let mappedModeTitle = "";
  if (matchMode) {
    switch (id) {
      case "gk":
        mappedModeTitle = "MAN OF THE MATCH CARD (SUMMARY)";
        break;
      case "cb1":
      case "cb2":
        mappedModeTitle = "ACADEMIC FOUNDATION";
        break;
      case "lb":
        mappedModeTitle = "ASSISTS: CERTIFICATIONS";
        break;
      case "rb":
        mappedModeTitle = "MATCH STATS: EXPERIENCE";
        break;
      case "dm":
        mappedModeTitle = "POSSESSION: SKILLS RADAR";
        break;
      case "lm":
        mappedModeTitle = "BACKEND NODE STATS";
        break;
      case "rm":
        mappedModeTitle = "AI & ANALYTICS POSSESSION";
        break;
      case "am":
      case "lw":
        mappedModeTitle = "GOALS: FEATURED PROJECTS";
        break;
      case "rw":
        mappedModeTitle = "MATCH DAY ACHIEVEMENTS";
        break;
      case "st":
        mappedModeTitle = "TRANSFER MARKET: CONTACT";
        break;
      default:
        mappedModeTitle = "MATCH DATA";
    }
  }

  // Render content according to position ID
  const renderCardContent = () => {
    switch (id) {
      case "gk":
        return (
          <div className="fut-card">
            <div className="fut-card-header">
              <div className="fut-rating-box">
                <span className="fut-rating">94</span>
                <span className="fut-position">GK</span>
              </div>
              <div className="fut-shield-icon">🛡️</div>
            </div>
            
            <div className="fut-photo-placeholder">👤</div>
            
            <div className="fut-player-name">{details.name}</div>
            
            <div style={{ fontSize: "0.7rem", color: "#a5c7ae", textAlign: "center", fontStyle: "italic", marginBottom: "0.5rem" }}>
              {details.subtitle}
            </div>

            <div className="fut-stats-grid">
              <div className="fut-stat-row">
                <span className="stat-label">AI</span>
                <span className="stat-value">92</span>
              </div>
              <div className="fut-stat-row">
                <span className="stat-label">COD</span>
                <span className="stat-value">89</span>
              </div>
              <div className="fut-stat-row">
                <span className="stat-label">DEF</span>
                <span className="stat-value">94</span>
              </div>
              <div className="fut-stat-row">
                <span className="stat-label">SEC</span>
                <span className="stat-value">90</span>
              </div>
              <div className="fut-stat-row">
                <span className="stat-label">FST</span>
                <span className="stat-value">91</span>
              </div>
              <div className="fut-stat-row">
                <span className="stat-label">ENG</span>
                <span className="stat-value">88</span>
              </div>
            </div>
          </div>
        );

      case "cb1":
      case "cb2":
        return (
          <div className="experience-locker">
            <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", color: "#fff" }}>
              <BookOpen size={16} color="#00ff88" />
              <h4 style={{ fontFamily: "var(--font-title)", fontSize: "0.9rem" }}>{details.degree}</h4>
            </div>
            <p style={{ fontSize: "0.8rem", color: "var(--neon-cyan)" }}>{details.institution}</p>
            <p style={{ fontSize: "0.75rem", color: "#93b39c" }}>Period: {details.period} | <strong>{details.score}</strong></p>
            <p style={{ fontSize: "0.75rem", color: "#a5c7ae", lineHeight: "1.4", borderTop: "1px dashed rgba(0,255,136,0.15)", paddingTop: "0.5rem", marginTop: "0.5rem" }}>
              {details.description}
            </p>
          </div>
        );

      case "lb":
        return (
          <div className="experience-locker">
            {details.certs.map((cert, idx) => (
              <div className="locker-item" key={idx} style={{ borderLeftColor: "var(--neon-gold)", background: "rgba(255, 170, 0, 0.02)" }}>
                <div className="locker-title" style={{ color: "var(--neon-gold)", fontSize: "0.8rem" }}>{cert.name}</div>
                <div className="locker-subtitle">{cert.issuer}</div>
              </div>
            ))}
          </div>
        );

      case "rb":
        return (
          <div className="experience-locker">
            {details.jobs.map((job, idx) => (
              <div className="locker-item" key={idx}>
                <div className="locker-title">{job.title} — {job.company}</div>
                <div className="locker-subtitle">{job.period}</div>
                <ul style={{ fontSize: "0.7rem", color: "#a5c7ae", marginLeft: "1rem", marginTop: "0.4rem" }}>
                  {job.tasks.map((task, tIdx) => (
                    <li key={tIdx} style={{ marginBottom: "2px" }}>{task}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        );

      case "dm":
        return (
          <div className="skills-orbit-list">
            {details.categories.map((cat, idx) => (
              <div key={idx}>
                <div style={{ fontSize: "0.75rem", fontFamily: "var(--font-title)", color: "var(--neon-cyan)", marginBottom: "0.4rem" }}>
                  {cat.name.toUpperCase()}
                </div>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem", marginBottom: "0.8rem" }}>
                  {cat.items.map((item, itemIdx) => (
                    <span 
                      key={itemIdx} 
                      style={{ 
                        fontSize: "0.7rem", 
                        padding: "2px 8px", 
                        background: "rgba(0, 229, 255, 0.08)", 
                        border: "1px solid rgba(0, 229, 255, 0.25)",
                        color: "#fff",
                        borderRadius: "3px" 
                      }}
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        );

      case "lm":
      case "rm":
        return (
          <div className="experience-locker">
            <div style={{ fontFamily: "var(--font-title)", color: "var(--neon-cyan)", fontSize: "0.85rem" }}>
              Focus: {details.focus}
            </div>
            <p style={{ fontSize: "0.75rem", color: "#a5c7ae", lineHeight: "1.4", margin: "0.5rem 0" }}>
              {details.description}
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem", marginTop: "0.5rem" }}>
              {details.stack.map((tech, idx) => (
                <span key={idx} style={{ fontSize: "0.7rem", color: "var(--neon-green)", background: "rgba(0,255,136,0.08)", padding: "2px 8px", border: "1px solid rgba(0,255,136,0.2)", borderRadius: "3px" }}>
                  {tech}
                </span>
              ))}
            </div>
          </div>
        );

      case "am":
        return (
          <div className="experience-locker">
            <h4 style={{ fontFamily: "var(--font-title)", color: "#fff", fontSize: "0.9rem" }}>{details.name}</h4>
            <p style={{ fontSize: "0.75rem", color: "var(--neon-cyan)" }}>Stack: {details.tech}</p>
            <p style={{ fontSize: "0.75rem", color: "#a5c7ae", margin: "0.4rem 0" }}>{details.summary}</p>
            
            <div className="tactical-board">
              <span className="tactical-line">🛡️ System Tactical Architecture</span>
              {details.features.map((feat, idx) => (
                <div key={idx} style={{ fontSize: "0.7rem", color: "#93b39c" }}>• {feat}</div>
              ))}
            </div>
          </div>
        );

      case "lw":
        return (
          <div className="experience-locker">
            {details.projects.map((proj, idx) => (
              <div className="locker-item" key={idx}>
                <div className="locker-title">{proj.name}</div>
                <div className="locker-subtitle" style={{ color: "var(--neon-gold)" }}>Tech: {proj.tech}</div>
                <div className="locker-desc">{proj.desc}</div>
              </div>
            ))}
          </div>
        );

      case "rw":
        return (
          <div className="experience-locker">
            {details.records.map((rec, idx) => (
              <div key={idx} style={{ display: "flex", gap: "0.5rem", alignItems: "flex-start", marginBottom: "0.5rem" }}>
                <Award size={14} color="#00ff88" style={{ marginTop: "2px" }} />
                <span style={{ fontSize: "0.75rem", color: "#a5c7ae", lineHeight: "1.4" }}>{rec}</span>
              </div>
            ))}
          </div>
        );

      case "st":
        return (
          <div className="experience-locker">
            <div style={{ textAlign: "center", marginBottom: "1rem" }}>
              <div style={{ fontSize: "2rem", animation: "pulse 1s infinite" }}>⚽</div>
              <p style={{ fontSize: "0.8rem", color: "var(--neon-cyan)", fontFamily: "var(--font-title)" }}>
                {details.action}
              </p>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
              <div style={{ fontSize: "0.75rem", display: "flex", justifyContent: "space-between", borderBottom: "1px dashed rgba(0,255,136,0.15)", paddingBottom: "4px" }}>
                <span style={{ color: "#93b39c" }}>Email:</span>
                <span style={{ color: "#fff" }}>{details.email}</span>
              </div>
              <div style={{ fontSize: "0.75rem", display: "flex", justifyContent: "space-between", borderBottom: "1px dashed rgba(0,255,136,0.15)", paddingBottom: "4px" }}>
                <span style={{ color: "#93b39c" }}>Phone:</span>
                <span style={{ color: "#fff" }}>{details.phone}</span>
              </div>
            </div>

            <a className="scout-action-btn" href={`mailto:${details.email}`}>
              <Send size={14} />
              <span>SEND ALLIANCE INVITATION</span>
            </a>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="glass-card" style={{ width: "350px", pointerEvents: "auto" }}>
      <div className="card-title-scout">
        <span>{matchMode ? mappedModeTitle : section.toUpperCase()}</span>
        <span className="scout-index">{badge.toUpperCase()}</span>
      </div>

      <div style={{ marginBottom: "1rem", display: "flex", gap: "0.5rem" }}>
        <span style={{ fontSize: "0.65rem", padding: "2px 6px", background: "rgba(0, 255, 136, 0.1)", color: "var(--neon-green)", border: "1px solid var(--neon-green)", borderRadius: "3px", fontFamily: "var(--font-title)" }}>
          ROLE: {role}
        </span>
        <span style={{ fontSize: "0.65rem", padding: "2px 6px", background: "rgba(0, 229, 255, 0.1)", color: "var(--neon-cyan)", border: "1px solid var(--neon-cyan)", borderRadius: "3px", fontFamily: "var(--font-title)" }}>
          REGION: {section.toUpperCase()}
        </span>
      </div>

      {character && (
        <div style={{
          background: "rgba(0, 229, 255, 0.02)",
          border: "1px solid rgba(0, 229, 255, 0.15)",
          borderRadius: "4px",
          padding: "8px 12px",
          marginBottom: "1rem",
          position: "relative",
          overflow: "hidden"
        }}>
          <div style={{
            position: "absolute",
            left: 0,
            top: 0,
            bottom: 0,
            width: "3px",
            background: "var(--neon-cyan)",
            boxShadow: "0 0 8px var(--neon-cyan)"
          }}></div>
          
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "4px" }}>
            <span style={{
              fontFamily: "var(--font-title)",
              fontSize: "11px",
              fontWeight: "900",
              color: "#fff",
              textShadow: "0 0 6px rgba(0, 229, 255, 0.3)"
            }}>
              {character.avatar} {character.name.toUpperCase()}
            </span>
            <span style={{
              fontFamily: "var(--font-title)",
              fontSize: "8px",
              fontWeight: "900",
              color: "var(--neon-cyan)",
              background: "rgba(0, 229, 255, 0.15)",
              border: "1px solid var(--neon-cyan)",
              borderRadius: "3px",
              padding: "1px 5px"
            }}>
              {character.class.toUpperCase()}
            </span>
          </div>
          
          <p style={{
            fontSize: "0.72rem",
            color: "#a5c7ae",
            lineHeight: "1.4",
            margin: 0,
            fontStyle: "italic"
          }}>
            "{character.lore}"
          </p>
        </div>
      )}

      {renderCardContent()}
    </div>
  );
}
