import { MessageSquare } from 'lucide-react';
import { formatCurrency, fmtNum } from '../utils/index.js';
import { C } from '../constants/index.js';

export default function BundleCard({ dealId, cars, onBid, onContact }) {
  const { TX, MT } = C;
  const totalPrice = cars.reduce((s, c) => s + (c.highestBid||0), 0);
  const bank = cars[0]?.bank || "";
  const state = cars[0]?.state || "";
  return (
    <div style={{ background:"#fff",borderRadius:14,overflow:"hidden",border:"2px solid #7c3aed",boxShadow:"0 4px 20px rgba(124,58,237,0.12)" }}>
      <div style={{ background:"linear-gradient(135deg,#5b21b6,#7c3aed)",padding:"8px 14px",display:"flex",alignItems:"center",justifyContent:"space-between" }}>
        <div style={{ display:"flex",alignItems:"center",gap:8 }}>
          <span style={{ fontSize:"1rem" }}>📦</span>
          <div>
            <div style={{ color:"#fff",fontFamily:"'Syne',sans-serif",fontWeight:800,fontSize:"0.88rem" }}>Bundle Deal — {dealId}</div>
            <div style={{ color:"#ddd6fe",fontSize:"0.68rem",fontFamily:"'DM Sans',sans-serif" }}>{cars.length} cars · {bank} · {state}</div>
          </div>
        </div>
        <div style={{ textAlign:"right" }}>
          <div style={{ color:"#ddd6fe",fontSize:"0.62rem",fontFamily:"'DM Sans',sans-serif" }}>Bundle Price</div>
          <div style={{ color:"#fff",fontFamily:"'DM Sans',sans-serif",fontWeight:800,fontSize:"1rem",letterSpacing:"-0.02em" }}>{formatCurrency(totalPrice)}</div>
        </div>
      </div>
      <div style={{ padding:"10px 14px",display:"flex",flexDirection:"column",gap:8 }}>
        {cars.map(car => (
          <div key={car.id} style={{ display:"flex",alignItems:"center",gap:10,padding:"8px 10px",borderRadius:8,background:"#f5f3ff",border:"1px solid #ede9fe" }}>
            <div style={{ width:32,height:32,borderRadius:6,background:"#ede9fe",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0 }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#7c3aed" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <rect x="1" y="3" width="15" height="13" rx="2"/><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/>
              </svg>
            </div>
            <div style={{ flex:1,minWidth:0 }}>
              <div style={{ fontWeight:600,fontSize:"0.82rem",color:TX,fontFamily:"'DM Sans',sans-serif" }}>
                {car.make} {car.model}
                <span style={{ fontWeight:400,color:MT,marginLeft:5,fontSize:"0.75rem" }}>{car.variant?car.variant+" · ":""}{car.regYear}</span>
              </div>
              <div style={{ fontFamily:"'DM Mono',monospace",fontSize:"0.65rem",color:"#7c3aed" }}>
                {car.regNo} · {fmtNum(car.kmDriven)} km · {car.fuelType}
              </div>
            </div>
            <div style={{ textAlign:"right",flexShrink:0 }}>
              <div style={{ fontFamily:"'DM Sans',sans-serif",fontWeight:700,fontSize:"0.82rem",color:TX }}>{formatCurrency(car.highestBid)}</div>
              <div style={{ fontSize:"0.62rem",color:MT,fontFamily:"'DM Sans',sans-serif" }}>{car.rcStatus}</div>
            </div>
          </div>
        ))}
      </div>
      <div style={{ padding:"8px 14px 12px",display:"flex",gap:8 }}>
        <button onClick={() => onContact(cars[0], dealId, cars)} style={{
          flex:1,padding:"9px",borderRadius:9,fontSize:"0.78rem",fontWeight:600,fontFamily:"'DM Sans',sans-serif",cursor:"pointer",
          background:"#ede9fe",border:"1px solid #ddd6fe",color:"#5b21b6",
          display:"flex",alignItems:"center",justifyContent:"center",gap:5
        }}>
          <MessageSquare size={13}/> Enquire Bundle
        </button>
        <button onClick={() => onBid(cars[0], dealId, cars)} style={{
          flex:1,padding:"9px",borderRadius:9,fontSize:"0.78rem",fontWeight:700,fontFamily:"'DM Sans',sans-serif",cursor:"pointer",border:"none",
          background:"linear-gradient(135deg,#5b21b6,#7c3aed)",color:"#fff",
          display:"flex",alignItems:"center",justifyContent:"center",gap:5
        }}>
          📦 Bid on Bundle
        </button>
      </div>
    </div>
  );
}
