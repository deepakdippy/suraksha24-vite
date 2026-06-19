import { useState } from 'react';
import { CONFIG, PIN_MASTER } from '../constants/index.js';
import { LOGO_SRC } from '../assets/logo.js';
import { C } from '../constants/index.js';

function KycUploadBox({ label, file, error, onCamera, onFile, onClear }) {
  const { N, BO, BR } = C;
  return (
    <div style={{ marginBottom:14 }}>
      <div style={{ fontFamily:"'DM Sans',sans-serif",fontWeight:600,fontSize:"0.75rem",color:"#0A1628",marginBottom:8 }}>{label}</div>
      {!file ? (
        <>
          <div style={{ display:"grid",gridTemplateColumns:"1fr 1fr",gap:8 }}>
            <label style={{ cursor:"pointer" }}>
              <div style={{ border:`2px dashed ${error?"#fca5a5":BO}`,borderRadius:12,padding:"14px 8px",textAlign:"center",background:error?"#fff5f5":"#EEF2FF" }}>
                <div style={{ fontSize:"1.4rem",marginBottom:4 }}>📷</div>
                <div style={{ fontFamily:"'DM Sans',sans-serif",fontWeight:700,fontSize:"0.72rem",color:N }}>Camera</div>
              </div>
              <input type="file" accept="image/*" capture="environment" onChange={onCamera} style={{ display:"none" }}/>
            </label>
            <label style={{ cursor:"pointer" }}>
              <div style={{ border:`2px dashed ${error?"#fca5a5":BO}`,borderRadius:12,padding:"14px 8px",textAlign:"center",background:error?"#fff5f5":"#EEF2FF" }}>
                <div style={{ fontSize:"1.4rem",marginBottom:4 }}>🖼️</div>
                <div style={{ fontFamily:"'DM Sans',sans-serif",fontWeight:700,fontSize:"0.72rem",color:N }}>Gallery</div>
              </div>
              <input type="file" accept="image/*,.pdf,application/pdf" onChange={onFile} style={{ display:"none" }}/>
            </label>
          </div>
          {error && <div style={{ fontSize:"0.7rem",color:"#dc2626",marginTop:4,fontFamily:"'DM Sans',sans-serif" }}>⚠️ {error}</div>}
        </>
      ) : (
        <div style={{ border:`2px solid ${N}`,borderRadius:12,padding:"12px 14px",background:"#EEF2FF",display:"flex",alignItems:"center",gap:10 }}>
          <span style={{ fontSize:"1.4rem" }}>✅</span>
          <div style={{ flex:1,minWidth:0 }}>
            <div style={{ fontFamily:"'DM Sans',sans-serif",fontWeight:700,fontSize:"0.78rem",color:N,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap" }}>{file.name}</div>
            <div style={{ fontFamily:"'DM Sans',sans-serif",fontSize:"0.68rem",color:"#64748b",marginTop:2 }}>{(file.size/1024/1024).toFixed(2)} MB</div>
          </div>
          <button onClick={onClear} style={{ background:"none",border:"none",cursor:"pointer",fontFamily:"'DM Sans',sans-serif",fontSize:"0.7rem",fontWeight:600,color:"#dc2626",textDecoration:"underline",flexShrink:0 }}>Remove</button>
        </div>
      )}
    </div>
  );
}

export default function ProfileForm({ user, onComplete }) {
  const { N, B, BR } = C;
  const [form, setForm] = useState({ dealershipName:"", mobile:"", address:"", pinCode:"", city:"", state:"", interestType:"PAN INDIA", interestDetail:"", message:"" });
  const [aadhaarFile, setAadhaarFile] = useState(null);
  const [aadhaarBackFile, setAadhaarBackFile] = useState(null);
  const [panFile, setPanFile] = useState(null);
  const [pinError, setPinError] = useState("");
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const [step, setStep] = useState(1);

  const set = (k, v) => setForm(p => ({...p,[k]:v}));

  const handleFile = (setter, errKey) => e => {
    const file = e.target.files[0];
    if (!file) return;
    if (file.size > 10*1024*1024) { setErrors(p => ({...p,[errKey]:"Max 10MB allowed"})); return; }
    setter(file);
    setErrors(p => ({...p,[errKey]:""}));
  };

  const validateStep1 = () => {
    const e = {};
    if (!form.dealershipName.trim()) e.dealershipName = "Required";
    if (!/^\d{10}$/.test(form.mobile)) e.mobile = "Valid 10-digit number";
    if (!form.address.trim()) e.address = "Required";
    if (!form.pinCode || form.pinCode.length !== 6) e.pinCode = "Valid PIN required";
    if (!form.city.trim()) e.city = "Required";
    if (!form.state.trim()) e.state = "Required";
    if (form.interestType !== "PAN INDIA" && !form.interestDetail.trim()) e.interestDetail = "Please specify";
    setErrors(e); return Object.keys(e).length === 0;
  };

  const toBase64 = file => new Promise((res,rej) => {
    const r = new FileReader();
    r.onload = e => res(e.target.result.split(",")[1]);
    r.onerror = rej;
    r.readAsDataURL(file);
  });

  const fetchPin = pin => {
    set("pinCode", pin);
    if (pin.length < 6) { set("city",""); set("state",""); setPinError(""); return; }
    if (!/^\d{6}$/.test(pin)) { setPinError("Enter valid 6-digit PIN"); return; }
    const match = PIN_MASTER[pin.substring(0,3)];
    if (match) {
      const [city, state] = match.split(":");
      set("city", city); set("state", state); setPinError("");
    } else {
      setPinError("PIN not in master — enter city & state manually");
    }
  };

  const submit = async () => {
    const e = {};
    if (!aadhaarFile) e.aadhaar = "Please upload Aadhaar Front Side";
    if (!aadhaarBackFile) e.aadhaarBack = "Please upload Aadhaar Back Side";
    if (!panFile) e.pan = "Please upload your PAN Card";
    if (Object.keys(e).length) { setErrors(e); return; }
    setLoading(true);
    try {
      const [aadhaarB64, aadhaarBackB64, panB64] = await Promise.all([toBase64(aadhaarFile), toBase64(aadhaarBackFile), toBase64(panFile)]);
      const interest = form.interestType === "PAN INDIA" ? "PAN INDIA" : `${form.interestType}: ${form.interestDetail}`;
      await fetch(CONFIG.APPS_SCRIPT_URL, {
        method:"POST", mode:"no-cors",
        body:JSON.stringify({
          action:"saveProfile", uid:user.uid,
          dealershipName:form.dealershipName, mobile:form.mobile,
          address:`${form.address}, ${form.city}, ${form.state} - ${form.pinCode}`,
          city:form.city, state:form.state, pinCode:form.pinCode,
          interest, message:form.message,
          kycBase64:aadhaarB64, kycFileName:aadhaarFile.name, kycMimeType:aadhaarFile.type,
          kycBackBase64:aadhaarBackB64, kycBackFileName:aadhaarBackFile.name, kycBackMimeType:aadhaarBackFile.type,
          panBase64:panB64, panFileName:panFile.name, panMimeType:panFile.type,
        })
      });
      localStorage.setItem(`s24_profile_${user.uid}`, "complete");
      onComplete();
    } catch(e) { console.error("Profile error:", e); }
    finally { setLoading(false); }
  };

  const inp = (label, key, placeholder, type="text", err) => (
    <div style={{ marginBottom:14 }}>
      <label style={{ display:"block",fontSize:"0.75rem",fontWeight:600,color:"#0A1628",fontFamily:"'DM Sans',sans-serif",marginBottom:5 }}>{label}</label>
      <input type={type} placeholder={placeholder} value={form[key]} onChange={e => set(key, e.target.value)}
        style={{ width:"100%",padding:"11px 14px",borderRadius:10,outline:"none",fontFamily:"'DM Sans',sans-serif",fontSize:"0.85rem",color:"#0A1628",border:`1.5px solid ${err?"#fca5a5":"#E2E8F0"}`,background:err?"#fff5f5":"#fff",boxSizing:"border-box" }}/>
      {err && <div style={{ fontSize:"0.7rem",color:"#dc2626",marginTop:4 }}>{err}</div>}
    </div>
  );

  return (
    <div style={{ minHeight:"100vh",background:"linear-gradient(160deg,#060B27,#0A2463)",display:"flex",alignItems:"center",justifyContent:"center",padding:"16px",position:"relative",overflow:"hidden" }}>
      <div style={{ position:"absolute",top:0,left:0,right:0,height:3,background:"linear-gradient(90deg,transparent,#D4AF37,#F5C842,#D4AF37,transparent)" }}/>
      <div style={{ width:"100%",maxWidth:480 }}>
        <div style={{ textAlign:"center",marginBottom:20 }}>
          <img src={LOGO_SRC} alt="Suraksha24" style={{ height:44,width:"auto",display:"block",margin:"0 auto 14px" }}/>
          <div style={{ fontFamily:"'Syne',sans-serif",fontWeight:800,fontSize:"1.1rem",color:"#fff" }}>Complete Your Profile</div>
          <div style={{ fontFamily:"'DM Sans',sans-serif",fontSize:"0.78rem",color:"rgba(255,255,255,0.5)",marginTop:4 }}>One-time setup · Takes 2 minutes</div>
        </div>
        <div style={{ display:"flex",alignItems:"center",gap:8,marginBottom:20,justifyContent:"center" }}>
          {[1,2].map(s => (
            <div key={s} style={{ display:"flex",alignItems:"center",gap:8 }}>
              <div style={{ width:28,height:28,borderRadius:"50%",display:"flex",alignItems:"center",justifyContent:"center",fontFamily:"'Syne',sans-serif",fontWeight:800,fontSize:"0.8rem",background:step>=s?"#D4AF37":"rgba(255,255,255,0.1)",color:step>=s?"#0A1628":"rgba(255,255,255,0.4)" }}>{s}</div>
              {s < 2 && <div style={{ width:40,height:2,background:step>s?"#D4AF37":"rgba(255,255,255,0.15)" }}/>}
            </div>
          ))}
        </div>
        <div style={{ background:"#fff",borderRadius:20,padding:"24px 20px",boxShadow:"0 24px 64px rgba(0,0,0,0.4)" }}>
          {step === 1 && (
            <>
              <div style={{ fontFamily:"'Syne',sans-serif",fontWeight:700,fontSize:"0.9rem",color:"#0A1628",marginBottom:16 }}>Dealership Details</div>
              {inp("Dealership / Company Name *","dealershipName","e.g. Sharma Auto Pvt Ltd","text",errors.dealershipName)}
              {inp("Mobile Number *","mobile","10-digit mobile number","tel",errors.mobile)}
              {inp("Street Address / Locality *","address","House No., Street, Area","text",errors.address)}
              <div style={{ marginBottom:14 }}>
                <label style={{ display:"block",fontSize:"0.75rem",fontWeight:600,color:"#0A1628",fontFamily:"'DM Sans',sans-serif",marginBottom:5 }}>PIN Code *</label>
                <div style={{ position:"relative" }}>
                  <input type="tel" maxLength={6} placeholder="6-digit PIN code" value={form.pinCode} onChange={e => fetchPin(e.target.value)}
                    style={{ width:"100%",padding:"11px 44px 11px 14px",borderRadius:10,outline:"none",fontFamily:"'DM Sans',sans-serif",fontSize:"0.85rem",color:"#0A1628",border:`1.5px solid ${pinError?"#fca5a5":form.city?"#22c55e":"#E2E8F0"}`,background:pinError?"#fff5f5":form.city?"#f0fdf4":"#fff",boxSizing:"border-box" }}/>
                  <div style={{ position:"absolute",right:12,top:"50%",transform:"translateY(-50%)" }}>
                    {form.city && <span style={{ color:"#22c55e",fontSize:"1rem" }}>✓</span>}
                  </div>
                </div>
                {pinError && <div style={{ fontSize:"0.7rem",color:"#dc2626",marginTop:4 }}>{pinError}</div>}
                {form.city && <div style={{ fontSize:"0.7rem",color:"#059669",marginTop:4,fontWeight:600 }}>✓ {form.city}, {form.state}</div>}
              </div>
              <div style={{ display:"grid",gridTemplateColumns:"1fr 1fr",gap:10,marginBottom:14 }}>
                {[["City *","city"],["State *","state"]].map(([l,k]) => (
                  <div key={k}>
                    <label style={{ display:"block",fontSize:"0.75rem",fontWeight:600,color:"#0A1628",fontFamily:"'DM Sans',sans-serif",marginBottom:5 }}>{l}</label>
                    <input type="text" placeholder="Auto-filled" value={form[k]} onChange={e => set(k,e.target.value)}
                      style={{ width:"100%",padding:"11px 14px",borderRadius:10,outline:"none",fontFamily:"'DM Sans',sans-serif",fontSize:"0.85rem",color:"#0A1628",border:`1.5px solid ${errors[k]?"#fca5a5":"#E2E8F0"}`,background:form[k]?"#f0fdf4":"#fff",boxSizing:"border-box" }}/>
                    {errors[k] && <div style={{ fontSize:"0.7rem",color:"#dc2626",marginTop:4 }}>{errors[k]}</div>}
                  </div>
                ))}
              </div>
              <div style={{ marginBottom:14 }}>
                <label style={{ display:"block",fontSize:"0.75rem",fontWeight:600,color:"#0A1628",fontFamily:"'DM Sans',sans-serif",marginBottom:8 }}>Interested in dealing — Your Interest *</label>
                <div style={{ display:"flex",flexDirection:"column",gap:8 }}>
                  {["PAN INDIA","Specific State","Specific City"].map(opt => (
                    <div key={opt}>
                      <label style={{ display:"flex",alignItems:"center",gap:10,cursor:"pointer",padding:"10px 12px",borderRadius:9,border:`1.5px solid ${form.interestType===opt?"#1E3A8A":"#E2E8F0"}`,background:form.interestType===opt?"#EEF2FF":"#f8fafc" }}>
                        <input type="radio" name="interestType" value={opt} checked={form.interestType===opt} onChange={() => { set("interestType",opt); set("interestDetail",""); }} style={{ accentColor:"#1E3A8A" }}/>
                        <span style={{ fontFamily:"'DM Sans',sans-serif",fontSize:"0.82rem",color:"#0A1628",fontWeight:form.interestType===opt?600:400 }}>
                          {opt==="PAN INDIA"?"🇮🇳 PAN INDIA — Any car, anywhere":opt==="Specific State"?"📍 Specific State":"🏙️ Specific City"}
                        </span>
                      </label>
                      {form.interestType===opt && opt!=="PAN INDIA" && (
                        <div style={{ marginTop:6,paddingLeft:8 }}>
                          <input type="text" autoFocus
                            placeholder={opt==="Specific State"?"e.g. Maharashtra, Delhi, Gujarat...":"e.g. Mumbai, Pune, Ahmedabad..."}
                            value={form.interestDetail} onChange={e => set("interestDetail",e.target.value)}
                            style={{ width:"100%",padding:"10px 14px",borderRadius:9,outline:"none",fontFamily:"'DM Sans',sans-serif",fontSize:"0.82rem",color:"#0A1628",border:`1.5px solid ${errors.interestDetail?"#fca5a5":"#BFDBFE"}`,background:"#EEF2FF",boxSizing:"border-box" }}/>
                          {errors.interestDetail && <div style={{ fontSize:"0.7rem",color:"#dc2626",marginTop:4,fontFamily:"'DM Sans',sans-serif" }}>{errors.interestDetail}</div>}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
              <button onClick={() => { if (validateStep1()) setStep(2); }} style={{ width:"100%",padding:"13px",borderRadius:12,border:"none",cursor:"pointer",background:`linear-gradient(135deg,${N},${B})`,color:"#fff",fontFamily:"'Syne',sans-serif",fontWeight:800,fontSize:"0.9rem" }}>
                Next — Upload KYC →
              </button>
            </>
          )}

          {step === 2 && (
            <>
              <button onClick={() => setStep(1)} style={{ display:"flex",alignItems:"center",gap:6,background:"none",border:"none",cursor:"pointer",color:"#64748b",fontFamily:"'DM Sans',sans-serif",fontSize:"0.78rem",marginBottom:14,padding:0 }}>← Back</button>
              <div style={{ fontFamily:"'Syne',sans-serif",fontWeight:700,fontSize:"0.9rem",color:"#0A1628",marginBottom:6 }}>Upload KYC Document</div>
              <div style={{ fontFamily:"'DM Sans',sans-serif",fontSize:"0.75rem",color:"#64748b",marginBottom:16 }}>Aadhaar / PAN / GST Certificate / Dealer License — mandatory to proceed</div>
              <KycUploadBox label="Aadhaar Card — Front Side *" file={aadhaarFile} error={errors.aadhaar}
                onCamera={handleFile(setAadhaarFile,"aadhaar")} onFile={handleFile(setAadhaarFile,"aadhaar")} onClear={() => setAadhaarFile(null)}/>
              <KycUploadBox label="Aadhaar Card — Back Side *" file={aadhaarBackFile} error={errors.aadhaarBack}
                onCamera={handleFile(setAadhaarBackFile,"aadhaarBack")} onFile={handleFile(setAadhaarBackFile,"aadhaarBack")} onClear={() => setAadhaarBackFile(null)}/>
              <KycUploadBox label="PAN Card *" file={panFile} error={errors.pan}
                onCamera={handleFile(setPanFile,"pan")} onFile={handleFile(setPanFile,"pan")} onClear={() => setPanFile(null)}/>
              <div style={{ marginBottom:14 }}>
                <label style={{ display:"block",fontSize:"0.75rem",fontWeight:600,color:"#0A1628",fontFamily:"'DM Sans',sans-serif",marginBottom:5 }}>Anything you'd like to tell us? (optional)</label>
                <textarea placeholder="Years of experience, preferred brands, payment terms..." value={form.message} onChange={e => set("message",e.target.value)} rows={2}
                  style={{ width:"100%",padding:"11px 14px",borderRadius:10,outline:"none",resize:"vertical",fontFamily:"'DM Sans',sans-serif",fontSize:"0.82rem",color:"#0A1628",border:"1px solid #E2E8F0",background:"#fff",boxSizing:"border-box" }}/>
              </div>
              <div style={{ marginTop:10,padding:"10px 12px",background:"#FFF7ED",borderRadius:8,border:"1px solid #FDE68A",fontFamily:"'DM Sans',sans-serif",fontSize:"0.72rem",color:"#92400e",lineHeight:1.6 }}>
                🔒 Your KYC is stored securely and only accessible to Suraksha24 admin team.
              </div>
              <button onClick={submit} disabled={loading} style={{ width:"100%",marginTop:20,padding:"13px",borderRadius:12,border:"none",cursor:loading?"not-allowed":"pointer",opacity:loading?0.7:1,background:`linear-gradient(135deg,${N},${B})`,color:"#fff",fontFamily:"'Syne',sans-serif",fontWeight:800,fontSize:"0.9rem",display:"flex",alignItems:"center",justifyContent:"center",gap:10 }}>
                {loading ? (
                  <><div style={{ width:18,height:18,border:"2px solid rgba(255,255,255,0.3)",borderTopColor:"#fff",borderRadius:"50%",animation:"spin 0.7s linear infinite" }}/> Uploading KYC & Saving...</>
                ) : "Complete Registration 🚀"}
              </button>
              <div style={{ textAlign:"center",marginTop:12,fontFamily:"'DM Sans',sans-serif",fontSize:"0.7rem",color:"#94a3b8",lineHeight:1.6 }}>
                KYC is mandatory for compliance.<br/>You cannot access inventory without it.
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
