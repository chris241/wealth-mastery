import { useState } from "react";

export default function AssetsTool() {
  const [assets, setAssets] = useState([
    { name: "ETF Monde", value: 25000000, income: 150000 },
    { name: "Livret A", value: 15000000, income: 40000 },
  ]);
  const [liabilities, setLiabilities] = useState([
    { name: "Crédit auto", value: 40000000, cost: 1250000 },
  ]);
  const [newItem, setNewItem] = useState({ name: "", value: "", flow: "" });
  const [addingTo, setAddingTo] = useState(null);

  const totalAssetValue = assets.reduce((s, a) => s + a.value, 0);
  const totalAssetIncome = assets.reduce((s, a) => s + a.income, 0);
  const totalLiabValue = liabilities.reduce((s, a) => s + a.value, 0);
  const totalLiabCost = liabilities.reduce((s, a) => s + a.cost, 0);
  const netWorth = totalAssetValue - totalLiabValue;
  const netCashflow = totalAssetIncome - totalLiabCost;

  const addItem = (type) => {
    if (!newItem.name || !newItem.value) return;
    const item = { name: newItem.name, value: Number(newItem.value), [type === "asset" ? "income" : "cost"]: Number(newItem.flow) || 0 };
    if (type === "asset") setAssets(prev => [...prev, item]);
    else setLiabilities(prev => [...prev, item]);
    setNewItem({ name: "", value: "", flow: "" });
    setAddingTo(null);
  };

  const inputStyle = {
    padding: "8px 10px", borderRadius: 8,
    border: "1px solid rgba(255,255,255,0.1)",
    background: "rgba(255,255,255,0.05)",
    color: "#fff", fontSize: 13, fontFamily: "inherit",
  };

  return (
    <div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 20 }}>
        <div style={{ padding: 16, borderRadius: 14, background: "rgba(74,155,110,0.1)", border: "1px solid rgba(74,155,110,0.2)", textAlign: "center" }}>
          <p style={{ fontSize: 11, color: "#4A9B6E", letterSpacing: 1, textTransform: "uppercase" }}>Valeur nette</p>
          <p style={{ fontSize: 24, fontWeight: 700, color: netWorth >= 0 ? "#4A9B6E" : "#E05555" }}>{netWorth.toLocaleString("fr")} Ar</p>
        </div>
        <div style={{ padding: 16, borderRadius: 14, background: `rgba(${netCashflow >= 0 ? "74,155,110" : "224,85,85"},0.1)`, border: `1px solid rgba(${netCashflow >= 0 ? "74,155,110" : "224,85,85"},0.2)`, textAlign: "center" }}>
          <p style={{ fontSize: 11, color: netCashflow >= 0 ? "#4A9B6E" : "#E05555", letterSpacing: 1, textTransform: "uppercase" }}>Cashflow /mois</p>
          <p style={{ fontSize: 24, fontWeight: 700, color: netCashflow >= 0 ? "#4A9B6E" : "#E05555" }}>{netCashflow >= 0 ? "+" : ""}{netCashflow.toLocaleString("fr")} Ar</p>
        </div>
      </div>

      {[
        { title: "✅ Actifs (mettent de l'argent dans ta poche)", items: assets, type: "asset", color: "#4A9B6E", flowLabel: "Revenu/mois" },
        { title: "❌ Passifs (retirent de l'argent de ta poche)", items: liabilities, type: "liability", color: "#E05555", flowLabel: "Coût/mois" },
      ].map((section) => (
        <div key={section.type} style={{ marginBottom: 20 }}>
          <p style={{ fontSize: 13, fontWeight: 600, color: section.color, marginBottom: 8 }}>{section.title}</p>
          {section.items.map((item, i) => (
            <div key={i} style={{
              display: "flex", justifyContent: "space-between", alignItems: "center",
              padding: "10px 14px", borderRadius: 10,
              background: "rgba(255,255,255,0.03)",
              border: "1px solid rgba(255,255,255,0.05)",
              marginBottom: 6,
            }}>
              <span style={{ fontSize: 14 }}>{item.name}</span>
              <div style={{ textAlign: "right" }}>
                <span style={{ fontSize: 14, fontWeight: 600 }}>{item.value.toLocaleString("fr")} Ar</span>
                <span style={{ fontSize: 11, color: section.color, marginLeft: 8 }}>
                  {section.type === "asset" ? "+" : "-"}{(item.income || item.cost || 0).toLocaleString("fr")} Ar/m
                </span>
              </div>
            </div>
          ))}
          {addingTo === section.type ? (
            <div style={{ display: "flex", gap: 6, marginTop: 6 }}>
              <input placeholder="Nom" value={newItem.name} onChange={e => setNewItem(p => ({...p, name: e.target.value}))}
                style={{ ...inputStyle, flex: 2 }} />
              <input placeholder="Valeur" type="number" value={newItem.value} onChange={e => setNewItem(p => ({...p, value: e.target.value}))}
                style={{ ...inputStyle, flex: 1 }} />
              <input placeholder="Ar/m" type="number" value={newItem.flow} onChange={e => setNewItem(p => ({...p, flow: e.target.value}))}
                style={{ ...inputStyle, flex: 1 }} />
              <button onClick={() => addItem(section.type)} style={{ padding: "8px 14px", borderRadius: 8, border: "none", background: section.color, color: "#fff", fontWeight: 600, cursor: "pointer", fontSize: 14 }}>+</button>
            </div>
          ) : (
            <button onClick={() => setAddingTo(section.type)} style={{
              width: "100%", padding: "8px", borderRadius: 10, border: "1px dashed rgba(255,255,255,0.1)",
              background: "transparent", color: "#666", cursor: "pointer", fontSize: 13, fontFamily: "inherit",
            }}>+ Ajouter</button>
          )}
        </div>
      ))}
      <p style={{ fontSize: 12, color: "#888", fontStyle: "italic", textAlign: "center" }}>
        « Les riches achètent des actifs. Les pauvres n'ont que des dépenses. La classe moyenne achète des passifs qu'elle pense être des actifs. » — Robert Kiyosaki
      </p>
    </div>
  );
}
