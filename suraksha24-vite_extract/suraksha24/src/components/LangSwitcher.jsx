import { useState, useEffect, useRef } from 'react';
import { Check, ChevronDown } from 'lucide-react';
import { LANGS } from '../constants/index.js';

export default function LangSwitcher({ lang, setLang }) {
  const [open, setOpen] = useState(false);
  const ref = useRef();
  useEffect(() => {
    const fn = e => { if (ref.current && !ref.current.contains(e.target)) setOpen(false); };
    document.addEventListener("mousedown", fn);
    return () => document.removeEventListener("mousedown", fn);
  }, []);
  const cur = LANGS.find(l => l.code === lang) || LANGS[0];
  return (
    <div ref={ref} style={{ position:"relative" }}>
      <button onClick={() => setOpen(o => !o)} style={{
        background:"rgba(212,175,55,0.12)",border:"1px solid rgba(212,175,55,0.5)",
        borderRadius:8,padding:"5px 10px",cursor:"pointer",color:"#D4AF37",
        display:"flex",alignItems:"center",gap:4,fontSize:"0.78rem",fontWeight:700
      }}>
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#D4AF37" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/>
          <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>
        </svg>
        {cur.native}
        <ChevronDown size={10} style={{ color:"#D4AF37", transform:open?"rotate(180deg)":"none", transition:"transform 0.15s" }}/>
      </button>
      {open && (
        <div style={{
          position:"absolute",top:"calc(100% + 6px)",right:0,zIndex:300,
          background:"#fff",borderRadius:10,border:"1px solid #E2E8F0",
          boxShadow:"0 8px 24px rgba(30,58,138,0.15)",minWidth:130,padding:"4px 0"
        }}>
          {LANGS.map(l => (
            <button key={l.code} onClick={() => { setLang(l.code); setOpen(false); }} style={{
              width:"100%",display:"flex",alignItems:"center",gap:8,padding:"8px 14px",
              border:"none",cursor:"pointer",
              background:lang===l.code?"#EEF2FF":"transparent",
              fontSize:"0.82rem",fontWeight:lang===l.code?700:400,
              color:lang===l.code?"#1E3A8A":"#0A1628",textAlign:"left"
            }}>
              <span style={{ fontSize:"1rem",minWidth:20 }}>{l.native}</span>
              <span>{l.label}</span>
              {lang===l.code && <Check size={12} style={{ color:"#1E3A8A",marginLeft:"auto" }}/>}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
