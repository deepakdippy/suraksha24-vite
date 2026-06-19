import { useState } from 'react';
import { X, MessageSquare, Share2, Check, FileText } from 'lucide-react';
import { C } from '../constants/index.js';
import { formatCurrency, fmtNum, getStatus, tlFuel, tlRC, tlSt } from '../utils/index.js';
import HeartIcon from './HeartIcon.jsx';

export default function CarDetailModal({ car, saved, toggleSave, onContact, onBid, onClose, tl }) {
  const { N, B, TI, BO, TX, MT, HI, BR, BG } = C;
  const st = getStatus(car.status);
  const disabled = ["total loss","blacklisted"].includes((car.status||"").toLowerCase());
  const [shared, setShared] = useState(false);

  const share = async () => {
    const text = `${car.regYear} ${car.make} ${car.model} (${car.regNo}) — ${formatCurrency(car.highestBid)} | Suraksha24`;
    try { await (navigator.share ? navigator.share({title:"Suraksha24",text}) : navigator.clipboard.writeText(text)); } catch(e){}
    setShared(true); setTimeout(() => setShared(false), 2000);
  };

  return (
    <div style={{ position:"fixed",inset:0,background:"rgba(0,0,0,0.5)",zIndex:500,display:"flex",alignItems:"flex-end",justifyContent:"center" }}
      onClick={e => e.target===e.currentTarget && onClose()}>
      <div className="modal-card" style={{ background:"#fff",borderRadius:"20px 20px 0 0",width:"100%",maxWidth:520,maxHeight:"88vh",overflowY:"auto",boxShadow:"0 -8px 40px rgba(0,0,0,0.3)" }}>
        <div style={{ display:"flex",justifyContent:"center",padding:"12px 0 4px" }}>
          <div style={{ width:40,height:4,borderRadius:4,background:"#e2e8f0" }}/>
        </div>
        <div style={{ padding:"8px 16px 12px",borderBottom:`1px solid ${BR}` }}>
          <div style={{ display:"flex",alignItems:"flex-start",justifyContent:"space-between",gap:8 }}>
            <div style={{ flex:1,minWidth:0 }}>
              <div style={{ fontFamily:"'Syne',sans-serif",fontWeight:900,fontSize:"1.1rem",color:TX,lineHeight:1.2 }}>
                {car.make} {car.model}
                {car.variant && <span style={{ fontWeight:500,color:MT,fontSize:"0.85rem",marginLeft:6 }}>{car.variant}</span>}
              </div>
              <div style={{ display:"flex",alignItems:"center",gap:8,marginTop:4 }}>
                <div style={{ fontFamily:"'DM Mono',monospace",fontSize:"0.75rem",color:N,fontWeight:600,letterSpacing:"0.04em" }}>{car.regNo}</div>
                <div style={{ display:"flex",alignItems:"center",gap:3,padding:"2px 7px",borderRadius:10,background:st.bg,border:`1px solid ${st.border}` }}>
                  <span style={{ width:5,height:5,borderRadius:"50%",background:st.dot }}/>
                  <span style={{ fontSize:"0.62rem",fontWeight:700,color:st.color }}>{tlSt(car.status,tl)}</span>
                </div>
              </div>
            </div>
            <div style={{ display:"flex",gap:8,alignItems:"center",flexShrink:0 }}>
              <button onClick={() => toggleSave(car.id)} style={{ background:"none",border:"none",cursor:"pointer",padding:4 }}>
                <HeartIcon saved={saved} size={20}/>
              </button>
              <button onClick={onClose} style={{ background:"#f1f5f9",border:"none",borderRadius:"50%",width:28,height:28,cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center" }}>
                <X size={14} style={{ color:MT }}/>
              </button>
            </div>
          </div>
        </div>

        {car.partyPeshi && (
          <div style={{ display:"flex",alignItems:"center",justifyContent:"center",gap:5,padding:"6px",background:"linear-gradient(90deg,#854d0e,#ca8a04,#854d0e)",borderBottom:"2px solid #fbbf24" }}>
            <span style={{ fontFamily:"'Syne',sans-serif",fontWeight:800,fontSize:"0.7rem",color:"#fef9c3",letterSpacing:"0.08em",textTransform:"uppercase" }}>
              🎯 {tl("partyPeshi")}
            </span>
          </div>
        )}

        <div style={{ padding:"14px 16px",display:"grid",gridTemplateColumns:"1fr 1fr",gap:"10px 16px" }}>
          {[
            ["🛢️", tl("fuel"), tlFuel(car.fuelType,tl)],
            ["🎛️", `${tl("km")} driven`, `${fmtNum(car.kmDriven)} km`],
            ["👤", `${tl("owner")}s`, `${car.ownerCount} ${car.ownerCount>1?tl('owners'):tl('owner')}`],
            ["📋", tl("rcStatusLabel"), tlRC(car.rcStatus,tl)],
            ["🏦", tl("bank"), car.bank],
            ["📅", "Year", car.regYear],
            ["📍", tl("state"), car.state],
            ["🅿️", "Yard", car.parkingYard],
          ].filter(([,,v]) => v).map(([icon,label,val]) => (
            <div key={label} style={{ background:BG,borderRadius:8,padding:"8px 10px" }}>
              <div style={{ fontSize:"0.6rem",color:HI,fontWeight:500,textTransform:"uppercase",letterSpacing:"0.05em",marginBottom:2 }}>{icon} {label}</div>
              <div style={{ fontSize:"0.78rem",fontWeight:600,color:TX,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap" }}>{val}</div>
            </div>
          ))}
        </div>

        {car.comment && (
          <div style={{ margin:"0 16px 12px",padding:"10px 12px",background:"#fffbeb",borderRadius:8,border:"1px solid #fde68a" }}>
            <div style={{ fontSize:"0.62rem",color:"#92400e",fontWeight:700,marginBottom:2 }}>💬 REMARKS</div>
            <div style={{ fontSize:"0.78rem",color:"#78350f" }}>{car.comment}</div>
          </div>
        )}

        <div style={{ margin:"0 16px 12px",display:"flex",gap:8 }}>
          <div style={{ flex:1,padding:"8px",background:TI,borderRadius:8,textAlign:"center" }}>
            <div style={{ fontWeight:800,fontSize:"1rem",color:N }}>{car.bidUnique}</div>
            <div style={{ fontSize:"0.6rem",color:MT,marginTop:1 }}>unique bids / {car.bidTotal} total</div>
          </div>
          <div style={{ flex:1,padding:"8px",background:"#f0fdf4",borderRadius:8,textAlign:"center" }}>
            <div style={{ fontWeight:800,fontSize:"1rem",color:"#16a34a" }}>{car.enquiryUnique}</div>
            <div style={{ fontSize:"0.6rem",color:MT,marginTop:1 }}>unique enquiries / {car.enquiryTotal} total</div>
          </div>
        </div>

        <div style={{ padding:"12px 16px 24px",borderTop:`1px solid ${BR}`,background:"#fff" }}>
          <div style={{ display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:12 }}>
            <div>
              <div style={{ fontSize:"0.6rem",color:HI,textTransform:"uppercase",letterSpacing:"0.06em",fontWeight:500 }}>{tl("basePrice")}</div>
              <div style={{ fontWeight:900,fontSize:"1.4rem",color:TX,lineHeight:1,letterSpacing:"-0.03em" }}>{formatCurrency(car.highestBid)}</div>
            </div>
            <div style={{ display:"flex",gap:8,alignItems:"center" }}>
              {car.pdfLink && car.pdfLink !== "#" && car.pdfLink !== "https://na" && (
                <a href={car.pdfLink} target="_blank" rel="noopener noreferrer"
                  style={{ display:"flex",alignItems:"center",gap:4,padding:"7px 10px",borderRadius:8,fontSize:"0.72rem",fontWeight:600,textDecoration:"none",background:TI,border:`1px solid ${BO}`,color:N }}>
                  <FileText size={11}/> PDF
                </a>
              )}
              <button onClick={share} style={{ background:"#f1f5f9",border:"none",borderRadius:8,cursor:"pointer",padding:"7px 10px",display:"flex",alignItems:"center",gap:4,fontSize:"0.72rem",fontWeight:600,color:MT }}>
                {shared ? <Check size={11} style={{ color:"#10b981" }}/> : <Share2 size={11}/>}
              </button>
            </div>
          </div>
          <div style={{ display:"flex",gap:8 }}>
            <button onClick={() => { onClose(); onContact(car); }} disabled={disabled} style={{
              flex:1,padding:"11px",borderRadius:10,fontWeight:600,fontSize:"0.82rem",
              border:`1.5px solid ${BO}`,cursor:"pointer",background:TI,color:N,
              opacity:disabled?0.5:1,display:"flex",alignItems:"center",justifyContent:"center",gap:6
            }}>
              <MessageSquare size={14}/>{tl("enquire")}
            </button>
            <button onClick={() => { onClose(); onBid(car); }} disabled={disabled} style={{
              flex:1,padding:"11px",borderRadius:10,fontWeight:700,fontSize:"0.82rem",
              border:"none",cursor:"pointer",color:"#fff",opacity:disabled?0.5:1,
              background:`linear-gradient(135deg,${N},${B})`,
              display:"flex",alignItems:"center",justifyContent:"center",gap:6
            }}>
              {tl("bidNow")}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
