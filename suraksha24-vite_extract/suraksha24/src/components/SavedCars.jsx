import { Heart } from 'lucide-react';
import { C } from '../constants/index.js';
import CarCard from './CarCard.jsx';

export default function SavedCars({ cars, savedIds, onContact, onBid, toggleSave, onDetail, tl }) {
  const { TX, MT, HI, BR } = C;
  const saved = cars.filter(c => savedIds.includes(c.id));
  return (
    <div style={{ padding:"16px 14px" }}>
      <div style={{ fontFamily:"'Syne',sans-serif",fontWeight:800,fontSize:"1rem",color:TX,marginBottom:12 }}>
        {tl("savedCars")} ({saved.length})
      </div>
      {saved.length === 0 ? (
        <div style={{ textAlign:"center",padding:"48px 20px" }}>
          <Heart size={44} style={{ color:BR,margin:"0 auto 12px" }}/>
          <div style={{ color:MT,fontSize:"0.88rem",fontWeight:600 }}>{tl("noSaved")}</div>
          <div style={{ color:HI,fontSize:"0.78rem",marginTop:6 }}>{tl("tapToSave")}</div>
        </div>
      ) : (
        <div style={{ display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(min(100%,340px),1fr))",gap:12 }}>
          {saved.map(c => <CarCard key={c.id} car={c} onContact={onContact} onBid={onBid} saved={true} toggleSave={toggleSave} onDetail={onDetail} tl={tl}/>)}
        </div>
      )}
    </div>
  );
}
