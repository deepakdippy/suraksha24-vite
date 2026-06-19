import { useState } from 'react';
import { ChevronRight } from 'lucide-react';
import { CONFIG, AGENTS } from '../constants/index.js';
import { C } from '../constants/index.js';
import FeedbackModal from './FeedbackModal.jsx';

export default function ContactPage({ tl }) {
  const { N, B, TI, BO, TX, MT, HI, BR, BG } = C;
  const [installModal, setInstallModal] = useState(null);
  const [showFeedback, setShowFeedback] = useState(false);

  return (
    <div style={{ padding:"16px 14px",paddingBottom:24 }}>
      {showFeedback && (
        <FeedbackModal onClose={() => setShowFeedback(false)}
          onSubmit={async data => {
            await fetch(CONFIG.APPS_SCRIPT_URL,{method:"POST",mode:"no-cors",
              body:JSON.stringify({action:"submitFeedback",...data,timestamp:new Date().toISOString()})
            }).catch(()=>{});
          }}/>
      )}
      {installModal && (
        <div style={{ position:"fixed",inset:0,background:"rgba(0,0,0,0.5)",zIndex:600,display:"flex",alignItems:"center",justifyContent:"center",padding:"16px" }}
          onClick={() => setInstallModal(null)}>
          <div style={{ background:"#fff",borderRadius:20,width:"100%",maxWidth:500,padding:"20px 20px 36px" }} onClick={e => e.stopPropagation()}>
            <div style={{ fontFamily:"'Syne',sans-serif",fontWeight:800,fontSize:"1rem",color:"#0A1628",marginBottom:16 }}>
              {installModal==="android"?"Install on Android":"Install on iPhone (iOS)"}
            </div>
            {(installModal==="android"?[
              ["1️⃣","Open Chrome browser on your Android phone"],
              ["2️⃣","Visit suraksha24.vercel.app"],
              ["3️⃣","Tap the ⋮ menu (3 dots, top right)"],
              ["4️⃣",'Tap "Add to Home Screen"'],
              ["5️⃣",'Tap "Add" — done! ✅'],
            ]:[
              ["1️⃣","Open Safari browser (not Chrome)"],
              ["2️⃣","Visit suraksha24.vercel.app"],
              ["3️⃣","Tap the Share button (□↑) at the bottom"],
              ["4️⃣",'Scroll down → tap "Add to Home Screen"'],
              ["5️⃣",'Tap "Add" — done! ✅'],
            ]).map(([n,s]) => (
              <div key={n} style={{ display:"flex",gap:12,padding:"10px 0",borderBottom:"1px solid #F1F5F9" }}>
                <span style={{ fontSize:"1.1rem",flexShrink:0 }}>{n}</span>
                <span style={{ fontFamily:"'DM Sans',sans-serif",fontSize:"0.85rem",color:"#0A1628" }}>{s}</span>
              </div>
            ))}
            {installModal==="ios" && (
              <div style={{ marginTop:12,padding:"10px",background:"#FFF7ED",borderRadius:8,fontFamily:"'DM Sans',sans-serif",fontSize:"0.72rem",color:"#92400e" }}>
                ⚠️ Must use Safari — Chrome on iPhone doesn't support install
              </div>
            )}
            <button onClick={() => setInstallModal(null)} style={{ width:"100%",marginTop:20,padding:"12px",borderRadius:12,border:"none",cursor:"pointer",background:`linear-gradient(135deg,${N},${B})`,color:"#fff",fontFamily:"'Syne',sans-serif",fontWeight:700,fontSize:"0.88rem" }}>Got it!</button>
          </div>
        </div>
      )}

      <div style={{ fontFamily:"'Syne',sans-serif",fontWeight:800,fontSize:"1rem",color:TX,marginBottom:16 }}>{tl("contactUs")}</div>
      <div style={{ display:"flex",flexDirection:"column",gap:10 }}>
        <a href={`https://wa.me/${CONFIG.WHATSAPP_NUMBER}`} target="_blank" rel="noopener noreferrer"
          style={{ display:"flex",alignItems:"center",gap:14,padding:"14px 16px",borderRadius:14,border:`1px solid ${BR}`,background:"#fff",textDecoration:"none",boxShadow:"0 2px 8px rgba(30,58,138,0.05)" }}>
          <div style={{ width:44,height:44,borderRadius:12,background:"#22c55e",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0 }}>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="white">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
              <path d="M12 0C5.373 0 0 5.373 0 12c0 2.122.554 4.118 1.52 5.851L.057 23.886a.5.5 0 00.611.61l6.218-1.635A11.94 11.94 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.885 0-3.65-.52-5.163-1.428l-.37-.22-3.839 1.01 1.035-3.73-.243-.386A9.96 9.96 0 012 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z"/>
            </svg>
          </div>
          <div style={{ flex:1 }}>
            <div style={{ fontWeight:700,fontSize:"0.9rem",color:TX }}>WhatsApp</div>
            <div style={{ fontSize:"0.75rem",color:MT,marginTop:1 }}>{tl("chatNow")}</div>
          </div>
          <ChevronRight size={16} style={{ color:HI }}/>
        </a>

        <a href={`mailto:${CONFIG.EMAIL}`} style={{ display:"flex",alignItems:"center",gap:14,padding:"14px 16px",borderRadius:14,border:`1px solid ${BR}`,background:"#fff",textDecoration:"none",boxShadow:"0 2px 8px rgba(30,58,138,0.05)" }}>
          <div style={{ width:44,height:44,borderRadius:12,background:N,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0 }}>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="2" y="4" width="20" height="16" rx="2"/><polyline points="2,4 12,13 22,4"/>
            </svg>
          </div>
          <div style={{ flex:1 }}>
            <div style={{ fontWeight:700,fontSize:"0.9rem",color:TX }}>Email Us</div>
            <div style={{ fontSize:"0.75rem",color:MT,marginTop:1 }}>{CONFIG.EMAIL}</div>
          </div>
          <ChevronRight size={16} style={{ color:HI }}/>
        </a>

        <div style={{ background:"#fff",border:`1px solid ${BR}`,borderRadius:14,padding:"14px",marginTop:4 }}>
          <div style={{ fontFamily:"'Syne',sans-serif",fontWeight:700,fontSize:"0.88rem",color:TX,marginBottom:12 }}>{tl("ourAgents")}</div>
          {AGENTS.map((agent, i) => (
            <div key={agent.name} style={{ display:"flex",alignItems:"center",gap:12,padding:"10px 0",borderBottom:i<AGENTS.length-1?`1px solid ${BG}`:"none" }}>
              <div style={{ width:38,height:38,borderRadius:"50%",background:TI,flexShrink:0,display:"flex",alignItems:"center",justifyContent:"center",border:`1.5px solid ${BO}` }}>
                <span style={{ fontFamily:"'Syne',sans-serif",fontWeight:800,fontSize:"0.85rem",color:N }}>{agent.name.charAt(0)}</span>
              </div>
              <div style={{ flex:1,minWidth:0 }}>
                <div style={{ fontWeight:600,fontSize:"0.82rem",color:TX,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap" }}>{agent.name}</div>
                <div style={{ fontSize:"0.68rem",color:MT,marginTop:1 }}>Tap to chat on WhatsApp</div>
              </div>
              <a href={`https://wa.me/${agent.whatsapp}?text=Hi ${agent.name.split(" ")[0]}! I need help with a repo car.`}
                target="_blank" rel="noopener noreferrer"
                style={{ display:"flex",alignItems:"center",gap:5,padding:"7px 12px",borderRadius:8,background:"#dcfce7",border:"1px solid #bbf7d0",textDecoration:"none",flexShrink:0 }}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="#16a34a">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
                  <path d="M12 0C5.373 0 0 5.373 0 12c0 2.122.554 4.118 1.52 5.851L.057 23.886a.5.5 0 00.611.61l6.218-1.635A11.94 11.94 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.885 0-3.65-.52-5.163-1.428l-.37-.22-3.839 1.01 1.035-3.73-.243-.386A9.96 9.96 0 012 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z"/>
                </svg>
                <span style={{ fontSize:"0.72rem",fontWeight:700,color:"#16a34a" }}>Chat</span>
              </a>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
