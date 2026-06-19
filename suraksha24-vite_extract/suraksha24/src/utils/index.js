import { STATUS_STYLE } from '../constants/index.js';

export const formatCurrency = (n) => {
  if (!n) return "₹0";
  if (n >= 10000000) return `₹${(n/10000000).toFixed(2)} Cr`;
  if (n >= 100000)   return `₹${(n/100000).toFixed(2)}L`;
  if (n >= 1000)     return `₹${(n/1000).toFixed(0)}K`;
  return `₹${n.toLocaleString("en-IN")}`;
};

export const fmtNum = (n) => (n||0).toLocaleString("en-IN");

export const getStatus = (s) =>
  STATUS_STYLE[(s||"").toLowerCase()] ||
  { bg:"#f1f5f9", color:"#475569", dot:"#94a3b8", border:"#e2e8f0" };

export const tlFuel = (f, tl) => ({'Petrol':tl('petrol'),'Diesel':tl('diesel'),'CNG':tl('cng'),'Petrol+CNG':tl('petrolCng'),'Electric':tl('electric'),'Hybrid':tl('hybrid')}[f] || f);
export const tlRC   = (r, tl) => ({'Original':tl('rcOriginal'),'Lost':tl('rcLost'),'Photocopy':tl('rcPhotocopy')}[r] || r);
export const tlSt   = (s, tl) => ({'For Sale':tl('forSale'),'Upcoming':tl('upcoming'),'Bulk Deals':tl('bulkDeals'),'Total Loss':tl('totalLoss'),'Not in Running Condition':tl('notRunning'),'Blacklisted':tl('blacklisted'),'Disputed':tl('disputed')}[s] || s);
