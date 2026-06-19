import { FileText, MessageSquare, Fuel, Gauge } from 'lucide-react';
import { C } from '../constants/index.js';
import { formatCurrency, fmtNum, getStatus, tlFuel, tlRC, tlSt } from '../utils/index.js';
import HeartIcon from './HeartIcon.jsx';

const PersonIcon = ({ size=14, style:s={} }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" style={s}>
    <circle cx="12" cy="7" r="3.5"/>
    <path d="M5 20c0-3.5 3-6 7-6s7 2.5 7 6"/>
  </svg>
);

export default function CarCard({ car, onContact, onBid, saved, toggleSave, onDetail, tl }) {
  const { N, B, TI, BO, TX, MT, HI, BR, BG } = C;
  const st = getStatus(car.status);
  const disabled = ["total loss","blacklisted"].includes((car.status||"").toLowerCase());
  const s = (car.status||"").toLowerCase();

  return (
    <div onClick={() => onDetail(car)} style={{
      background:"#fff",borderRadius:14,overflow:"hidden",cursor:"pointer",
      border:car.featured?`1.5px solid ${N}`:`1px solid ${BR}`,
      boxShadow:"0 2px 12px rgba(30,58,138,0.05)",transition:"all 0.2s",opacity:disabled?0.72:1
    }}
      onMouseEnter={e => { if (!disabled) { e.currentTarget.style.boxShadow="0 8px 24px rgba(30,58,138,0.13)"; e.currentTarget.style.transform="translateY(-2px)"; }}}
      onMouseLeave={e => { e.currentTarget.style.boxShadow="0 2px 12px rgba(30,58,138,0.05)"; e.currentTarget.style.transform="translateY(0)"; }}>

      {s==="bulk deals" && (
        <div style={{ background:"linear-gradient(135deg,#5b21b6,#7c3aed)",padding:"3px 12px",display:"flex",alignItems:"center",justifyContent:"space-between" }}>
          <span style={{ fontSize:"0.65rem",fontWeight:700,color:"#fff",letterSpacing:"0.08em" }}>📦 BULK DEAL</span>
          <span style={{ fontSize:"0.65rem",color:"rgba(255,255,255,0.75)" }}>{car.bank}</span>
        </div>
      )}
      {s==="blacklisted" && (
        <div style={{ background:"#1f2937",padding:"3px 12px",display:"flex",alignItems:"center",justifyContent:"space-between" }}>
          <span style={{ fontSize:"0.65rem",fontWeight:700,color:"#f87171",letterSpacing:"0.08em" }}>⛔ BLACKLISTED</span>
          <span style={{ fontSize:"0.65rem",color:"#6b7280" }}>{car.bank}</span>
        </div>
      )}
      {s==="disputed" && (
        <div style={{ background:"#fff7ed",borderBottom:"1px solid #fed7aa",padding:"3px 12px",display:"flex",alignItems:"center",justifyContent:"space-between" }}>
          <span style={{ fontSize:"0.65rem",fontWeight:700,color:"#c2410c",letterSpacing:"0.08em" }}>⚠️ DISPUTED</span>
          <span style={{ fontSize:"0.65rem",color:"#9a3412" }}>{car.bank}</span>
        </div>
      )}

      {car.partyPeshi && (
        <div style={{
          display:"flex",alignItems:"center",gap:5,padding:"5px 10px",
          background:"linear-gradient(90deg,#854d0e,#ca8a04,#854d0e)",
          borderBottom:"2px solid #fbbf24",justifyContent:"center"
        }}>
          <span style={{ width:7,height:7,borderRadius:"50%",background:"#fef08a",flexShrink:0,boxShadow:"0 0 4px #fbbf24" }}/>
          <span style={{ fontFamily:"'Syne',sans-serif",fontWeight:800,fontSize:"0.68rem",
            color:"#fef9c3",letterSpacing:"0.08em",textTransform:"uppercase" }}>
            {tl("partyPeshi")||"🎯 Party Peshi Available"}
          </span>
          <span style={{ width:7,height:7,borderRadius:"50%",background:"#fef08a",flexShrink:0,boxShadow:"0 0 4px #fbbf24" }}/>
        </div>
      )}

      <div style={{ display:"flex",alignItems:"stretch" }}>
        {/* Left panel */}
        <div style={{
          width:84,flexShrink:0,background:`linear-gradient(160deg,${TI},#DBEAFE)`,
          display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",
          padding:"26px 4px 10px",position:"relative",gap:4
        }}>
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke={N} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={{ opacity:0.5 }}>
            <rect x="1" y="3" width="15" height="13" rx="2"/><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/>
          </svg>
          <div style={{ textAlign:"center",width:"100%",padding:"0 3px" }}>
            <div style={{ fontFamily:"'Syne',sans-serif",fontWeight:900,fontSize:"0.65rem",color:TX,lineHeight:1.1,wordBreak:"break-word" }}>{car.make}</div>
            <div style={{ fontFamily:"'DM Sans',sans-serif",fontWeight:700,fontSize:"0.72rem",color:N,lineHeight:1.2,marginTop:2 }}>{car.model}</div>
            {car.variant && <div style={{ fontFamily:"'DM Sans',sans-serif",fontWeight:400,fontSize:"0.57rem",color:MT,lineHeight:1.1,marginTop:1,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap",maxWidth:"100%" }}>{car.variant}</div>}
          </div>
          <div style={{
            position:"absolute",top:4,left:3,right:3,display:"flex",alignItems:"center",justifyContent:"center",gap:2,
            padding:"2px 3px",borderRadius:6,background:st.bg,border:`1px solid ${st.border}`
          }}>
            <span style={{ width:4,height:4,borderRadius:"50%",background:st.dot,flexShrink:0 }}/>
            <span style={{ fontSize:"0.48rem",fontWeight:700,color:st.color,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap" }}>{tlSt(car.status,tl)}</span>
          </div>
        </div>

        {/* Right panel */}
        <div style={{ flex:1,minWidth:0,padding:"8px 10px",display:"flex",flexDirection:"column",justifyContent:"space-between" }}>
          <div style={{ display:"flex",alignItems:"flex-start",gap:4,marginBottom:4 }}>
            <div style={{ flex:1,minWidth:0 }}>
              <div style={{ fontWeight:700,fontSize:"0.82rem",color:TX,lineHeight:1.25,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap" }}>
                {car.make} {car.model}
                <span style={{ fontWeight:400,color:MT,fontSize:"0.74rem",marginLeft:4 }}>{car.regYear||""}</span>
              </div>
              <div style={{ fontFamily:"'DM Mono',monospace",fontSize:"0.64rem",color:N,fontWeight:500,marginTop:1,letterSpacing:"0.03em" }}>{car.regNo}</div>
            </div>
            <button onClick={e => { e.stopPropagation(); toggleSave(car.id); }} style={{ background:"none",border:"none",cursor:"pointer",padding:"2px 0 0 4px",flexShrink:0,lineHeight:1 }}>
              <HeartIcon saved={saved} size={17}/>
            </button>
          </div>

          <div style={{ display:"flex",flexWrap:"wrap",gap:"2px 6px",marginBottom:6 }}>
            {[[Fuel,tlFuel(car.fuelType,tl)],[Gauge,`${fmtNum(car.kmDriven)} ${tl('km')}`]].map(([Icon,val]) => val && (
              <span key={val} style={{ display:"inline-flex",alignItems:"center",gap:2,fontSize:"0.63rem",color:MT }}>
                <Icon size={8} style={{ color:B,flexShrink:0 }}/>{val}
              </span>
            ))}
            {car.rcStatus && (
              <span style={{ display:"inline-flex",alignItems:"center",gap:2,fontSize:"0.63rem",color:MT }}>
                <svg width="8" height="8" viewBox="0 0 24 24" fill="none" stroke={B} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
                RC: {tlRC(car.rcStatus,tl)}
              </span>
            )}
            <span style={{ display:"inline-flex",alignItems:"center",gap:2,fontSize:"0.63rem",color:MT }}>
              <PersonIcon size={8} style={{ color:B,flexShrink:0 }}/>
              {car.ownerCount} {car.ownerCount>1?tl('owners'):tl('owner')}
            </span>
          </div>

          <div style={{ display:"flex",alignItems:"center",justifyContent:"space-between",gap:3 }}>
            <div style={{ flexShrink:0,minWidth:0 }}>
              <div style={{ fontSize:"0.52rem",color:"#94a3b8",textTransform:"uppercase",letterSpacing:"0.05em",fontWeight:500 }}>{tl("basePrice")}</div>
              <div style={{ fontWeight:800,fontSize:"0.92rem",color:TX,lineHeight:1,letterSpacing:"-0.02em",whiteSpace:"nowrap" }}>{formatCurrency(car.highestBid)}</div>
            </div>
            <div style={{ display:"flex",alignItems:"center",gap:3,flexShrink:0 }}>
              {car.pdfLink && car.pdfLink !== "#" && car.pdfLink !== "https://na" && (
                <a href={car.pdfLink} target="_blank" rel="noopener noreferrer" onClick={e => e.stopPropagation()}
                  style={{ display:"flex",alignItems:"center",gap:2,padding:"5px 6px",borderRadius:6,fontSize:"0.62rem",fontWeight:600,textDecoration:"none",background:TI,border:`1px solid ${BO}`,color:N,whiteSpace:"nowrap" }}>
                  <FileText size={8}/>{tl("pdf")}
                </a>
              )}
              <button onClick={e => { e.stopPropagation(); onContact(car); }} disabled={disabled} style={{
                display:"flex",alignItems:"center",gap:2,padding:"5px 6px",borderRadius:6,
                fontSize:"0.62rem",fontWeight:600,border:`1px solid ${BO}`,
                cursor:"pointer",background:TI,color:N,opacity:disabled?0.5:1,whiteSpace:"nowrap"
              }}>
                <MessageSquare size={8}/>{tl("enquire")}
              </button>
              <button onClick={e => { e.stopPropagation(); onBid(car); }} disabled={disabled} style={{
                display:"flex",alignItems:"center",gap:2,padding:"5px 7px",borderRadius:6,
                fontSize:"0.62rem",fontWeight:700,border:"none",cursor:"pointer",
                background:`linear-gradient(135deg,${N},${B})`,color:"#fff",opacity:disabled?0.5:1,whiteSpace:"nowrap"
              }}>
                {tl("bidNow")}
              </button>
            </div>
          </div>
        </div>
      </div>
      <div style={{ borderTop:`1px solid ${BR}`,padding:"6px 12px",display:"flex",alignItems:"center",justifyContent:"space-between",background:BG }}>
        <div style={{ display:"flex",gap:12 }}>
          <span style={{ fontSize:"0.68rem",color:MT }}><span style={{ fontWeight:600,color:N }}>{car.bidUnique}</span>/{car.bidTotal} {tl("bids")}</span>
          <span style={{ fontSize:"0.68rem",color:MT }}><span style={{ fontWeight:600,color:N }}>{car.enquiryUnique}</span>/{car.enquiryTotal} {tl("enquiries")}</span>
        </div>
        <button onClick={e => { e.stopPropagation(); onDetail(car); }} style={{ background:"none",border:"none",cursor:"pointer",color:N,fontWeight:600,fontSize:"0.62rem" }}>
          View →
        </button>
      </div>
    </div>
  );
}
