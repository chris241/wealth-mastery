import { useState } from "react";

export default function BudgetTool() {
  const [income, setIncome] = useState(1500000);
  const save = Math.round(income * 0.20);
  const needs = Math.round(income * 0.50);
  const wants = Math.round(income * 0.30);
  const sections = [
    { label: "Besoins (50%)", amount: needs, color: "#5B7FBF", desc: "Loyer, nourriture, transport, santé" },
    { label: "Envies (30%)", amount: wants, color: "#C4A35A", desc: "Loisirs, shopping, restaurants" },
    { label: "Épargne & Investissement (20%)", amount: save, color: "#4A9B6E", desc: "10% épargne de sécurité + 10% investissement" },
  ];
  return (
    <div>
      <div style={{ textAlign: "center", marginBottom: 20 }}>
        <p style={{ fontSize: 11, color: "#999", letterSpacing: 1, textTransform: "uppercase", marginBottom: 4 }}>Revenu mensuel net</p>
        <p style={{ fontSize: 32, fontWeight: 700, color: "#fff" }}>{income.toLocaleString("fr")} Ar</p>
        <input type="range" min={400000} max={10000000} step={100000} value={income}
          onChange={e => setIncome(Number(e.target.value))}
          style={{ width: "80%", accentColor: "#C4A35A", marginTop: 8 }} />
      </div>
      <div style={{ display: "flex", height: 12, borderRadius: 6, overflow: "hidden", marginBottom: 20 }}>
        {sections.map((s, i) => (
          <div key={i} style={{ flex: i === 0 ? 5 : i === 1 ? 3 : 2, background: s.color }} />
        ))}
      </div>
      {sections.map((s, i) => (
        <div key={i} style={{
          display: "flex", justifyContent: "space-between", alignItems: "center",
          padding: "14px 16px", borderRadius: 14,
          background: "rgba(255,255,255,0.04)",
          border: "1px solid rgba(255,255,255,0.06)",
          marginBottom: 8,
        }}>
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <div style={{ width: 10, height: 10, borderRadius: 3, background: s.color }} />
              <span style={{ fontSize: 14, fontWeight: 600 }}>{s.label}</span>
            </div>
            <p style={{ fontSize: 12, color: "#777", marginTop: 2, marginLeft: 18 }}>{s.desc}</p>
          </div>
          <span style={{ fontSize: 20, fontWeight: 700, color: s.color }}>{s.amount.toLocaleString("fr")} Ar</span>
        </div>
      ))}
      <p style={{ textAlign: "center", marginTop: 16, fontSize: 12, color: "#888", fontStyle: "italic" }}>
        « Pour chaque 10 pièces, n'en dépense que 9. » — Arkad, Babylone
      </p>
    </div>
  );
}
