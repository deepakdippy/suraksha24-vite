import { useState, useEffect, useRef } from 'react';
import { ChevronDown } from 'lucide-react';
import Logo from './Logo.jsx';
import LangSwitcher from './LangSwitcher.jsx';

export default function Header({ lang, setLang, tl, user, onSignOut }) {
  const [showMenu, setShowMenu] = useState(false);
  const menuRef = useRef();
  useEffect(() => {
    const fn = e => { if (menuRef.current && !menuRef.current.contains(e.target)) setShowMenu(false); };
    document.addEventListener("mousedown", fn);
    return () => document.removeEventListener("mousedown", fn);
  }, []);

  return (
    <div style={{ position:"fixed",top:0,left:0,right:0,zIndex:100,background:"#1E3A8A",boxShadow:"0 2px 12px rgba(30,58,138,0.3)" }}>
      <div style={{ display:"flex",alignItems:"center",gap:8,padding:"8px 14px" }}>
        <button onClick={() => window.location.reload()} style={{ background:"none",border:"none",cursor:"pointer",padding:0,display:"flex" }}>
          <Logo/>
        </button>
        <div style={{ flex:1 }}/>
        <LangSwitcher lang={lang} setLang={setLang}/>
        {user && (
          <div ref={menuRef} style={{ position:"relative" }}>
            <button onClick={() => setShowMenu(o => !o)} style={{
              display:"flex",alignItems:"center",gap:7,background:"rgba(255,255,255,0.1)",
              border:"1.5px solid rgba(212,175,55,0.7)",borderRadius:30,
              padding:"4px 10px 4px 4px",cursor:"pointer"
            }}>
              {user.photoURL ? (
                <img src={user.photoURL} alt={user.displayName}
                  style={{ width:26,height:26,borderRadius:"50%",objectFit:"cover",border:"1.5px solid #D4AF37" }}/>
              ) : (
                <div style={{
                  width:26,height:26,borderRadius:"50%",background:"rgba(212,175,55,0.2)",
                  border:"1.5px solid #D4AF37",display:"flex",alignItems:"center",justifyContent:"center",
                  fontFamily:"'Syne',sans-serif",fontWeight:800,fontSize:"0.75rem",color:"#D4AF37"
                }}>
                  {(user.displayName||user.email||"D").charAt(0).toUpperCase()}
                </div>
              )}
              <span style={{ fontFamily:"'DM Sans',sans-serif",fontSize:"0.75rem",fontWeight:600,color:"#D4AF37",maxWidth:72,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap" }}>
                {(user.displayName||user.email||"").split(" ")[0]}
              </span>
              <ChevronDown size={12} style={{ color:"#D4AF37",transform:showMenu?"rotate(180deg)":"none",transition:"transform 0.15s" }}/>
            </button>
            {showMenu && (
              <div style={{
                position:"absolute",top:"calc(100% + 8px)",right:0,background:"#fff",borderRadius:14,
                boxShadow:"0 8px 32px rgba(0,0,0,0.2)",border:"1px solid #E2E8F0",minWidth:200,zIndex:200,overflow:"hidden"
              }}>
                <div style={{ padding:"14px 16px",borderBottom:"1px solid #F1F5F9" }}>
                  <div style={{ fontFamily:"'Syne',sans-serif",fontWeight:700,fontSize:"0.88rem",color:"#0A1628" }}>{user.displayName}</div>
                  <div style={{ fontFamily:"'DM Sans',sans-serif",fontSize:"0.72rem",color:"#64748b",marginTop:3 }}>{user.email}</div>
                </div>
                <button onClick={() => { setShowMenu(false); onSignOut(); }} style={{
                  width:"100%",display:"flex",alignItems:"center",gap:10,padding:"12px 16px",
                  border:"none",cursor:"pointer",background:"#fff",fontFamily:"'DM Sans',sans-serif",
                  fontSize:"0.82rem",fontWeight:600,color:"#dc2626",textAlign:"left"
                }}
                  onMouseEnter={e => e.currentTarget.style.background="#fff5f5"}
                  onMouseLeave={e => e.currentTarget.style.background="#fff"}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#dc2626" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/>
                    <polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/>
                  </svg>
                  Sign Out
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
