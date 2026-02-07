import { useState } from "react";

export default function CompoundCalc() {
  const [monthly, setMonthly] = useState(500000);
  const [rate, setRate] = useState(8);
  const [years, setYears] = useState(25);

  const results = [];
  for (let y = 0; y <= years; y += 5) {
    if (y === 0) { results.push({ year: 0, total: 0, invested: 0 }); continue; }
    const r = rate / 100 / 12;
    const n = y * 12;
    const total = monthly * ((Math.pow(1 + r, n) - 1) / r);
    results.push({ year: y, total: Math.round(total), invested: monthly * n });
  }
  if (years % 5 !== 0) {
    const r = rate / 100 / 12;
    const n = years * 12;
    const total = monthly * ((Math.pow(1 + r, n) - 1) / r);
    results.push({ year: years, total: Math.round(total), invested: monthly * n });
  }
  const maxTotal = Math.max(...results.map(r => r.total), 1);

  return (
    <div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12, marginBottom: 24 }}>
        {[
          { label: "Ar/mois", value: monthly, set: setMonthly, min: 100000, max: 5000000, step: 100000 },
          { label: "% rendement", value: rate, set: setRate, min: 1, max: 15, step: 0.5 },
          { label: "Années", value: years, set: setYears, min: 5, max: 50, step: 5 },
        ].map((s, i) => (
          <div key={i} style={{ textAlign: "center" }}>
            <p style={{ fontSize: 11, color: "#999", letterSpacing: 1, textTransform: "uppercase", marginBottom: 4 }}>{s.label}</p>
            <p style={{ fontSize: 24, fontWeight: 700, color: "#E8A838", marginBottom: 6 }}>{s.value}</p>
            <input type="range" min={s.min} max={s.max} step={s.step} value={s.value}
              onChange={e => s.set(Number(e.target.value))}
              style={{ width: "100%", accentColor: "#E8A838" }} />
          </div>
        ))}
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        {results.filter(r => r.year > 0).map((r, i) => (
          <div key={i}>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, marginBottom: 3 }}>
              <span style={{ color: "#999" }}>An {r.year}</span>
              <span style={{ color: "#E8A838", fontWeight: 600 }}>{r.total.toLocaleString("fr")} Ar</span>
            </div>
            <div style={{ position: "relative", height: 20, background: "rgba(255,255,255,0.05)", borderRadius: 6, overflow: "hidden" }}>
              <div style={{
                position: "absolute", height: "100%", borderRadius: 6,
                background: "rgba(232,168,56,0.2)",
                width: `${(r.invested / maxTotal) * 100}%`,
              }} />
              <div style={{
                position: "absolute", height: "100%", borderRadius: 6,
                background: "linear-gradient(90deg, #E8A838, #C4A35A)",
                width: `${(r.total / maxTotal) * 100}%`,
                opacity: 0.7,
              }} />
            </div>
          </div>
        ))}
      </div>
      <div style={{ display: "flex", gap: 16, marginTop: 12, fontSize: 11, color: "#888" }}>
        <span>🟫 Versé : {(monthly * years * 12).toLocaleString("fr")} Ar</span>
        <span>🟧 Intérêts : {(results[results.length - 1].total - monthly * years * 12).toLocaleString("fr")} Ar</span>
      </div>
      <p style={{ textAlign: "center", marginTop: 16, fontSize: 13, color: "#E8A838", fontStyle: "italic" }}>
        « L'intérêt composé est la 8ème merveille du monde. » — attribué à Einstein
      </p>
    </div>
  );
}
