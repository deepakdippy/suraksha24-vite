import { useState } from 'react';
import { Loader2 } from 'lucide-react';
import { AGENT_NAMES } from '../constants/index.js';
import { C } from '../constants/index.js';
import { formatCurrency } from '../utils/index.js';

export default function BidModal({ car, bundle, onClose, onSubmit, tl }) {
  const { N, B, MT, BR, TX, TI, BO, HI } = C;
  const [form, setForm] = useState({ dealerName:car._prefillName||"", mobile:"", bidPrice:"", remarks:"", agent:AGENT_NAMES[0] });
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  const validate = () => {
    const e = {};
    if (!form.dealerName.trim()) e.dealerName = tl("required");
    if (!/^\d{10}$/.test(form.mobile)) e.mobile = tl("validMobile");
    if (!form.bidPrice || isNaN(form.bidPrice) || Number(form.bidPrice) <= 0) e.bidPrice = tl("validAmount");
    setErrors(e); return Object.keys(e).length === 0;
  };

  const submit = async () => {
    if (!validate()) return;
    setLoading(true);
    try {
      await onSubmit({
        ...form,
        carId:   bundle ? `Bundle:${bundle.dealId}` : car.id,
        regNo:   bundle ? `Bundle:${bundle.dealId}` : car.regNo,
        carName: bundle ? `Bundle Deal ${bundle.dealId}` : `${car.make} ${car.model}`,
        dealId:  bundle ? bundle.dealId : "",
      });
      onClose();
    } catch(e) { console.error(e); }
    finally { setLoading(false); }
  };

  const inp = (label, key, ph, type="text") => (
    <div style={{ marginBottom:12 }}>
      <label style={{ display:"block",fontSize:"0.75rem",fontWeight:600,color:TX,marginBottom:4 }}>{label}</label>
      <input type={type} placeholder={ph} value={form[key]} onChange={e => setForm(p => ({...p,[key]:e.target.value}))}
        style={{ width:"100%",padding:"10px 12px",borderRadius:9,outline:"none",fontSize:"0.85rem",color:TX,
          border:`1.5px solid ${errors[key]?"#fca5a5":BR}`,background:errors[key]?"#fff5f5":"#fff",boxSizing:"border-box" }}/>
      {errors[key] && <div style={{ fontSize:"0.7rem",color:"#dc2626",marginTop:3 }}>{errors[key]}</div>}
    </div>
  );

  return (
    <div style={{ position:"fixed",inset:0,background:"rgba(0,0,0,0.45)",zIndex:500,display:"flex",alignItems:"center",justifyContent:"center",padding:"16px" }}
      onClick={e => e.target===e.currentTarget && onClose()}>
      <div className="modal-card" style={{ background:"#fff",borderRadius:20,width:"100%",maxWidth:480,padding:"24px 24px 32px",maxHeight:"90vh",boxShadow:"0 32px 80px rgba(0,0,0,0.35)",overflowY:"auto" }}>
        {bundle ? (
          <div style={{ background:"#f5f3ff",border:"1px solid #ddd6fe",borderRadius:10,padding:"12px 14px",marginBottom:14 }}>
            <div style={{ display:"flex",alignItems:"center",gap:6,marginBottom:8 }}>
              <span style={{ fontSize:"1rem" }}>📦</span>
              <div style={{ fontFamily:"'Syne',sans-serif",fontWeight:800,fontSize:"0.88rem",color:"#5b21b6" }}>Bundle Deal — {bundle.dealId}</div>
            </div>
            {bundle.cars.map(c => (
              <div key={c.id} style={{ display:"flex",justifyContent:"space-between",padding:"5px 0",borderBottom:"1px solid #ede9fe",fontSize:"0.75rem",fontFamily:"'DM Sans',sans-serif" }}>
                <span style={{ color:TX,fontWeight:500 }}>{c.make} {c.model} {c.variant||""} · {c.regNo}</span>
                <span style={{ color:"#5b21b6",fontWeight:700 }}>{formatCurrency(c.highestBid)}</span>
              </div>
            ))}
            <div style={{ display:"flex",justifyContent:"space-between",marginTop:8,padding:"6px 0 0",fontFamily:"'DM Sans',sans-serif",fontWeight:800,fontSize:"0.9rem",borderTop:"2px solid #ddd6fe" }}>
              <span style={{ color:"#5b21b6" }}>Bundle Total</span>
              <span style={{ color:"#5b21b6" }}>{formatCurrency(bundle.cars.reduce((s,c) => s+(c.highestBid||0),0))}</span>
            </div>
          </div>
        ) : (
          <div style={{ background:TI,border:`1px solid ${BO}`,borderRadius:10,padding:"10px 14px",marginBottom:14,display:"flex",alignItems:"center",gap:10 }}>
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke={N} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink:0 }}>
              <rect x="1" y="3" width="15" height="13" rx="2"/><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/>
            </svg>
            <div>
              <div style={{ fontFamily:"'Syne',sans-serif",fontWeight:900,fontSize:"0.9rem",color:TX }}>{car.make} {car.model} {car.variant||""} {car.regYear}</div>
              <div style={{ fontFamily:"'DM Mono',monospace",fontSize:"0.7rem",color:N,marginTop:2 }}>{car.regNo} · Base: {formatCurrency(car.highestBid)}</div>
            </div>
          </div>
        )}
        <div style={{ fontFamily:"'Syne',sans-serif",fontWeight:800,fontSize:"0.95rem",color:TX,marginBottom:14 }}>
          {bundle?"Submit Bundle Bid":tl("submitBid")}
        </div>
        {inp("Dealer / Company Name *","dealerName","e.g. Sharma Auto Pvt Ltd")}
        {inp("Mobile Number *","mobile","10-digit mobile","tel")}
        <div style={{ marginBottom:12 }}>
          <label style={{ display:"block",fontSize:"0.75rem",fontWeight:600,color:TX,marginBottom:4 }}>{tl("bidPrice")}</label>
          <div style={{ position:"relative" }}>
            <span style={{ position:"absolute",left:12,top:"50%",transform:"translateY(-50%)",fontWeight:700,color:N,fontSize:"1rem" }}>₹</span>
            <input type="number"
              placeholder={bundle?`Min. ${bundle.cars.reduce((s,c)=>s+(c.highestBid||0),0).toLocaleString("en-IN")}`:`Min. ${(car.highestBid||0).toLocaleString("en-IN")}`}
              value={form.bidPrice} onChange={e => setForm(p => ({...p,bidPrice:e.target.value}))}
              style={{ width:"100%",padding:"10px 12px 10px 28px",borderRadius:9,outline:"none",fontSize:"0.88rem",fontWeight:700,color:TX,
                border:`1.5px solid ${errors.bidPrice?"#fca5a5":BR}`,background:errors.bidPrice?"#fff5f5":"#fff",boxSizing:"border-box" }}/>
          </div>
          {errors.bidPrice && <div style={{ fontSize:"0.7rem",color:"#dc2626",marginTop:3 }}>{errors.bidPrice}</div>}
          {form.bidPrice && !errors.bidPrice && Number(form.bidPrice)>0 && (
            <div style={{ fontSize:"0.72rem",color:"#059669",marginTop:3,fontWeight:600 }}>= {formatCurrency(Number(form.bidPrice))}</div>
          )}
        </div>
        <div style={{ marginBottom:12 }}>
          <label style={{ display:"block",fontSize:"0.75rem",fontWeight:600,color:TX,marginBottom:4 }}>{tl("agent")}</label>
          <select value={form.agent} onChange={e => setForm(p => ({...p,agent:e.target.value}))}
            style={{ width:"100%",padding:"10px 12px",borderRadius:9,outline:"none",fontSize:"0.82rem",color:TX,border:`1px solid ${BR}`,background:"#fff",boxSizing:"border-box" }}>
            {AGENT_NAMES.map(a => <option key={a}>{a}</option>)}
          </select>
        </div>
        <div style={{ marginBottom:18 }}>
          <label style={{ display:"block",fontSize:"0.75rem",fontWeight:600,color:TX,marginBottom:4 }}>{tl("remarks")}</label>
          <textarea placeholder="Inspection notes, payment terms..." value={form.remarks}
            onChange={e => setForm(p => ({...p,remarks:e.target.value}))} rows={2}
            style={{ width:"100%",padding:"10px 12px",borderRadius:9,outline:"none",resize:"vertical",fontSize:"0.82rem",color:TX,border:`1px solid ${BR}`,background:"#fff",boxSizing:"border-box" }}/>
        </div>
        <div style={{ display:"flex",gap:10 }}>
          <button onClick={onClose} style={{ flex:1,padding:"12px",borderRadius:10,fontWeight:600,fontSize:"0.85rem",border:`1px solid ${BR}`,background:"#f8fafc",color:MT,cursor:"pointer" }}>Cancel</button>
          <button onClick={submit} disabled={loading} style={{
            flex:2,padding:"12px",borderRadius:10,fontWeight:700,fontSize:"0.88rem",border:"none",cursor:"pointer",
            background:`linear-gradient(135deg,${N},${B})`,color:"#fff",opacity:loading?0.7:1,
            display:"flex",alignItems:"center",justifyContent:"center",gap:8
          }}>
            {loading ? <><Loader2 size={14}/> {tl("submitting")}</> : tl("submitBidBtn")}
          </button>
        </div>
        <p style={{ textAlign:"center",fontSize:"0.68rem",color:HI,marginTop:10 }}>{tl("bidPrivate")}</p>
      </div>
    </div>
  );
}
