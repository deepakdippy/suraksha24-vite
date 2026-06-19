import { C } from '../constants/index.js';

export default function BottomNav({ view, setView, savedCount, tl }) {
  const { N, HI, BR } = C;
  const tabs = [
    { key:"home",     label:tl("home"),
      icon:(on) => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={on?N:HI} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg> },
    { key:"saved",    label:tl("saved"), badge:savedCount,
      icon:(on) => <svg width="20" height="20" viewBox="0 0 24 24" fill={on?"#ef4444":"none"} stroke={on?"#ef4444":HI} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg> },
    { key:"contact",  label:tl("contactUs"),
      icon:(on) => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={on?N:HI} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg> },
    { key:"feedback", label:"Feedback",
      icon:(on) => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={on?"#6366f1":HI} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/><line x1="9" y1="10" x2="15" y2="10"/><line x1="9" y1="14" x2="13" y2="14"/></svg> },
    { key:"getapps",  label:"Get Apps",
      icon:(on) => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={on?N:HI} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="5" y="2" width="14" height="20" rx="2"/><line x1="12" y1="18" x2="12" y2="18" strokeWidth="3" strokeLinecap="round"/></svg> },
  ];
  return (
    <div style={{ position:"fixed",bottom:0,left:0,right:0,zIndex:100,background:"#fff",
      borderTop:`1px solid ${BR}`,display:"flex",padding:"6px 0 10px",
      boxShadow:"0 -4px 20px rgba(30,58,138,0.08)" }}>
      {tabs.map(tab => {
        const on = view === tab.key;
        return (
          <button key={tab.key} onClick={() => { if (tab.key === "home") window.location.reload(); else setView(tab.key); }} style={{
            flex:1,display:"flex",flexDirection:"column",alignItems:"center",gap:3,
            border:"none",background:"none",cursor:"pointer",padding:"4px 0",position:"relative"
          }}>
            {tab.badge > 0 && (
              <span style={{ position:"absolute",top:0,right:"calc(50% - 16px)",background:"#ef4444",
                color:"#fff",fontSize:"0.58rem",fontWeight:700,padding:"1px 4px",borderRadius:8 }}>
                {tab.badge}
              </span>
            )}
            {tab.icon(on)}
            <span style={{ fontSize:"0.65rem",fontWeight:on?700:500,color:on?N:HI,fontFamily:"'DM Sans',sans-serif" }}>
              {tab.label}
            </span>
          </button>
        );
      })}
    </div>
  );
}
