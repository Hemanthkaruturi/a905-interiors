// Proves that the standardized lines still add up to each vendor's own printed total.
global.window={}; require("./data.js"); const D=window.DATA; let bad=0;
const sum={}; for(const i of D.items) for(const [v,c] of Object.entries(i.v)) for(const l of c.lines||[]) sum[v]=(sum[v]||0)+l[1];
for(const e of D.extras) sum[e.v]=(sum[e.v]||0)+e.amt;
for(const [k,v] of Object.entries(D.vendors)){sum[k]-=v.discount||0; const ok=Math.abs(sum[k]-v.total)<=5; // DLIFE rounds each line, so allow a few rupees
   if(!ok)bad=1; console.log(k,"mapped",sum[k],"printed",v.total,ok?"OK":"DIFFERENCE "+(sum[k]-v.total));}
process.exit(bad);
