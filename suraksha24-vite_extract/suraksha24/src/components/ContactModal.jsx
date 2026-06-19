import { useState } from 'react';
import { Loader2 } from 'lucide-react';
import { AGENT_NAMES } from '../constants/index.js';
import { C } from '../constants/index.js';

export default function ContactModal({ car, onClose, onSubmit, tl }) {
  const { N, B, MT, BR, TX, TI, BO } = C;
  const [form, setForm] = useState({ dealerName:"", mobile:"", message:"", agent:AGENT_NAMES[0] });
  const [loading, setLoading] = useState(false);

  const submit = async () => {
    if (!form.dealerName.trim() || !/^\d{10}$/.test(form.mobile)) return;
    setLoading(true);
    try {
      await onSubmit({ ...form, carId:car.id, regNo:car.regNo, carName:`${car.make} ${car.model}`, dealId:"" });
      onClose();
    } catch(e) { console.error(e); }
    finally { setLoading(false); }
  };

  return (
    <div style={{ position:"fixed",inset:0,background:"rgba(0,0,0,0.45)",zIndex:500,display:"flex",alignItems:"center",justifyContent:"center",padding:"16px" }}
      onClick={e => e.target===e.currentTarget && onClose()}>
      <div className="modal-card" style={{ background:"#fff",borderRadius:20,width:"100%",maxWidth:480,padding:"24px 24px 32px",maxHeight:"88vh",boxShadow:"0 32px 80px rgba(0,0,0,0.35)",overflowY:"auto" }}>
        <div style={{ background:TI,border:`1px solid ${BO}`,borderRadius:10,padding:"10px 14px",marginBottom:14 }}>
          <div style={{ fontFamily:"'Syne',sans-serif",fontWeight:900,fontSize:"0.9rem",color:TX }}>{car.make} {car.model} {car.regYear}</div>
          <div style={{ fontFamily:"'DM Mono',monospace",fontSize:"0.7rem",color:N,marginTop:2 }}>{car.regNo}</div>
        </div>
        <div style={{ fontFamily:"'Syne',sans-serif",fontWeight:800,fontSize:"0.95rem",color:TX,marginBottom:14 }}>{tl("dealerEnquiry")}</div>
        {[[tl("dealerName"),"dealerName",tl("dealerPlaceholder")],[tl("mobile"),"mobile",tl("mobilePlaceholder")]].map(([l,k,p]) => (
          <div key={k} style={{ marginBottom:12 }}>
            <label style={{ display:"block",fontSize:"0.75rem",fontWeight:600,color:TX,marginBottom:4 }}>{l}</label>
            <input type={k==="mobile"?"tel":"text"} placeholder={p} value={form[k]}
              onChange={e => setForm(x => ({...x,[k]:e.target.value}))}
              style={{ width:"100%",padding:"10px 12px",borderRadius:9,outline:"none",fontSize:"0.85rem",color:TX,border:`1px solid ${BR}`,background:"#fff",boxSizing:"border-box" }}/>
          </div>
        ))}
        <div style={{ marginBottom:12 }}>
          <label style={{ display:"block",fontSize:"0.75rem",fontWeight:600,color:TX,marginBottom:4 }}>{tl("message")}</label>
          <textarea placeholder="Your enquiry..." value={form.message} onChange={e => setForm(p => ({...p,message:e.target.value}))} rows={2}
            style={{ width:"100%",padding:"10px 12px",borderRadius:9,outline:"none",resize:"vertical",fontSize:"0.82rem",color:TX,border:`1px solid ${BR}`,background:"#fff",boxSizing:"border-box" }}/>
        </div>
        <div style={{ marginBottom:18 }}>
          <label style={{ display:"block",fontSize:"0.75rem",fontWeight:600,color:TX,marginBottom:4 }}>{tl("agent")}</label>
          <select value={form.agent} onChange={e => setForm(p => ({...p,agent:e.target.value}))}
            style={{ width:"100%",padding:"10px 12px",borderRadius:9,outline:"none",fontSize:"0.82rem",color:TX,border:`1px solid ${BR}`,background:"#fff",boxSizing:"border-box" }}>
            {AGENT_NAMES.map(a => <option key={a}>{a}</option>)}
          </select>
        </div>
        <div style={{ display:"flex",gap:10 }}>
          <button onClick={onClose} style={{ flex:1,padding:"12px",borderRadius:10,fontWeight:600,fontSize:"0.85rem",border:`1px solid ${BR}`,background:"#f8fafc",color:MT,cursor:"pointer" }}>Cancel</button>
          <button onClick={submit} disabled={loading||!form.dealerName.trim()||!/^\d{10}$/.test(form.mobile)} style={{
            flex:2,padding:"12px",borderRadius:10,fontWeight:700,fontSize:"0.88rem",border:"none",cursor:"pointer",
            background:(loading||!form.dealerName.trim()||!/^\d{10}$/.test(form.mobile))?"#94a3b8":`linear-gradient(135deg,${N},${B})`,color:"#fff",
            display:"flex",alignItems:"center",justifyContent:"center",gap:8
          }}>
            {loading ? <><Loader2 size={14}/> {tl("sending")}</> : tl("sendEnquiry")}
          </button>
        </div>
      </div>
    </div>
  );
}
