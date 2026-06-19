import { Search, X } from 'lucide-react';

export default function HeroBanner({ tl, searchTerm, setSearchTerm }) {
  return (
    <div style={{
      background:"linear-gradient(160deg,#060B27 0%,#0D1B4B 50%,#0A2463 100%)",
      padding:"20px 16px 18px",color:"#fff",position:"relative",width:"100%",boxSizing:"border-box"
    }}>
      <div style={{ position:"absolute",top:0,left:0,right:0,height:3,
        background:"linear-gradient(90deg,transparent,#D4AF37,#F5C842,#D4AF37,transparent)" }}/>
      <div style={{ display:"inline-flex",alignItems:"center",gap:6,
        background:"rgba(212,175,55,0.12)",border:"1px solid rgba(212,175,55,0.35)",
        borderRadius:30,padding:"4px 14px",marginBottom:14 }}>
        <div style={{ width:6,height:6,borderRadius:"50%",background:"#D4AF37",flexShrink:0 }}/>
        <span style={{ fontSize:"0.72rem",fontWeight:700,color:"#D4AF37",letterSpacing:"0.12em",
          textTransform:"uppercase",fontFamily:"'DM Sans',sans-serif" }}>{tl("tagline")}</span>
      </div>
      <div style={{ marginBottom:6 }}>
        <div style={{ fontFamily:"'Syne',sans-serif",fontWeight:900,
          fontSize:"clamp(1.1rem,5vw,1.8rem)",lineHeight:1.1,letterSpacing:"-0.02em",color:"#FFFFFF" }}>
          Premium Repo Inventory
        </div>
      </div>
      <div style={{ marginBottom:18,display:"flex",alignItems:"center",gap:10 }}>
        <div style={{ width:3,height:20,background:"#D4AF37",borderRadius:2,flexShrink:0 }}/>
        <span style={{ fontFamily:"'DM Sans',sans-serif",fontWeight:800,fontSize:"0.78rem",
          color:"#D4AF37",letterSpacing:"0.22em",textTransform:"uppercase",
          textShadow:"0 0 16px rgba(212,175,55,0.7)" }}>Trusted by Dealers</span>
      </div>
      <div style={{ maxWidth:480 }}>
        <div style={{
          background:"rgba(255,255,255,0.97)",borderRadius:14,display:"flex",alignItems:"center",
          gap:8,padding:"11px 14px",
          boxShadow:"0 4px 24px rgba(0,0,0,0.35),0 0 0 1px rgba(212,175,55,0.3)"
        }}>
          <Search size={16} style={{ color:"#0D1B4B",flexShrink:0 }}/>
          <input type="text" placeholder={tl("search")} value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
            style={{ flex:1,border:"none",outline:"none",fontSize:"0.88rem",
              background:"transparent",color:"#0A1628",fontFamily:"'DM Sans',sans-serif",fontWeight:500 }}/>
          {searchTerm && (
            <button onClick={() => setSearchTerm("")} style={{ background:"none",border:"none",cursor:"pointer",padding:0,display:"flex" }}>
              <X size={14} style={{ color:"#94a3b8" }}/>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
