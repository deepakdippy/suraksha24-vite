import { LOGO_SRC } from '../assets/logo.js';
import { C } from '../constants/index.js';

export default function AuthScreen({ onSignIn, loading }) {
  const { N, B } = C;
  return (
    <div style={{ minHeight:"100vh",background:"linear-gradient(160deg,#060B27 0%,#0D1B4B 50%,#0A2463 100%)",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",padding:"20px",position:"relative",overflow:"hidden" }}>
      <div style={{ position:"absolute",top:0,left:0,right:0,height:3,background:"linear-gradient(90deg,transparent,#D4AF37,#F5C842,#D4AF37,transparent)" }}/>
      <div style={{ position:"absolute",top:-80,right:-80,width:300,height:300,borderRadius:"50%",background:"rgba(212,175,55,0.06)",pointerEvents:"none" }}/>
      <div style={{ position:"absolute",bottom:-80,left:-80,width:250,height:250,borderRadius:"50%",background:"rgba(37,99,235,0.08)",pointerEvents:"none" }}/>

      <div style={{ marginBottom:32,textAlign:"center" }}>
        <img src={LOGO_SRC} alt="Suraksha24" style={{ height:56,width:"auto",display:"block",margin:"0 auto 16px" }}/>
        <div style={{ fontFamily:"'Syne',sans-serif",fontWeight:900,fontSize:"1.35rem",color:"#fff",letterSpacing:"-0.02em",lineHeight:1.1 }}>Premium Repo Inventory</div>
        <div style={{ display:"flex",alignItems:"center",gap:8,marginTop:8,justifyContent:"center" }}>
          <div style={{ width:3,height:16,background:"#D4AF37",borderRadius:2,flexShrink:0 }}/>
          <span style={{ fontFamily:"'DM Sans',sans-serif",fontWeight:800,fontSize:"0.72rem",color:"#D4AF37",letterSpacing:"0.22em",textTransform:"uppercase",textShadow:"0 0 16px rgba(212,175,55,0.7)" }}>Trusted by Dealers</span>
        </div>
      </div>

      <div style={{ background:"#fff",borderRadius:20,padding:"32px 28px",width:"100%",maxWidth:380,boxShadow:"0 24px 64px rgba(0,0,0,0.4),0 0 0 1px rgba(212,175,55,0.2)" }}>
        <div style={{ textAlign:"center",marginBottom:24 }}>
          <div style={{ fontFamily:"'Syne',sans-serif",fontWeight:800,fontSize:"1.1rem",color:"#0A1628",marginBottom:6 }}>Sign in to continue</div>
          <div style={{ fontFamily:"'DM Sans',sans-serif",fontSize:"0.82rem",color:"#64748b" }}>Access India's premium repo car inventory</div>
        </div>

        <button onClick={onSignIn} disabled={loading} style={{
          width:"100%",display:"flex",alignItems:"center",justifyContent:"center",gap:12,
          padding:"13px 20px",borderRadius:12,cursor:loading?"not-allowed":"pointer",
          background:loading?"#f8fafc":"#fff",border:"1.5px solid #E2E8F0",
          boxShadow:"0 2px 8px rgba(0,0,0,0.08)",transition:"all 0.2s",opacity:loading?0.7:1,
          fontFamily:"'DM Sans',sans-serif",fontSize:"0.9rem",fontWeight:600,color:"#1a1a1a"
        }}
          onMouseEnter={e => { if (!loading) { e.currentTarget.style.boxShadow="0 4px 16px rgba(0,0,0,0.12)"; e.currentTarget.style.borderColor="#BFDBFE"; }}}
          onMouseLeave={e => { e.currentTarget.style.boxShadow="0 2px 8px rgba(0,0,0,0.08)"; e.currentTarget.style.borderColor="#E2E8F0"; }}>
          {loading ? (
            <div style={{ width:20,height:20,border:"2px solid #E2E8F0",borderTopColor:"#1E3A8A",borderRadius:"50%",animation:"spin 0.7s linear infinite" }}/>
          ) : (
            <svg width="20" height="20" viewBox="0 0 48 48">
              <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/>
              <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/>
              <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/>
              <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.18 1.48-4.97 2.31-8.16 2.31-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/>
              <path fill="none" d="M0 0h48v48H0z"/>
            </svg>
          )}
          {loading ? "Signing in..." : "Continue with Google"}
        </button>

        <div style={{ marginTop:20,padding:"12px",background:"#F8FAFF",borderRadius:10,border:"1px solid #EEF2FF" }}>
          <div style={{ fontFamily:"'DM Sans',sans-serif",fontSize:"0.72rem",color:"#64748b",textAlign:"center",lineHeight:1.6 }}>
            🔒 Secure sign-in powered by Google.<br/>Your data is safe and never shared.
          </div>
        </div>
        <div style={{ marginTop:16,textAlign:"center",fontFamily:"'DM Sans',sans-serif",fontSize:"0.68rem",color:"#94a3b8" }}>
          By signing in you agree to our Terms of Service
        </div>
      </div>

      <div style={{ marginTop:24,display:"inline-flex",alignItems:"center",gap:6,background:"rgba(212,175,55,0.12)",border:"1px solid rgba(212,175,55,0.3)",borderRadius:30,padding:"4px 14px" }}>
        <div style={{ width:6,height:6,borderRadius:"50%",background:"#D4AF37" }}/>
        <span style={{ fontSize:"0.7rem",fontWeight:700,color:"#D4AF37",letterSpacing:"0.1em",textTransform:"uppercase",fontFamily:"'DM Sans',sans-serif" }}>Powered by CARS24</span>
      </div>
    </div>
  );
}
