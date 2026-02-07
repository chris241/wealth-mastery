import { useState } from "react";

export default function FreedomScore() {
  const [monthlyExpenses, setMonthlyExpenses] = useState(1000000);
  const [passiveIncome, setPassiveIncome] = useState(150000);
  const [savings, setSavings] = useState(6000000);

  const freedomPct = Math.min(Math.round((passiveIncome / monthlyExpenses) * 100), 100);
  const monthsRunway = Math.round(savings / monthlyExpenses);
  const yearsToFreedom = passiveIncome >= monthlyExpenses ? 0 :
    Math.ceil((monthlyExpenses - passiveIncome) * 12 * 25 / (savings > 0 ? savings * 0.08 + passiveIncome * 12 : passiveIncome * 12 || 1));

  const level = freedomPct >= 100 ? { name: "🏆 Libre !", color: "#FFD700" } :
    freedomPct >= 75 ? { name: "🔥 Presque libre", color: "#E8A838" } :
    freedomPct >= 50 ? { name: "⚡ En route", color: "#5B7FBF" } :
    freedomPct >= 25 ? { name: "🌱 Début du chemin", color: "#4A9B6E" } :
    { name: "🚀 Départ", color: "#C4A35A" };

  return (
    <div>
      <div style={{ textAlign: "center", marginBottom: 24 }}>
        <div style={{
          width: 150, height: 150, borderRadius: "50%", margin: "0 auto 16px",
          background: `conic-gradient(${level.color} ${freedomPct * 3.6}deg, rgba(255,255,255,0.06) 0deg)`,
          display: "flex", alignItems: "center", justifyContent: "center",
        }}>
          <div style={{
            width: 120, height: 120, borderRadius: "50%",
            background: "#0F0F1E",
            display: "flex", alignItems: "center", justifyContent: "center", flexDirection: "column",
          }}>
            <span style={{ fontSize: 36, fontWeight: 700, color: level.color }}>{freedomPct}%</span>
            <span style={{ fontSize: 11, color: "#888" }}>libre</span>
          </div>
        </div>
        <p style={{ fontSize: 18, fontWeight: 600, color: level.color }}>{level.name}</p>
        <p style={{ fontSize: 12, color: "#888", marginTop: 4 }}>
          Piste de survie : {monthsRunway} mois • {yearsToFreedom > 0 ? `~${yearsToFreedom} ans restants` : "Objectif atteint !"}
        </p>
      </div>

      {[
        { label: "Dépenses mensuelles", value: monthlyExpenses, set: setMonthlyExpenses, min: 250000, max: 5000000, step: 50000, color: "#E05555" },
        { label: "Revenus passifs/mois", value: passiveIncome, set: setPassiveIncome, min: 0, max: 5000000, step: 50000, color: "#4A9B6E" },
        { label: "Épargne totale", value: savings, set: setSavings, min: 0, max: 100000000, step: 500000, color: "#5B7FBF" },
      ].map((s, i) => (
        <div key={i} style={{ marginBottom: 16 }}>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
            <span style={{ fontSize: 13, color: "#999" }}>{s.label}</span>
            <span style={{ fontSize: 15, fontWeight: 600, color: s.color }}>{s.value.toLocaleString("fr")} Ar</span>
          </div>
          <input type="range" min={s.min} max={s.max} step={s.step} value={s.value}
            onChange={e => s.set(Number(e.target.value))}
            style={{ width: "100%", accentColor: s.color }} />
        </div>
      ))}
      <p style={{ fontSize: 12, color: "#888", fontStyle: "italic", textAlign: "center", marginTop: 12 }}>
        « La plus grande forme de richesse est la capacité de se réveiller chaque matin et de dire : je fais ce que je veux aujourd'hui. » — Morgan Housel
      </p>
    </div>
  );
}
