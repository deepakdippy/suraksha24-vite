import { useState, useEffect, useMemo, useCallback, useRef } from 'react';
import { onAuthStateChanged, signInWithPopup, GoogleAuthProvider, signOut } from 'firebase/auth';
import { auth } from './firebase.js';
import { CONFIG, SAMPLE_CARS, SAMPLE_MASTER, C } from './constants/index.js';
import { t } from './constants/translations.js';

import Header        from './components/Header.jsx';
import HeroBanner    from './components/HeroBanner.jsx';
import StatusTabs    from './components/StatusTabs.jsx';
import FilterChips   from './components/FilterChips.jsx';
import BottomNav     from './components/BottomNav.jsx';
import CarCard       from './components/CarCard.jsx';
import BundleCard    from './components/BundleCard.jsx';
import CarDetailModal from './components/CarDetailModal.jsx';
import BidModal      from './components/BidModal.jsx';
import ContactModal  from './components/ContactModal.jsx';
import FeedbackModal from './components/FeedbackModal.jsx';
import ContactPage   from './components/ContactPage.jsx';
import SavedCars     from './components/SavedCars.jsx';
import GetAppsPage   from './components/GetAppsPage.jsx';
import AuthScreen    from './components/AuthScreen.jsx';
import ProfileForm   from './components/ProfileForm.jsx';
import Toast         from './components/Toast.jsx';

let toastId = 0;

export default function App({ onMount }) {
  /* ── auth ── */
  const [user,         setUser]         = useState(null);
  const [authLoading,  setAuthLoading]  = useState(true);
  const [signInLoading,setSignInLoading]= useState(false);
  const [profileDone,  setProfileDone]  = useState(false);

  /* ── data ── */
  const [cars,    setCars]    = useState([]);
  const [master,  setMaster]  = useState(SAMPLE_MASTER);
  const [loading, setLoading] = useState(false);

  /* ── ui ── */
  const [lang,        setLang]        = useState(() => localStorage.getItem('s24_lang') || 'en');
  const [view,        setView]        = useState('home');
  const [searchTerm,  setSearchTerm]  = useState('');
  const [statusTab,   setStatusTab]   = useState('all');
  const [filters,     setFilters]     = useState({});
  const [saved,       setSaved]       = useState(() => { try { return JSON.parse(localStorage.getItem('s24_saved') || '[]'); } catch { return []; } });
  const [toasts,      setToasts]      = useState([]);

  /* ── modals ── */
  const [detailCar,   setDetailCar]   = useState(null);
  const [contactCar,  setContactCar]  = useState(null);
  const [bidCar,      setBidCar]      = useState(null);
  const [bidBundle,   setBidBundle]   = useState(null);
  const [showFeedback,setShowFeedback]= useState(false);
  const [installTarget,setInstallTarget] = useState(null);
  const mountedRef = useRef(false);

  /* ── translation helper ── */
  const tl = useCallback((key) => t(lang, key), [lang]);

  /* ── persist lang ── */
  useEffect(() => { localStorage.setItem('s24_lang', lang); }, [lang]);

  /* ── persist saved ── */
  useEffect(() => { localStorage.setItem('s24_saved', JSON.stringify(saved)); }, [saved]);

  /* ── auth listener ── */
  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (u) => {
      setUser(u);
      if (u) {
        const local = localStorage.getItem(`s24_profile_${u.uid}`);
        if (local === 'complete') { setProfileDone(true); }
        else {
          try {
            const res = await fetch(`${CONFIG.APPS_SCRIPT_URL}?action=getProfile&uid=${u.uid}`);
            const data = await res.json();
            if (data?.status === 'ok') { localStorage.setItem(`s24_profile_${u.uid}`, 'complete'); setProfileDone(true); }
            else { setProfileDone(false); }
          } catch { setProfileDone(false); }
        }
      } else {
        setProfileDone(false);
      }
      setAuthLoading(false);
    });
    return unsub;
  }, []);

  /* ── fetch cars once profile done ── */
  useEffect(() => {
    if (!user || !profileDone) return;
    fetchCars();
  }, [user, profileDone]);

  /* ── hide loader once not authLoading ── */
  useEffect(() => {
    if (!authLoading && !mountedRef.current) {
      mountedRef.current = true;
      onMount?.();
    }
  }, [authLoading, onMount]);

  /* ── register PWA service worker ── */
  useEffect(() => {
    if ('serviceWorker' in navigator) {
      window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js').catch(() => {});
      });
    }
  }, []);

  /* ────────────────────────────────── */
  const addToast = useCallback((message, type = 'info') => {
    const id = ++toastId;
    setToasts(prev => [...prev, { id, message, type }]);
    setTimeout(() => setToasts(prev => prev.filter(t => t.id !== id)), 4000);
  }, []);

  const removeToast = useCallback((id) => setToasts(prev => prev.filter(t => t.id !== id)), []);

  /* ── fetch cars from Apps Script ── */
  const fetchCars = async () => {
    if (CONFIG.DEMO_MODE) { setCars(SAMPLE_CARS); return; }
    const cacheKey = 's24_cars_cache';
    const cacheTs  = 's24_cars_ts';
    const cached   = sessionStorage.getItem(cacheKey);
    const ts       = Number(sessionStorage.getItem(cacheTs) || 0);
    if (cached && Date.now() - ts < 5 * 60 * 1000) {
      try { const d = JSON.parse(cached); setCars(d.cars || []); setMaster(d.master || SAMPLE_MASTER); return; } catch {}
    }
    setLoading(true);
    try {
      const res  = await fetch(`${CONFIG.APPS_SCRIPT_URL}?action=getData`);
      const data = await res.json();
      const carList = data.cars || [];
      const masterData = data.master || SAMPLE_MASTER;
      setCars(carList);
      setMaster(masterData);
      sessionStorage.setItem(cacheKey, JSON.stringify({ cars: carList, master: masterData }));
      sessionStorage.setItem(cacheTs, String(Date.now()));
    } catch (e) {
      console.warn('Falling back to sample data:', e);
      setCars(SAMPLE_CARS);
      setMaster(SAMPLE_MASTER);
    } finally {
      setLoading(false);
    }
  };

  /* ── filtered cars ── */
  const filtered = useMemo(() => {
    let list = [...cars];
    if (statusTab !== 'all') {
      list = list.filter(c => {
        const s = (c.status || '').toLowerCase();
        if (statusTab === 'not running') return s === 'not in running condition';
        return s === statusTab;
      });
    }
    if (searchTerm.trim()) {
      const q = searchTerm.toLowerCase();
      list = list.filter(c =>
        (c.make||'').toLowerCase().includes(q) ||
        (c.model||'').toLowerCase().includes(q) ||
        (c.regNo||'').toLowerCase().includes(q) ||
        (c.state||'').toLowerCase().includes(q) ||
        (c.bank||'').toLowerCase().includes(q) ||
        (c.parkingYard||'').toLowerCase().includes(q) ||
        (c.variant||'').toLowerCase().includes(q)
      );
    }
    Object.entries(filters).forEach(([key, vals]) => {
      if (!vals || vals.length === 0) return;
      const norm = vals.map(v => String(v).trim().toLowerCase());
      list = list.filter(c => {
        const cv = String(c[key] || '').trim().toLowerCase();
        return norm.includes(cv);
      });
    });
    return list;
  }, [cars, statusTab, searchTerm, filters]);

  /* ── tab counts ── */
  const counts = useMemo(() => {
    const map = { all: cars.length };
    cars.forEach(c => {
      const s = (c.status || '').toLowerCase();
      map[s] = (map[s] || 0) + 1;
      if (s === 'not in running condition') map['not running'] = (map['not running'] || 0) + 1;
    });
    return map;
  }, [cars]);

  /* ── sorted: featured first ── */
  const sorted = useMemo(() => {
    return [...filtered].sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));
  }, [filtered]);

  /* ── sign in / out ── */
  const handleSignIn = async () => {
    setSignInLoading(true);
    try {
      const provider = new GoogleAuthProvider();
      provider.setCustomParameters({ prompt: 'select_account' });
      await signInWithPopup(auth, provider);
    } catch (e) {
      if (e.code !== 'auth/popup-closed-by-user') addToast('Sign-in failed. Please try again.', 'error');
    } finally {
      setSignInLoading(false);
    }
  };

  const handleSignOut = async () => {
    await signOut(auth);
    setUser(null);
    setProfileDone(false);
    setCars([]);
    sessionStorage.clear();
  };

  /* ── save toggle ── */
  const toggleSave = useCallback((id) => {
    setSaved(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]);
  }, []);

  /* ── contact submit ── */
  const handleContactSubmit = async (payload) => {
    try {
      await fetch(CONFIG.APPS_SCRIPT_URL, {
        method: 'POST', mode: 'no-cors',
        body: JSON.stringify({ action: 'submitEnquiry', ...payload, timestamp: new Date().toISOString(), dealerEmail: user?.email || '' }),
      });
      setCars(prev => prev.map(c => c.id === payload.carId
        ? { ...c, enquiryTotal: (c.enquiryTotal||0)+1, enquiryUnique: (c.enquiryUnique||0)+1 }
        : c
      ));
      addToast('Enquiry sent! Our agent will contact you shortly.', 'success');
    } catch (e) {
      addToast('Enquiry submitted (you may be offline).', 'info');
    }
  };

  /* ── bid submit ── */
  const handleBidSubmit = async (payload) => {
    try {
      await fetch(CONFIG.APPS_SCRIPT_URL, {
        method: 'POST', mode: 'no-cors',
        body: JSON.stringify({ action: 'submitBid', ...payload, timestamp: new Date().toISOString(), dealerEmail: user?.email || '' }),
      });
      if (!payload.dealId) {
        setCars(prev => prev.map(c => c.id === payload.carId
          ? { ...c, bidTotal: (c.bidTotal||0)+1, bidUnique: (c.bidUnique||0)+1, highestBid: Math.max(c.highestBid||0, Number(payload.bidPrice)||0) }
          : c
        ));
      }
      addToast(`Bid of ₹${Number(payload.bidPrice).toLocaleString('en-IN')} submitted!`, 'success');
    } catch (e) {
      addToast('Bid submitted (you may be offline).', 'info');
    }
  };

  /* ── feedback submit ── */
  const handleFeedbackSubmit = async (data) => {
    try {
      await fetch(CONFIG.APPS_SCRIPT_URL, {
        method: 'POST', mode: 'no-cors',
        body: JSON.stringify({ action: 'submitFeedback', ...data, timestamp: new Date().toISOString(), dealerEmail: user?.email || '' }),
      });
      addToast('Thank you for your feedback!', 'success');
    } catch {}
  };

  /* ── render car grid ── */
  const renderCards = () => {
    const s = statusTab.toLowerCase();
    if (s === 'bulk deals') {
      const bundles = {};
      sorted.forEach(car => {
        if (car.dealId) { if (!bundles[car.dealId]) bundles[car.dealId] = []; bundles[car.dealId].push(car); }
      });
      const solo = sorted.filter(c => !c.dealId);
      return (
        <>
          {Object.entries(bundles).map(([dealId, bCars]) => (
            <BundleCard key={dealId} dealId={dealId} cars={bCars}
              onBid={(car) => { setBidCar(car); setBidBundle({ dealId, cars: bCars }); }}
              onContact={(car) => setContactCar(car)} />
          ))}
          {solo.map(car => (
            <CarCard key={car.id} car={car} onContact={setContactCar} onBid={c => { setBidCar(c); setBidBundle(null); }}
              saved={saved.includes(car.id)} toggleSave={toggleSave} onDetail={setDetailCar} tl={tl} />
          ))}
        </>
      );
    }
    if (!sorted.length) return (
      <div style={{ gridColumn:'1/-1', textAlign:'center', padding:'48px 20px' }}>
        <div style={{ fontSize:'2.5rem', marginBottom:12 }}>🔍</div>
        <div style={{ fontFamily:"'Syne',sans-serif", fontWeight:700, fontSize:'0.95rem', color:C.TX, marginBottom:6 }}>{tl('noCarFound')}</div>
        <div style={{ fontFamily:"'DM Sans',sans-serif", fontSize:'0.8rem', color:C.MT }}>{tl('adjustFilters')}</div>
        {(Object.values(filters).flat().length > 0 || searchTerm) && (
          <button onClick={() => { setFilters({}); setSearchTerm(''); }}
            style={{ marginTop:16, padding:'9px 20px', borderRadius:20, border:'none', cursor:'pointer',
              background:'#EEF2FF', color:'#1E3A8A', fontWeight:700, fontSize:'0.82rem',
              fontFamily:"'DM Sans',sans-serif" }}>
            {tl('clearFilters')}
          </button>
        )}
      </div>
    );
    return sorted.map(car => (
      <CarCard key={car.id} car={car} onContact={setContactCar} onBid={c => { setBidCar(c); setBidBundle(null); }}
        saved={saved.includes(car.id)} toggleSave={toggleSave} onDetail={setDetailCar} tl={tl} />
    ));
  };

  /* ════════════════════════════════════
     RENDER STATES
  ════════════════════════════════════ */

  /* Auth loading */
  if (authLoading) {
    return (
      <div style={{ position:'fixed', inset:0, background:'#060B27', display:'flex', flexDirection:'column',
        alignItems:'center', justifyContent:'center', gap:14, zIndex:9999 }}>
        <div style={{ width:44, height:44, border:'3px solid rgba(212,175,55,0.3)', borderTopColor:'#D4AF37',
          borderRadius:'50%', animation:'spin 0.7s linear infinite' }}/>
        <p style={{ color:'rgba(212,175,55,0.7)', fontSize:'0.78rem', letterSpacing:'0.1em',
          fontFamily:"'DM Sans',sans-serif", fontWeight:600 }}>LOADING SURAKSHA24</p>
      </div>
    );
  }

  /* Not signed in */
  if (!user) return <AuthScreen onSignIn={handleSignIn} loading={signInLoading} />;

  /* Profile incomplete */
  if (!profileDone) return <ProfileForm user={user} onComplete={() => setProfileDone(true)} />;

  /* ── MAIN APP ── */
  const { N, MT, BG, BR } = C;
  const hasActiveFilters = Object.values(filters).flat().length > 0 || searchTerm.trim();

  return (
    <div style={{ background: BG, minHeight:'100vh', fontFamily:"'DM Sans',sans-serif" }}>
      <Header lang={lang} setLang={setLang} tl={tl} user={user} onSignOut={handleSignOut} />

      <div style={{ paddingTop:62, paddingBottom:72 }}>

        {/* ── HOME VIEW ── */}
        {view === 'home' && (
          <>
            <HeroBanner tl={tl} searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
            <StatusTabs active={statusTab} onChange={tab => { setStatusTab(tab); setFilters({}); }} counts={counts} tl={tl} />
            <FilterChips master={master} filters={filters} setFilters={setFilters} tl={tl} />

            {/* Results bar */}
            <div style={{ padding:'8px 14px 4px', display:'flex', alignItems:'center', justifyContent:'space-between' }}>
              <span style={{ fontFamily:"'DM Sans',sans-serif", fontSize:'0.72rem', color:MT }}>
                <span style={{ fontWeight:700, color:N }}>{sorted.length}</span> {tl('carsFound')}
              </span>
              {hasActiveFilters && (
                <button onClick={() => { setFilters({}); setSearchTerm(''); }}
                  style={{ background:'none', border:'none', cursor:'pointer', color:'#dc2626', fontSize:'0.72rem', fontWeight:600, fontFamily:"'DM Sans',sans-serif" }}>
                  ✕ {tl('clearFilters')}
                </button>
              )}
            </div>

            {/* Car grid */}
            {loading ? (
              <div style={{ display:'flex', flexDirection:'column', alignItems:'center', padding:'48px 20px', gap:12 }}>
                <div style={{ width:36, height:36, border:`3px solid #DBEAFE`, borderTopColor:N, borderRadius:'50%', animation:'spin 0.7s linear infinite' }}/>
                <span style={{ color:MT, fontSize:'0.8rem', fontFamily:"'DM Sans',sans-serif" }}>{tl('loading')}</span>
              </div>
            ) : (
              <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(min(100%,360px),1fr))', gap:12, padding:'8px 12px 12px' }}>
                {renderCards()}
              </div>
            )}
          </>
        )}

        {/* ── SAVED VIEW ── */}
        {view === 'saved' && (
          <SavedCars cars={cars} savedIds={saved} onContact={setContactCar} onBid={c => { setBidCar(c); setBidBundle(null); }}
            toggleSave={toggleSave} onDetail={setDetailCar} tl={tl} />
        )}

        {/* ── CONTACT VIEW ── */}
        {view === 'contact' && <ContactPage tl={tl} />}

        {/* ── FEEDBACK VIEW ── */}
        {view === 'feedback' && (
          <div style={{ padding:'16px 14px' }}>
            <div style={{ fontFamily:"'Syne',sans-serif", fontWeight:800, fontSize:'1rem', color:C.TX, marginBottom:16 }}>Feedback</div>
            <FeedbackModal onClose={() => setView('home')} onSubmit={handleFeedbackSubmit} />
          </div>
        )}

        {/* ── GET APPS VIEW ── */}
        {view === 'getapps' && (
          <GetAppsPage tl={tl} onInstall={target => setInstallTarget(target)} />
        )}
      </div>

      {/* ── BOTTOM NAV ── */}
      <BottomNav view={view} setView={setView} savedCount={saved.length} tl={tl} />

      {/* ── MODALS ── */}

      {detailCar && (
        <CarDetailModal car={detailCar} saved={saved.includes(detailCar.id)}
          toggleSave={toggleSave} onContact={setContactCar} onBid={c => { setBidCar(c); setBidBundle(null); }}
          onClose={() => setDetailCar(null)} tl={tl} />
      )}

      {contactCar && (
        <ContactModal car={contactCar} onClose={() => setContactCar(null)}
          onSubmit={handleContactSubmit} tl={tl} />
      )}

      {bidCar && (
        <BidModal car={bidCar} bundle={bidBundle} onClose={() => { setBidCar(null); setBidBundle(null); }}
          onSubmit={handleBidSubmit} tl={tl} />
      )}

      {showFeedback && (
        <FeedbackModal onClose={() => setShowFeedback(false)} onSubmit={handleFeedbackSubmit} />
      )}

      {/* Install guide modal */}
      {installTarget && (
        <div style={{ position:'fixed', inset:0, background:'rgba(0,0,0,0.5)', zIndex:600, display:'flex', alignItems:'center', justifyContent:'center', padding:16 }}
          onClick={() => setInstallTarget(null)}>
          <div style={{ background:'#fff', borderRadius:20, width:'100%', maxWidth:480, padding:'20px 20px 32px' }} onClick={e => e.stopPropagation()}>
            <div style={{ fontFamily:"'Syne',sans-serif", fontWeight:800, fontSize:'1rem', color:'#0A1628', marginBottom:16 }}>
              {installTarget === 'android' ? 'Install on Android' : 'Install on iPhone (iOS)'}
            </div>
            {(installTarget === 'android' ? [
              ['1️⃣','Open Chrome browser on your Android phone'],
              ['2️⃣','Visit suraksha24.vercel.app'],
              ['3️⃣','Tap the ⋮ menu (3 dots, top right)'],
              ['4️⃣','Tap "Add to Home Screen"'],
              ['5️⃣','Tap "Add" — done! ✅'],
            ] : [
              ['1️⃣','Open Safari browser (not Chrome)'],
              ['2️⃣','Visit suraksha24.vercel.app'],
              ['3️⃣','Tap the Share button (□↑) at the bottom'],
              ['4️⃣','Scroll down → tap "Add to Home Screen"'],
              ['5️⃣','Tap "Add" — done! ✅'],
            ]).map(([n, s]) => (
              <div key={n} style={{ display:'flex', gap:12, padding:'10px 0', borderBottom:'1px solid #F1F5F9' }}>
                <span style={{ fontSize:'1.1rem', flexShrink:0 }}>{n}</span>
                <span style={{ fontFamily:"'DM Sans',sans-serif", fontSize:'0.85rem', color:'#0A1628' }}>{s}</span>
              </div>
            ))}
            {installTarget === 'ios' && (
              <div style={{ marginTop:12, padding:'10px', background:'#FFF7ED', borderRadius:8, fontFamily:"'DM Sans',sans-serif", fontSize:'0.72rem', color:'#92400e' }}>
                ⚠️ Must use Safari — Chrome on iPhone doesn't support PWA install
              </div>
            )}
            <button onClick={() => setInstallTarget(null)} style={{ width:'100%', marginTop:20, padding:'12px', borderRadius:12, border:'none', cursor:'pointer', background:`linear-gradient(135deg,${N},#2563EB)`, color:'#fff', fontFamily:"'Syne',sans-serif", fontWeight:700, fontSize:'0.88rem' }}>
              Got it!
            </button>
          </div>
        </div>
      )}

      {/* Toast notification */}
      <Toast toasts={toasts} remove={removeToast} />
    </div>
  );
}
