import { C } from '../constants/index.js';

export default function StatusTabs({ active, onChange, counts, tl }) {
  const { N, MT, TI, BR } = C;
  const tabs = [
    { key:"all",          label:tl("all") },
    { key:"for sale",     label:tl("forSale") },
    { key:"upcoming",     label:tl("upcoming") },
    { key:"bulk deals",   label:tl("bulkDeals") },
    { key:"total loss",   label:tl("totalLoss") },
    { key:"not running",  label:tl("notRunning") },
    { key:"blacklisted",  label:tl("blacklisted") },
    { key:"disputed",     label:tl("disputed") },
  ];
  return (
    <div style={{ display:"flex",background:"#fff",borderBottom:`1px solid ${BR}`,overflowX:"auto" }}>
      {tabs.map(t => {
        const on = active === t.key;
        return (
          <button key={t.key} onClick={() => onChange(t.key)} style={{
            flex:"0 0 auto",padding:"10px 16px",border:"none",cursor:"pointer",background:"transparent",
            fontSize:"0.82rem",fontWeight:on?700:500,color:on?N:MT,
            borderBottom:on?`2.5px solid ${N}`:"2.5px solid transparent",
            display:"flex",alignItems:"center",gap:5,whiteSpace:"nowrap"
          }}>
            {t.label}
            {counts[t.key] !== undefined && (
              <span style={{ background:on?TI:"#f1f5f9",color:on?N:MT,fontSize:"0.68rem",fontWeight:700,padding:"1px 6px",borderRadius:10 }}>
                {counts[t.key]}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}
