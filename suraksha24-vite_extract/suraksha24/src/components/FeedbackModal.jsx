import { useState } from 'react';
import { C } from '../constants/index.js';

export default function FeedbackModal({ onClose, onSubmit }) {
  const { N, B, BR } = C;
  const [form, setForm] = useState({ name:"", mobile:"", rating:0, feedback:"" });
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);
  const set = (k, v) => setForm(p => ({...p,[k]:v}));

  const submit = async () => {
    if (!form.rating || !form.feedback.trim() || !form.name.trim() || !/^\d{10}$/.test(form.mobile)) return;
    setLoading(true);
    await onSubmit(form);
    setLoading(false);
    setDone(true);
    setTimeout(onClose, 2000);
  };

  return (
    <div style={{ position:"fixed",inset:0,background:"rgba(0,0,0,0.5)",zIndex:600,display:"flex",alignItems:"center",justifyContent:"center",padding:"16px" }}
      onClick={e => e.target===e.currentTarget && onClose()}>
      <div className="modal-card" style={{ background:"#fff",borderRadius:20,width:"100%",maxWidth:500,padding:"20px 20px 36px",maxHeight:"90vh",overflowY:"auto" }}>
        {done ? (
          <div style={{ textAlign:"center",padding:"32px 0" }}>
            <div style={{ fontSize:"3rem",marginBottom:12 }}>🙏</div>
            <div style={{ fontFamily:"'Syne',sans-serif",fontWeight:800,fontSize:"1.1rem",color:"#0A1628" }}>Thank you!</div>
            <div style={{ fontFamily:"'DM Sans',sans-serif",fontSize:"0.85rem",color:"#64748b",marginTop:6 }}>Your feedback helps us improve.</div>
          </div>
        ) : (
          <>
            <div style={{ fontFamily:"'Syne',sans-serif",fontWeight:800,fontSize:"1rem",color:"#0A1628",marginBottom:4 }}>Your Feedback</div>
            <div style={{ fontFamily:"'DM Sans',sans-serif",fontSize:"0.78rem",color:"#64748b",marginBottom:20 }}>Our Improvements</div>
            <div style={{ marginBottom:16 }}>
              <div style={{ fontFamily:"'DM Sans',sans-serif",fontSize:"0.75rem",fontWeight:600,color:"#0A1628",marginBottom:8 }}>Rate your experience *</div>
              <div style={{ display:"flex",gap:8 }}>
                {[1,2,3,4,5].map(s => (
                  <button key={s} onClick={() => set("rating",s)} style={{ fontSize:"1.8rem",background:"none",border:"none",cursor:"pointer",transition:"transform 0.1s",transform:form.rating>=s?"scale(1.2)":"scale(1)" }}>
                    {form.rating>=s?"⭐":"☆"}
                  </button>
                ))}
              </div>
            </div>
            {[["Your Name *","name","text","e.g. Rahul Sharma *"],["Mobile Number *","mobile","tel","10-digit mobile *"]].map(([l,k,type,ph]) => (
              <div key={k} style={{ marginBottom:12 }}>
                <label style={{ display:"block",fontSize:"0.75rem",fontWeight:600,color:"#0A1628",fontFamily:"'DM Sans',sans-serif",marginBottom:5 }}>{l}</label>
                <input type={type} placeholder={ph} value={form[k]} onChange={e => set(k,e.target.value)}
                  style={{ width:"100%",padding:"10px 14px",borderRadius:10,outline:"none",fontFamily:"'DM Sans',sans-serif",fontSize:"0.85rem",color:"#0A1628",border:`1px solid ${BR}`,background:"#fff",boxSizing:"border-box" }}/>
              </div>
            ))}
            <div style={{ marginBottom:20 }}>
              <label style={{ display:"block",fontSize:"0.75rem",fontWeight:600,color:"#0A1628",fontFamily:"'DM Sans',sans-serif",marginBottom:5 }}>Your Feedback *</label>
              <textarea placeholder="Tell us what you liked, what can be improved..." value={form.feedback} onChange={e => set("feedback",e.target.value)} rows={3}
                style={{ width:"100%",padding:"10px 14px",borderRadius:10,outline:"none",resize:"vertical",fontFamily:"'DM Sans',sans-serif",fontSize:"0.85rem",color:"#0A1628",
                  border:`1.5px solid ${!form.feedback.trim()&&form.rating?"#fca5a5":BR}`,background:"#fff",boxSizing:"border-box" }}/>
            </div>
            <div style={{ display:"flex",gap:10 }}>
              <button onClick={onClose} style={{ flex:1,padding:"12px",borderRadius:10,border:`1px solid ${BR}`,background:"#f8fafc",fontFamily:"'DM Sans',sans-serif",fontWeight:600,fontSize:"0.85rem",color:"#64748b",cursor:"pointer" }}>Cancel</button>
              <button onClick={submit} disabled={loading||!form.rating||!form.feedback.trim()||!form.name.trim()||!/^\d{10}$/.test(form.mobile)} style={{
                flex:2,padding:"12px",borderRadius:10,border:"none",cursor:"pointer",
                background:`linear-gradient(135deg,${N},${B})`,color:"#fff",
                fontFamily:"'Syne',sans-serif",fontWeight:700,fontSize:"0.88rem",
                opacity:(!form.rating||!form.feedback.trim()||!form.name.trim()||!/^\d{10}$/.test(form.mobile))?0.5:1,
                display:"flex",alignItems:"center",justifyContent:"center",gap:8
              }}>
                {loading ? <><div style={{ width:16,height:16,border:"2px solid rgba(255,255,255,0.3)",borderTopColor:"#fff",borderRadius:"50%",animation:"spin 0.7s linear infinite" }}/> Sending...</> : "Submit Feedback 🚀"}
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
