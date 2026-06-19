import { Check, AlertCircle, Bell } from 'lucide-react';
import { C } from '../constants/index.js';

export default function Toast({ toasts, remove }) {
  if (!toasts.length) return null;
  const toast = toasts[toasts.length - 1];
  const { N, B } = C;
  return (
    <div style={{ position:"fixed",inset:0,zIndex:9999,display:"flex",alignItems:"center",
      justifyContent:"center",pointerEvents:"none",padding:24 }}>
      <div key={toast.id} className="modal-card" style={{
        pointerEvents:"auto",display:"flex",flexDirection:"column",alignItems:"center",
        gap:12,padding:"28px 32px",borderRadius:20,color:"#fff",textAlign:"center",
        maxWidth:320,width:"100%",
        background: toast.type==="success" ? "linear-gradient(135deg,#059669,#047857)"
          : toast.type==="error" ? "linear-gradient(135deg,#dc2626,#b91c1c)"
          : `linear-gradient(135deg,${N},${B})`,
        boxShadow:"0 24px 64px rgba(0,0,0,0.35)"
      }}>
        <div style={{ width:52,height:52,borderRadius:"50%",background:"rgba(255,255,255,0.2)",
          display:"flex",alignItems:"center",justifyContent:"center" }}>
          {toast.type==="success" ? <Check size={26}/> : toast.type==="error" ? <AlertCircle size={26}/> : <Bell size={26}/>}
        </div>
        <div style={{ fontFamily:"'Syne',sans-serif",fontWeight:800,fontSize:"1rem",lineHeight:1.3 }}>
          {toast.type==="success" ? "Success!" : toast.type==="error" ? "Oops!" : "Notice"}
        </div>
        <div style={{ fontFamily:"'DM Sans',sans-serif",fontSize:"0.85rem",opacity:0.92,lineHeight:1.5 }}>
          {toast.message}
        </div>
        <button onClick={() => remove(toast.id)} style={{
          marginTop:4,padding:"9px 28px",borderRadius:30,border:"2px solid rgba(255,255,255,0.5)",
          background:"rgba(255,255,255,0.15)",color:"#fff",cursor:"pointer",
          fontFamily:"'Syne',sans-serif",fontWeight:700,fontSize:"0.82rem"
        }}>OK</button>
      </div>
    </div>
  );
}
