import { useState } from "react";
import { MODULES, TOOLS } from "./data/modules";
import CompoundCalc from "./components/CompoundCalc";
import BudgetTool from "./components/BudgetTool";
import AssetsTool from "./components/AssetsTool";
import FreedomScore from "./components/FreedomScore";
import "./App.css";

export default function WealthMasteryApp() {
  const [screen, setScreen] = useState("home");
  const [activeModule, setActiveModule] = useState(null);
  const [activeLesson, setActiveLesson] = useState(null);
  const [activeTool, setActiveTool] = useState(null);
  const [completedLessons, setCompletedLessons] = useState(() => {
    try {
      const saved = localStorage.getItem("wm-completed");
      return saved ? JSON.parse(saved) : {};
    } catch { return {}; }
  });

  const totalLessons = MODULES.reduce((s, m) => s + m.lessons.length, 0);
  const doneLessons = Object.values(completedLessons).filter(Boolean).length;

  const toggleLesson = (key) => {
    setCompletedLessons(prev => {
      const next = { ...prev, [key]: !prev[key] };
      localStorage.setItem("wm-completed", JSON.stringify(next));
      return next;
    });
  };

  return (
    <div style={{
      minHeight: "100vh",
      background: "linear-gradient(170deg, #0A0A14 0%, #12101E 40%, #0F0F1E 100%)",
      color: "#E8E6E3",
      fontFamily: "'DM Sans', 'Segoe UI', sans-serif",
      position: "relative",
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:opsz,wght@9..40,300;9..40,400;9..40,500;9..40,700&family=Playfair+Display:wght@400;600;700;900&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        @keyframes fadeUp { from { opacity: 0; transform: translateY(16px); } to { opacity: 1; transform: translateY(0); } }
        .fade-up { animation: fadeUp 0.45s ease forwards; }
        .card {
          border: 1px solid rgba(255,255,255,0.06);
          border-radius: 18px;
          padding: 20px;
          background: rgba(255,255,255,0.025);
          cursor: pointer;
          transition: all 0.3s;
        }
        .card:hover {
          border-color: rgba(255,255,255,0.15);
          transform: translateY(-3px);
          background: rgba(255,255,255,0.04);
        }
        .back-btn {
          width: 44px; height: 44px; border-radius: 12px;
          border: 1px solid rgba(255,255,255,0.08);
          background: rgba(255,255,255,0.04);
          color: #999; font-size: 18px; cursor: pointer;
          display: flex; align-items: center; justify-content: center;
          transition: all 0.2s; font-family: inherit;
        }
        .back-btn:hover { background: rgba(255,255,255,0.08); color: #fff; }
        .action-btn {
          width: 100%; padding: 16px; border-radius: 14px;
          border: none; font-family: 'DM Sans', sans-serif;
          font-size: 15px; font-weight: 600; cursor: pointer;
          transition: all 0.2s;
        }
        .action-btn:hover { transform: scale(1.02); }
        .action-btn:active { transform: scale(0.98); }
        input[type=range] { height: 6px; border-radius: 6px; outline: none; cursor: pointer; }
      `}</style>

      <div style={{ maxWidth: 560, margin: "0 auto", padding: "20px 20px 60px", position: "relative", zIndex: 1 }}>

        {/* HOME */}
        {screen === "home" && (
          <div className="fade-up">
            <div style={{ textAlign: "center", padding: "40px 0 32px" }}>
              <div style={{
                position: "absolute", top: 0, left: "50%", transform: "translateX(-50%)",
                width: 500, height: 250,
                background: "radial-gradient(ellipse, rgba(232,168,56,0.07) 0%, transparent 70%)",
                pointerEvents: "none",
              }} />
              <p style={{ fontSize: 11, letterSpacing: 4, textTransform: "uppercase", color: "#666", marginBottom: 14, fontWeight: 500 }}>
                14 livres • 1 système
              </p>
              <h1 style={{
                fontFamily: "'Playfair Display', Georgia, serif",
                fontSize: "clamp(26px, 6vw, 40px)", fontWeight: 700, lineHeight: 1.15, marginBottom: 10,
                background: "linear-gradient(135deg, #E8A838 20%, #C4A35A 50%, #E8E6E3 100%)",
                WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
              }}>
                La Maîtrise Financière
              </h1>
              <p style={{ fontSize: 14, color: "#777", maxWidth: 400, margin: "0 auto", lineHeight: 1.6 }}>
                Les principes combinés de la Psychologie de l'Argent, Babylone, Père Riche Père Pauvre, Pensez et Devenez Riche, Guide pour Investir, L'Investisseur Intelligent, The Millionaire Real Estate Agent, Secrets d'un Esprit Millionnaire, Moi Riche ? Pourquoi Pas !, Prenez Votre Argent en Main, Soignez Vos Problèmes d'Argent, Devenir Rentier Immobilier, L'Autoroute du Millionnaire & $100M Offers.
              </p>
            </div>

            {/* Progress */}
            <div style={{
              padding: "16px 20px", borderRadius: 16,
              background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.06)",
              marginBottom: 28, display: "flex", alignItems: "center", justifyContent: "space-between",
            }}>
              <div>
                <p style={{ fontSize: 11, color: "#888", letterSpacing: 1, textTransform: "uppercase" }}>Progression du cours</p>
                <p style={{ fontSize: 22, fontWeight: 700, color: "#E8A838", marginTop: 2 }}>
                  {doneLessons}/{totalLessons} leçons
                </p>
              </div>
              <div style={{ width: 52, height: 52, borderRadius: "50%",
                background: `conic-gradient(#E8A838 ${(doneLessons / totalLessons) * 360}deg, rgba(255,255,255,0.06) 0deg)`,
                display: "flex", alignItems: "center", justifyContent: "center",
              }}>
                <div style={{ width: 40, height: 40, borderRadius: "50%", background: "#0F0F1E",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: 12, fontWeight: 700, color: "#E8A838",
                }}>
                  {Math.round((doneLessons / totalLessons) * 100)}%
                </div>
              </div>
            </div>

            {/* Modules */}
            <p style={{ fontSize: 12, letterSpacing: 2, textTransform: "uppercase", color: "#666", marginBottom: 12, fontWeight: 500 }}>
              📚 Les 14 Modules
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: 10, marginBottom: 32 }}>
              {MODULES.map((m, mi) => {
                const modDone = m.lessons.filter((_, li) => completedLessons[`${mi}-${li}`]).length;
                return (
                  <div key={m.id} className="card" onClick={() => { setActiveModule(mi); setScreen("module"); }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                      <div style={{
                        width: 48, height: 48, borderRadius: 14, fontSize: 24,
                        display: "flex", alignItems: "center", justifyContent: "center",
                        background: `${m.color}18`,
                      }}>{m.icon}</div>
                      <div style={{ flex: 1 }}>
                        <p style={{ fontSize: 15, fontWeight: 600, marginBottom: 2 }}>{m.title}</p>
                        <p style={{ fontSize: 12, color: "#777" }}>{m.source}</p>
                      </div>
                      <div style={{ textAlign: "right" }}>
                        <p style={{ fontSize: 13, fontWeight: 600, color: m.color }}>{modDone}/{m.lessons.length}</p>
                      </div>
                    </div>
                    <div style={{ height: 3, borderRadius: 3, background: "rgba(255,255,255,0.06)", marginTop: 12 }}>
                      <div style={{ height: "100%", borderRadius: 3, background: m.color, width: `${(modDone / m.lessons.length) * 100}%`, transition: "width 0.4s" }} />
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Tools */}
            <p style={{ fontSize: 12, letterSpacing: 2, textTransform: "uppercase", color: "#666", marginBottom: 12, fontWeight: 500 }}>
              🛠️ Outils Pratiques
            </p>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
              {TOOLS.map(t => (
                <div key={t.id} className="card" onClick={() => { setActiveTool(t.id); setScreen("tool"); }}>
                  <div style={{ fontSize: 28, marginBottom: 8 }}>{t.icon}</div>
                  <p style={{ fontSize: 13, fontWeight: 600, marginBottom: 3 }}>{t.title}</p>
                  <p style={{ fontSize: 11, color: "#777", lineHeight: 1.4 }}>{t.desc}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* MODULE */}
        {screen === "module" && activeModule !== null && (
          <div className="fade-up">
            <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 24, paddingTop: 12 }}>
              <button className="back-btn" onClick={() => setScreen("home")}>←</button>
              <div>
                <p style={{ fontSize: 18, fontWeight: 700 }}>{MODULES[activeModule].icon} {MODULES[activeModule].title}</p>
                <p style={{ fontSize: 12, color: "#888" }}>{MODULES[activeModule].source}</p>
              </div>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {MODULES[activeModule].lessons.map((lesson, li) => {
                const key = `${activeModule}-${li}`;
                const done = completedLessons[key];
                return (
                  <div key={li} className="card"
                    style={{
                      borderColor: done ? `${MODULES[activeModule].color}40` : undefined,
                      background: done ? `${MODULES[activeModule].color}08` : undefined,
                    }}
                    onClick={() => { setActiveLesson(li); setScreen("lesson"); }}
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                      <div style={{
                        width: 36, height: 36, borderRadius: 10, fontSize: 14, fontWeight: 700,
                        display: "flex", alignItems: "center", justifyContent: "center",
                        background: done ? MODULES[activeModule].color : "rgba(255,255,255,0.06)",
                        color: done ? "#fff" : "#666",
                      }}>
                        {done ? "✓" : li + 1}
                      </div>
                      <div style={{ flex: 1 }}>
                        <p style={{ fontSize: 14, fontWeight: 600, color: done ? "#ccc" : "#fff" }}>
                          {lesson.title}
                        </p>
                        <p style={{ fontSize: 12, color: "#666", marginTop: 2 }}>{lesson.book}</p>
                      </div>
                      <span style={{ color: "#555", fontSize: 16 }}>→</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* LESSON */}
        {screen === "lesson" && activeModule !== null && activeLesson !== null && (() => {
          const mod = MODULES[activeModule];
          const lesson = mod.lessons[activeLesson];
          const key = `${activeModule}-${activeLesson}`;
          const done = completedLessons[key];
          return (
            <div className="fade-up">
              <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 24, paddingTop: 12 }}>
                <button className="back-btn" onClick={() => setScreen("module")}>←</button>
                <div>
                  <p style={{ fontSize: 12, color: mod.color, fontWeight: 500 }}>{mod.title} — Leçon {activeLesson + 1}</p>
                  <p style={{ fontSize: 18, fontWeight: 700 }}>{lesson.title}</p>
                </div>
              </div>

              <div style={{
                padding: 24, borderRadius: 18,
                background: `linear-gradient(135deg, ${mod.darkColor}, rgba(255,255,255,0.02))`,
                border: `1px solid ${mod.color}25`,
                marginBottom: 16,
              }}>
                <p style={{ fontSize: 11, letterSpacing: 2, textTransform: "uppercase", color: mod.color, marginBottom: 10, fontWeight: 600 }}>
                  💡 L'idée clé
                </p>
                <p style={{ fontSize: 15, lineHeight: 1.7, color: "#ddd" }}>
                  {lesson.key}
                </p>
              </div>

              <div style={{
                padding: 20, borderRadius: 16,
                background: "rgba(255,255,255,0.03)",
                border: "1px solid rgba(255,255,255,0.06)",
                marginBottom: 16,
              }}>
                <p style={{ fontSize: 11, letterSpacing: 2, textTransform: "uppercase", color: "#999", marginBottom: 8, fontWeight: 600 }}>
                  📌 Le principe
                </p>
                <p style={{ fontSize: 14, lineHeight: 1.6, color: "#bbb", fontWeight: 500 }}>
                  {lesson.principle}
                </p>
              </div>

              <div style={{
                padding: 20, borderRadius: 16,
                background: "rgba(74,155,110,0.06)",
                border: "1px solid rgba(74,155,110,0.15)",
                marginBottom: 16,
              }}>
                <p style={{ fontSize: 11, letterSpacing: 2, textTransform: "uppercase", color: "#4A9B6E", marginBottom: 8, fontWeight: 600 }}>
                  ✅ Passe à l'action
                </p>
                <p style={{ fontSize: 14, lineHeight: 1.6, color: "#aaa" }}>
                  {lesson.action}
                </p>
              </div>

              <p style={{ fontSize: 12, color: "#555", textAlign: "center", fontStyle: "italic", marginBottom: 24 }}>
                📖 {lesson.book}
              </p>

              <button
                className="action-btn"
                style={{
                  background: done ? "rgba(255,255,255,0.06)" : `linear-gradient(135deg, ${mod.color}, ${mod.color}CC)`,
                  color: done ? "#888" : "#fff",
                  boxShadow: done ? "none" : `0 8px 24px ${mod.color}30`,
                }}
                onClick={() => toggleLesson(key)}
              >
                {done ? "↩ Marquer comme non terminé" : "✓ J'ai compris et appliqué !"}
              </button>

              <div style={{ display: "flex", justifyContent: "space-between", marginTop: 16 }}>
                {activeLesson > 0 ? (
                  <button className="back-btn" style={{ width: "auto", padding: "10px 16px", fontSize: 13 }}
                    onClick={() => setActiveLesson(activeLesson - 1)}>
                    ← Précédent
                  </button>
                ) : <div />}
                {activeLesson < mod.lessons.length - 1 ? (
                  <button className="back-btn" style={{ width: "auto", padding: "10px 16px", fontSize: 13 }}
                    onClick={() => setActiveLesson(activeLesson + 1)}>
                    Suivant →
                  </button>
                ) : <div />}
              </div>
            </div>
          );
        })()}

        {/* TOOLS */}
        {screen === "tool" && activeTool && (
          <div className="fade-up">
            <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 24, paddingTop: 12 }}>
              <button className="back-btn" onClick={() => setScreen("home")}>←</button>
              <p style={{ fontSize: 18, fontWeight: 700 }}>
                {TOOLS.find(t => t.id === activeTool)?.icon} {TOOLS.find(t => t.id === activeTool)?.title}
              </p>
            </div>
            {activeTool === "compound-calc" && <CompoundCalc />}
            {activeTool === "budget" && <BudgetTool />}
            {activeTool === "assets" && <AssetsTool />}
            {activeTool === "freedom" && <FreedomScore />}
          </div>
        )}
      </div>
    </div>
  );
}
