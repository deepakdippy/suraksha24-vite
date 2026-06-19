import { useState } from 'react';
import { X, Check, ChevronDown } from 'lucide-react';
import { C } from '../constants/index.js';

export default function FilterChips({ master, filters, setFilters, tl }) {
  const { N, MT, TI, BR, TX } = C;
  const groups = [
    { key:"make",        label:tl("make"),          options:master.makes||[] },
    { key:"state",       label:tl("state"),          options:master.states||[] },
    { key:"parkingYard", label:tl("parkingYard"),    options:master.parkingYards||[] },
    { key:"fuelType",    label:tl("fuel"),           options:master.fuelTypes||["Petrol","Diesel","CNG","Petrol+CNG","Electric","Hybrid"] },
    { key:"rcStatus",    label:tl("rcStatusLabel"),  options:master.rcStatuses||["Original","Lost","Photocopy"] },
  ];
  const [activeGroup, setActiveGroup] = useState(null);
  const openGroup = groups.find(g => g.key === activeGroup);

  const toggle = (key, val) => {
    const v = String(val||"").trim().toLowerCase();
    setFilters(prev => {
      const cur = (prev[key]||[]).map(x => String(x||"").trim().toLowerCase());
      return { ...prev, [key]: cur.includes(v) ? cur.filter(x => x !== v) : [...cur, v] };
    });
  };
  const isSel = (key, val) => (filters[key]||[]).map(x => String(x||"").trim().toLowerCase())
    .includes(String(val||"").trim().toLowerCase());
  const totalActive = Object.values(filters).flat().length;

  return (
    <div style={{ background:"#fff",borderBottom:`1px solid ${BR}` }}>
      <div style={{ display:"flex",gap:7,overflowX:"auto",padding:"8px 14px",scrollbarWidth:"none" }}>
        {totalActive > 0 && (
          <button onPointerDown={() => setFilters({})} style={{
            flexShrink:0,display:"flex",alignItems:"center",gap:4,padding:"6px 12px",
            borderRadius:20,border:"1px solid #fca5a5",background:"#fee2e2",
            color:"#dc2626",fontSize:"0.75rem",fontWeight:600,cursor:"pointer",whiteSpace:"nowrap"
          }}>
            <X size={11}/> {tl("clear")} ({totalActive})
          </button>
        )}
        {groups.map(g => {
          const cnt = (filters[g.key]||[]).length;
          const isOpen = activeGroup === g.key;
          return (
            <button key={g.key} onPointerDown={() => setActiveGroup(isOpen ? null : g.key)} style={{
              flexShrink:0,display:"flex",alignItems:"center",gap:5,padding:"6px 14px",
              borderRadius:20,cursor:"pointer",whiteSpace:"nowrap",fontSize:"0.78rem",
              fontWeight:cnt>0||isOpen?700:500,
              border:cnt>0||isOpen?`1.5px solid ${N}`:`1px solid ${BR}`,
              background:cnt>0||isOpen?TI:"#f8fafc",color:cnt>0||isOpen?N:MT
            }}>
              {g.label}
              {cnt > 0 && <span style={{ background:N,color:"#fff",fontSize:"0.62rem",fontWeight:700,padding:"1px 5px",borderRadius:8 }}>{cnt}</span>}
              <ChevronDown size={11} style={{ transform:isOpen?"rotate(180deg)":"none",transition:"transform 0.15s" }}/>
            </button>
          );
        })}
      </div>
      {activeGroup && openGroup && (
        <div style={{ borderTop:`1px solid ${BR}`,background:"#fff",maxHeight:220,overflowY:"auto",padding:"6px 0" }}>
          {openGroup.options.length === 0
            ? <div style={{ textAlign:"center",padding:"16px",color:MT,fontSize:"0.82rem" }}>No data</div>
            : openGroup.options.map(opt => {
              const sel = isSel(openGroup.key, opt);
              return (
                <button key={opt} onPointerDown={() => toggle(openGroup.key, opt)} style={{
                  width:"100%",display:"flex",alignItems:"center",gap:10,padding:"9px 16px",
                  border:"none",cursor:"pointer",background:sel?TI:"transparent",textAlign:"left"
                }}>
                  <div style={{
                    width:18,height:18,borderRadius:4,flexShrink:0,
                    border:`2px solid ${sel?N:BR}`,background:sel?N:"transparent",
                    display:"flex",alignItems:"center",justifyContent:"center"
                  }}>
                    {sel && <Check size={11} style={{ color:"#fff" }}/>}
                  </div>
                  <span style={{ fontFamily:"'DM Sans',sans-serif",fontSize:"0.85rem",color:sel?N:TX,fontWeight:sel?600:400 }}>{opt}</span>
                </button>
              );
            })
          }
        </div>
      )}
    </div>
  );
}
