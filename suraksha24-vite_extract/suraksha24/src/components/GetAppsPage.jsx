import { CONFIG } from '../constants/index.js';
import { C } from '../constants/index.js';

export default function GetAppsPage({ tl, onInstall }) {
  const { N, B, TI, BO, TX, MT } = C;
  return (
    <div style={{ padding:"16px 14px",paddingBottom:24 }}>
      <div style={{ fontFamily:"'Syne',sans-serif",fontWeight:800,fontSize:"1rem",color:TX,marginBottom:6 }}>Get the App</div>
      <div style={{ fontFamily:"'DM Sans',sans-serif",fontSize:"0.78rem",color:MT,marginBottom:20 }}>Install Suraksha24 on your phone</div>

      <a href={CONFIG.APK_URL} target="_blank" rel="noopener noreferrer"
        style={{ display:"flex",alignItems:"center",gap:14,padding:"16px",borderRadius:14,border:"1px solid #bbf7d0",background:"#f0fdf4",textDecoration:"none",marginBottom:12,boxShadow:"0 2px 8px rgba(30,58,138,0.05)" }}>
        <div style={{ width:52,height:52,borderRadius:14,background:"#fff",flexShrink:0,display:"flex",alignItems:"center",justifyContent:"center",boxShadow:"0 2px 8px rgba(0,0,0,0.1)" }}>
          <svg width="28" height="28" viewBox="0 0 24 24">
            <defs>
              <linearGradient id="g1" x1="0%" y1="0%" x2="0%" y2="100%"><stop offset="0%" stopColor="#00C6FF"/><stop offset="100%" stopColor="#0066CC"/></linearGradient>
              <linearGradient id="g2" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" stopColor="#FFD700"/><stop offset="100%" stopColor="#FF8C00"/></linearGradient>
              <linearGradient id="g3" x1="0%" y1="100%" x2="0%" y2="0%"><stop offset="0%" stopColor="#FF4444"/><stop offset="100%" stopColor="#CC0000"/></linearGradient>
              <linearGradient id="g4" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" stopColor="#00E676"/><stop offset="100%" stopColor="#00897B"/></linearGradient>
            </defs>
            <path d="M3 20.5v-17c0-.83 1-.88 1.38-.31L17 12 4.38 20.81C4 21.38 3 21.33 3 20.5z" fill="url(#g4)"/>
            <path d="M17 12l3.49 1.49c.9.38.9 1.64 0 2.02L17 17l-3.5-5z" fill="url(#g2)"/>
            <path d="M3 20.5L13.5 17l-3.38-4.81z" fill="url(#g3)"/>
            <path d="M3 3.5L13.5 7 17 12 4.38 3.19C4 2.62 3 2.67 3 3.5z" fill="url(#g1)"/>
          </svg>
        </div>
        <div style={{ flex:1 }}>
          <div style={{ fontFamily:"'Syne',sans-serif",fontWeight:700,fontSize:"0.95rem",color:"#166534" }}>Android App</div>
          <div style={{ fontFamily:"'DM Sans',sans-serif",fontSize:"0.75rem",color:"#4ade80",marginTop:2 }}>Download APK directly</div>
          <div style={{ fontFamily:"'DM Sans',sans-serif",fontSize:"0.68rem",color:"#86efac",marginTop:1 }}>No Play Store needed</div>
        </div>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#22c55e" strokeWidth="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
      </a>

      <button onClick={() => onInstall("ios")} style={{
        width:"100%",display:"flex",alignItems:"center",gap:14,padding:"16px",borderRadius:14,
        border:"1px solid #E2E8F0",background:"#fff",cursor:"pointer",textAlign:"left",
        boxShadow:"0 2px 8px rgba(30,58,138,0.05)"
      }}>
        <div style={{ width:52,height:52,borderRadius:14,background:"#1f2937",flexShrink:0,display:"flex",alignItems:"center",justifyContent:"center" }}>
          <svg width="28" height="28" viewBox="0 0 814 1000" fill="white">
            <path d="M788.1 340.9c-5.8 4.5-108.2 62.2-108.2 190.5 0 148.4 130.3 200.9 134.2 202.2-.6 3.2-20.7 71.9-68.7 141.9-42.8 61.6-87.5 123.1-155.5 123.1s-85.5-39.5-164-39.5c-76 0-103.7 40.8-165.9 40.8s-105-57.8-155.5-127.4C46 790.7 0 663.5 0 541.8c0-207.8 134.4-317.7 266.5-317.7 99.8 0 176 66.1 235.8 66.1 57 0 145.7-70.1 260-70.1zM585.3 52.2c31.3-36.4 53.6-86.8 53.6-137.2 0-7.1-.6-14.3-1.9-20.1-50.6 1.9-110.8 33.7-147.1 75.8-28.5 32.4-55.1 83.5-55.1 135.5 0 7.8 1.3 15.6 1.9 18.1 3.2.6 8.4 1.3 13.6 1.3 45.4 0 102.5-30.4 135-73.4z"/>
          </svg>
        </div>
        <div style={{ flex:1 }}>
          <div style={{ fontFamily:"'Syne',sans-serif",fontWeight:700,fontSize:"0.95rem",color:"#0A1628" }}>iPhone App (iOS)</div>
          <div style={{ fontFamily:"'DM Sans',sans-serif",fontSize:"0.75rem",color:"#64748b",marginTop:2 }}>Add to Home Screen via Safari</div>
          <div style={{ fontFamily:"'DM Sans',sans-serif",fontSize:"0.68rem",color:"#94a3b8",marginTop:1 }}>Step-by-step guide</div>
        </div>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#94a3b8" strokeWidth="2"><polyline points="9 18 15 12 9 6"/></svg>
      </button>

      <div style={{ marginTop:20,padding:"12px",background:TI,borderRadius:10,border:`1px solid ${BO}`,fontFamily:"'DM Sans',sans-serif",fontSize:"0.72rem",color:MT,textAlign:"center",lineHeight:1.7 }}>
        🔒 Suraksha24 is a trusted platform powered by CARS24<br/>Your data is secure and never shared
      </div>
    </div>
  );
}
