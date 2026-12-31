"use strict";
const D=window.DATA, V=D.vendors, $=s=>document.querySelector(s), KEY="a905-compare";
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const inr=n=>"₹"+Math.round(n).toLocaleString("en-IN");
const lakh=n=>"₹"+(n/1e5).toFixed(2)+" lakh";
const LABEL={full:"Priced",partial:"Partly covered",missing:"Not in quote",included:"Included",bundled:"Priced with another item",unclear:"Not stated"};
let S={fill:"avg",room:"living",img:0,off:[],only:false,edits:{},done:{},ans:{},ask:"dlife",est:"on"};
try{S={...S,...JSON.parse(localStorage.getItem(KEY)||"{}")}}catch{}
const keep=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch{toast("This browser is not saving changes")}};
const save=()=>{keep();changed()}; // changed() is in sync.js
const FULL=Object.keys(V);

/* ---- calculation ---- */
// Every amount shown is the final price: GST is added for vendors who charge it on top.
const gst=v=>1+(V[v].gst||0);
function cell(it,v){
  const c=it.v[v]; if(!c) return null;
  const k=it.id+"|"+v, s=S.edits[k], e=s&&D.ignore[k]===s.amt?null:s, lines=c.lines||[];
  const base={s:c.s,note:c.note,bundle:c.bundle,add:c.add,lines,amt:lines.reduce((a,l)=>a+l[1],0)};
  // Rate only from lines that have an area, so lump-sum fittings do not distort it
  const m=lines.filter(l=>l[2]!=null); base.sft=m.reduce((a,l)=>a+l[2],0); base.rate=base.sft?m.reduce((a,l)=>a+l[1],0)/base.sft:0;
  if(e){base.edited=true;base.add=false;base.low=!e.inc&&e.s==="full"&&e.amt<base.amt*.75?base.amt:0;base.s=e.s;if(!e.inc)base.amt=e.amt;base.note=e.note||base.note;if(!e.inc){base.sft=e.sft||0;base.rate=e.sft?e.amt/e.sft:0;}}
  base.raw=base.amt;base.amt*=gst(v);base.rate*=gst(v);
  return base;
}
// The middle price, so one very high or very low quote does not pull the estimate
const median=p=>{const s=[...p].sort((a,b)=>a-b),m=s.length>>1;return s.length%2?s[m]:(s[m-1]+s[m])/2};
const estOn=()=>S.est!=="off";
function benchmark(it,mode=S.fill){
  const p=Object.keys(V).map(v=>cell(it,v)).filter(c=>c&&c.s==="full"&&!c.bundle&&c.amt>0).map(c=>c.amt);
  if(!p.length) return 0;
  return mode==="low"?Math.min(...p):mode==="high"?Math.max(...p):median(p);
}
function gap(it,v,mode){
  if(!mode&&!estOn()) return 0;   // estimates switched off
  const c=cell(it,v); if(!c) return 0;
  if(c.s==="partial"&&c.add) return it.add[mode||S.fill];
  if(c.s==="missing") return benchmark(it,mode);
  if(c.s==="partial") return Math.max(0,benchmark(it,mode)-c.amt);
  return 0;
}
function totals(v,mode){
  let q=0,g=0,raw=0,miss=0,part=0;
  for(const it of D.items){const c=cell(it,v); if(!c) continue; q+=c.amt; raw+=c.raw; g+=gap(it,v,mode); if(c.s==="missing")miss++; if(c.s==="partial")part++;}
  const er=D.extras.filter(e=>e.v===v).reduce((a,e)=>a+e.amt,0), ex=er*gst(v), dis=V[v].discount||0;
  q-=dis*gst(v); // a discount on the whole bill, not on any one item
  return {q,g,ex,dis,before:raw+er,gst:q+ex-(raw+er-dis),printed:q+ex,t:q+g,miss,part};
}
const active=()=>Object.keys(V).filter(v=>!S.off.includes(v));

/* ---- shared pieces ---- */
const seg=(label,key,opts)=>`<span class="seg">${label}<div role="group" aria-label="${label}">${opts.map(([v,t])=>`<button data-set="${key}" data-val="${v}" aria-pressed="${String(S[key])===v}">${t}</button>`).join("")}</div></span>`;
const settings=()=>seg("Estimates for missing work","est",[["on","On"],["off","Off"]])+(estOn()?seg("Fill missing items with","fill",[["low","Lowest price"],["avg","Typical price"],["high","Highest price"]]):"")+`<span class="check">All prices include GST</span>`;
/* the vendor filter in the header, used by every page */
const NONE=`<h1>No vendor selected</h1><p class="lead">Choose at least one under Vendors at the top of the page.</p>`;
$("#sync").insertAdjacentHTML("beforebegin",`<details id="pick"><summary></summary><div class="panel"></div></details>`);
$("#pick .panel").innerHTML=FULL.map(v=>`<label class="check"><input type="checkbox" data-vendor="${v}"> ${esc(V[v].name)}</label>`).join("")+`<div class="acts"><button class="btn" data-pick="all">Select all</button><button class="btn" data-pick="none">Clear all</button></div>`;
function showPick(){
  const n=active().length;
  $("#pick summary").textContent=`Vendors: ${n===FULL.length?"all "+n:n+" of "+FULL.length}`;
  $("#pick").classList.toggle("some",n<FULL.length);
  document.querySelectorAll("#pick input").forEach(x=>x.checked=!S.off.includes(x.dataset.vendor));
}
const names=l=>l.length>1?l.slice(0,-1).join(", ")+" and "+l.at(-1):l[0]||"";
function head(vs,sub){return `<div class="row vh"><div class="nm"><b>Compare</b><small>${sub}</small></div>${vs.map(v=>`<div><b>${esc(V[v].short)}</b><small>${esc(V[v].core)}</small></div>`).join("")}</div>`}

/* ---- pages ---- */
function estTable(){
  const rows=D.items.flatMap(i=>[true,false].map(add=>{const who=active().filter(v=>gap(i,v)>0&&!!cell(i,v).add===add); if(!who.length) return "";
    const ad=add?who:[], n=FULL.filter(v=>{const c=cell(i,v);return c.s==="full"&&!c.bundle&&c.amt>0}).length, m=x=>inr(ad.length?i.add[x]:benchmark(i,x));
    return `<tr><th scope="row">${esc(i.name)}${ad.length?", "+esc(i.add.why):""}, ${esc(roomName(i.room).split(":")[0].toLowerCase())}</th><td>${m("avg")}</td><td>${m("low")} to ${m("high")}</td><td>${ad.length?i.add.n:n}</td><td>${who.map(v=>`${esc(V[v].short)} ${inr(gap(i,v))}`).join(", ")}</td></tr>`})).join("");
  return `<section><h2>Where the estimates come from</h2><p class="sub">The typical price is the middle one, so a single very high or low quote does not pull it. A partly covered item gets only the difference. Nothing is added where another line in the quote probably covers the work. The fewer the prices, the weaker the estimate.${active().length<FULL.length?` Prices from all ${FULL.length} vendors are used, including the ones you have hidden, so hiding a vendor does not change anyone’s total.`:""}</p>
  <details><summary>See every estimate</summary><div class="scroll"><table class="plain fit est-t"><thead><tr><th scope="col">Missing work</th><th scope="col">Typical price</th><th scope="col">Lowest to highest</th><th scope="col">Prices used</th><th scope="col">Added now for</th></tr></thead><tbody>${rows}</tbody></table></div></details></section>`;
}
const extrasOf=v=>D.extras.filter(e=>e.v===v), fullQuote=v=>V[v].total*gst(v);   // the vendor's own printed total, with GST
function extrasTable(vs){
  const ks=D.extraKinds.map(k=>({...k,by:vs.map(v=>({v,l:extrasOf(v).filter(e=>e.k===k.k)})).filter(x=>x.l.length)})).filter(k=>k.by.length); if(!ks.length) return "";
  return `<section><h2>Extras each vendor quotes</h2><p class="sub">Only some vendors quote these, so they stay out of the comparison above. Use this list to compare the same extra across vendors, and to see what you would still have to buy. Prices include GST.</p>
  <div class="scroll"><table class="plain fit extras"><thead><tr><th scope="col">Extra</th><th scope="col">Who quotes it, and for how much</th><th scope="col">Not quoted by</th></tr></thead><tbody>${ks.map(k=>{const no=vs.filter(v=>!k.by.some(x=>x.v===v)&&!(k.note||"").includes(V[v].short));
   return `<tr><th scope="row">${esc(k.name)}${k.note?`<small>${esc(k.note)}</small>`:""}</th><td><div class="whos">${k.by.map(x=>({...x,amt:x.l.reduce((a,e)=>a+e.amt,0)*gst(x.v)})).sort((a,b)=>a.amt-b.amt).map(x=>`<span class="who"><b>${esc(V[x.v].short)} ${inr(x.amt)}</b><small>${esc(x.l.map(e=>e.text).join("; "))}${x.l[0].sft?`, ${inr(x.amt/x.l[0].sft)}/sq ft`:""}</small></span>`).join("")}</div></td><td>${no.length===0?"–":no.length>5?no.length+" vendors":esc(names(no.map(v=>V[v].short)))}</td></tr>`}).join("")}</tbody></table></div></section>`;
}
function pageTotals(){
  const vs=active(), has=v=>vs.includes(v); if(!vs.length) return NONE;
  const r=vs.map(v=>({v,...totals(v)})), byQ=[...r].sort((a,b)=>a.printed-b.printed), byT=[...r].sort((a,b)=>a.t-b.t);
  const cheapQ=byQ[0], cheapT=byT[0], worstT=byT.at(-1), max=worstT.t;
  const t0=byT[0],t1=byT[1],on=estOn(), near=byT.filter(x=>x.t<t0.t*1.03).map(x=>V[x.v].short), close=near.length>1;
  const h=!t1?`${V[t0.v].short}: ${lakh(t0.t)} ${on?"for the same work":"as quoted"}`
    :!on?`${V[t0.v].short} has the lowest quote, before adding what vendors left out`
    :close?`${names(near)} are too close to call for the same work`
    :cheapQ.v===cheapT.v?`${V[cheapT.v].short} is cheapest, even after adding what they left out`
    :cheapQ.v===worstT.v?`${V[cheapQ.v].short} has the lowest quote, but costs the most once the missing work is added`
    :`${V[cheapQ.v].short} has the lowest quote, but ${V[cheapT.v].short} costs less for the same work`;
  const low=Object.fromEntries(vs.map(v=>[v,[totals(v,"low").t,totals(v,"high").t]]));
  const ranks=["low","avg","high"].map(m=>vs.map(v=>[v,totals(v,m).t]).sort((a,b)=>a[1]-b[1])[0][0]);
  const steady=ranks.every(x=>x===ranks[0]);
  const rate=(id,v)=>{const c=cell(D.items.find(i=>i.id===id),v);return c&&c.rate&&c.s!=="bundled"?inr(c.rate)+(c.bundle?"*":""):"–"};
  const odd=D.items.flatMap(i=>vs.map(v=>({i,v,c:cell(i,v)}))).filter(x=>x.c&&x.c.low);
  const glass=["elevated","greenview","infinite","decor","nipun","faithwood"].filter(has), noGlass=vs.filter(v=>cell(D.items.find(i=>i.id==="mward"),v).add);
  return `<h1>${h}</h1>
  <p class="lead">Each vendor priced a different list. ${vs.length===1?`Here ${esc(V[vs[0]].short)} is`:`Here ${vs.length===FULL.length?"all ":""}${vs.length} vendors are`} measured against the same ${D.items.length} items from your designs. ${on?"Missing items are filled with what other vendors charge.":"Estimates are off, so vendors are ranked only on prices they gave. A low total can simply mean more work was left out, so check the missing count."}</p>
  <div class="controls">${settings()}</div>
  ${odd.map(x=>`<p class="warn"><b>Check this entry:</b> ${esc(V[x.v].name)}, ${esc(x.i.name.toLowerCase())} (${esc(roomName(x.i.room).toLowerCase())}). You entered ${inr(x.c.amt)}, but their quote says ${inr(x.c.low*gst(x.v))}. The total uses your entry, so it may be ${inr(x.c.low*gst(x.v)-x.c.amt)} too low. <button class="btn" data-item="${x.i.id}" data-v="${x.v}">Open this price</button></p>`).join("")}
  <div class="bars">${byT.map(x=>`<div class="bar"><div><b>${esc(V[x.v].name)}</b><small>${x.miss} missing, ${x.part} partly covered</small></div>
    <div class="track" role="img" aria-label="Quoted ${inr(x.q)}${on?`, estimated for gaps ${inr(x.g)}`:""}"><i class="q" style="width:${x.q/max*100}%" title="Quoted for this scope: ${inr(x.q)}"></i>${x.g>0?`<i class="g" style="width:${x.g/max*100}%" title="Estimate for gaps: ${inr(x.g)}"></i>`:""}</div>
    <div class="tot">${lakh(x.t)}</div>
    <div class="full"><span>Full quote <b>${lakh(fullQuote(x.v))}</b></span>${x.ex?`<details data-extra="${x.v}"><summary>includes ${inr(x.ex)} of extras</summary><ul>${extrasOf(x.v).sort((a,b)=>b.amt-a.amt).map(e=>`<li><span>${esc(e.text)}</span><span>${inr(e.amt*gst(x.v))}</span></li>`).join("")}</ul></details>`:`<span>no extras</span>`}</div></div>`).join("")}
    <div class="key"><span><i class="q"></i>Quoted by the vendor</span>${on?`<span><i class="g"></i>Estimate for work they left out</span>`:""}<span>The bar and the large price cover the same work for every vendor. The full quote is what the vendor asks for everything, including extras.</span></div></div>
  <div class="scroll"><table class="plain fit"><thead><tr><th scope="col">How the total is built</th>${vs.map(v=>`<th scope="col">${esc(V[v].name)}</th>`).join("")}</tr></thead><tbody>
   ${[["Total of their quoted items","before",1],...(has("dlife")?[["Less special discount on the whole bill","dis",-1],["Add 18% GST, only DLIFE charges it extra","gst",1]]:[]),["Less extras, listed below","ex",-1],...(on?[["Add estimate for missing work","g",1]]:[])].map(([t,k,sg])=>`<tr><th scope="row">${t}</th>${vs.map(v=>`<td>${sg<0&&totals(v)[k]?"− ":""}${inr(totals(v)[k])}</td>`).join("")}</tr>`).join("")}
   <tr class="sum"><th scope="row">${on?"Cost for the same work":"Quoted for this comparison"}</th>${vs.map(v=>`<td>${inr(totals(v).t)}</td>`).join("")}</tr>
   ${on?`<tr><th scope="row">Range, if gaps cost the lowest or highest price</th>${vs.map(v=>`<td>${lakh(low[v][0])} to ${lakh(low[v][1])}</td>`).join("")}</tr>`:""}</tbody></table></div>
  <p class="sub"><b>Read these totals as a guide, not a final price.</b> Each vendor used their own sizes and materials. ${noGlass.length?`${names(noGlass.map(v=>V[v].short))} ${noGlass.length>1?"do":"does"} not quote sliding glass doors for the master wardrobe${on?", so an estimate is added":""}. `:""}${has("william")?"William also charges extra for a handleless kitchen. ":""}${has("oriva")?"Oriva says glass comes where the design shows it, but not that the wardrobe doors slide. ":""}${has("classic")?"Classic names Aristo, but may charge it as an extra. ":""}${has("dlife")?"DLIFE’s ₹30,000 discount (before GST) is counted here, but not in the room by room prices. ":""}${t1?`${V[t0.v].short} is ${lakh(t1.t-t0.t)} below ${V[t1.v].short}. `:""}${has("faithwood")?"Faithwood’s quote says 18% GST is extra. It is treated as included here, like your other local vendors, so confirm it. ":""}${has("elevated")?"Elevated prices mostly veneer, while the others mostly price laminate.":""}</p><p class="sub">${!on||!t1?"":steady?`${V[ranks[0]].short} stays cheapest whichever way the gaps are filled. `:"The cheapest vendor changes depending on how the gaps are filled, so treat the ranking as open until the vendors reply. "}${has("dlife")?"DLIFE’s printed total is ₹3 higher than its lines because of rounding.":""}</p>

  ${extrasTable(vs)}
  ${on?estTable():""}
  <section><h2>Price for the same size</h2><p class="sub">Rate per sq ft of front area, including GST. This is the fairest check on price, because it ignores who measured more. ${has("dlife")?"DLIFE includes delivery in its rates. ":""}${has("greenview")?"*Greenview’s kitchen rate also covers the loft, drawers and fittings. ":""}${has("classic")?"*Classic’s crockery rate also covers the pooja unit. ":""}${has("faithwood")?"*Faithwood’s kitchen base rate probably covers the tall unit and counter, and its wall rate covers the loft. ":""}${glass.length?`Master wardrobe rates include glass or sliding doors for ${names(glass.map(v=>V[v].short))}.`:""}</p>
  <div class="scroll"><table class="plain fit"><thead><tr><th scope="col">Item</th>${vs.map(v=>`<th scope="col">${esc(V[v].short)}</th>`).join("")}</tr></thead><tbody>
  ${["mward","gward","kbase","kwall","ktall","crockery"].map(id=>`<tr><th scope="row">${esc(D.items.find(i=>i.id===id).name)}, ${id[0]==="m"?"master":id[0]==="g"?"guest":id==="crockery"?"dining":"kitchen"}</th>${vs.map(v=>`<td>${rate(id,v)}</td>`).join("")}</tr>`).join("")}</tbody></table></div></section>

  <section><h2>What stands out in each quote</h2><div class="finds">
   <div ${has("dlife")?"":"hidden"}><h3>DLIFE Interiors</h3><ul><li>The only vendor adding 18% GST on top. That is ${inr(totals("dlife").gst)} on their quote.</li><li>Highest rate per sq ft, yet most rooms use fibreboard. The others quote plywood.</li><li>Leaves out the Murphy bed, office storage, wiring and most panelling. Wall painting also looks excluded.</li><li>Detailed written warranty and named German hardware.</li><li>The 31 December revision adds both beds back, without storage, for ₹1,09,542 before GST. It drops the pantry cabinet, granite and curtains. The rates did not change, and it is valid only until 31 December.</li><li>All but ₹20,000 is due before installation, and nothing is refundable.</li></ul></div>
   <div ${has("elevated")?"":"hidden"}><h3>Elevated Interio</h3><ul><li>Made your designs, and leaves out the least. The only one clearly quoting real wood veneer.</li><li>Many lump sums, and “veneer / laminate” is not settled for several items.</li><li>Price includes GST, but their written terms still say 18% extra on bank payments. Get that line corrected.</li></ul></div>
   <div ${has("william")?"":"hidden"}><h3>William Designs</h3><ul><li>The 29 December revision cuts ₹100 per sq ft from cabinets, ₹61,700 in all. Sizes and scope did not change.</li><li>Clear board details, but shutters are mostly 16 mm. The finish now says “2 mm veneer sheets” under laminates, so ask which one you get.</li><li>Three billed areas do not match their written sizes. At those sizes you would pay about ₹4.1 lakh more.</li><li>No pooja, wash basin or master TV unit is listed.</li><li>Terms let them add unlisted items to the final bill, and do not allow re-measurement.</li></ul></div>
   <div ${has("greenview")?"":"hidden"}><h3>Greenview Interiors</h3><ul><li>Best board on paper (19 mm Gurjan marine ply) and Hettich fittings, at some of the lowest rates. Verify the board on site.</li><li>Laminate, not veneer. Part of the saving over Elevated comes from this.</li><li>The price may move 5 to 10% after measurement, up to about ₹1.6 lakh more.</li><li>No timeline or workmanship warranty in writing.</li><li>Counts the 27 December revision plus the 25 December miscellaneous works. The older 15 and 18 December versions are left out.</li></ul></div>
   <div ${has("naisthika")?"":"hidden"}><h3>Naisthika Interiors</h3><ul><li>Price includes GST as you negotiated, but their terms still say it does not. Get that line corrected.</li><li>Beds come with side tables and cushioned headboards, and kitchen fittings are clearly counted.</li><li>Leaves out the TV wall panelling and both arches. The master wardrobe has laminate doors, not sliding glass.</li><li>The only quote with a 45-day timeline, but it is called tentative, and 95% is due before the finishes arrive.</li></ul></div>
   <div ${has("infinite")?"":"hidden"}><h3>Infinite Interiors</h3><ul><li>A detailed price list, with glass doors on the master wardrobe.</li><li>Leaves out both beds, painting, the wash basin unit, transport and cleaning. Those gaps make the printed total look low.</li><li>₹75,000 of “glass work” has no list of what it covers.</li><li>Priced from the floor plan, not your designs. GST is included but not written in the quote.</li></ul></div>
   <div ${has("decor")?"":"hidden"}><h3>Decor Space Interio</h3><ul><li>Good materials on paper: Gurjan 710 ply, Hettich hinges and channels, Virgo laminate and an acrylic kitchen.</li><li>Sliding glass doors on the master wardrobe and a Murphy bed are priced, as in your design.</li><li>The 30 December revision adds painting (₹55,000), a balcony PVC ceiling (₹35,400) and 7 more lights (₹5,950). Nothing else changed.</li><li>The written quote still leaves out the kitchen tall unit, transport and bedside drawers. Get everything they promised on the call added to it.</li><li>The final price comes only after the wood work is done, and more lights are billed after completion. Fix both in writing first.</li><li>Sent as a “Tax Invoice” with 0% GST, and both versions carry the same number and date. Ask for a proper quotation, with GST included in writing.</li></ul></div>
   <div ${has("oriva")?"":"hidden"}><h3>Oriva Living</h3><ul><li>One flat rate of ₹1,250 per sq ft for all woodwork, with 18 mm Gurjan 710 ply and Hettich hardware.</li><li>Fairest payment stages: 10% is held until the work is finished and defects are fixed.</li><li>Leaves out the pooja unit, kitchen loft and master TV unit. Kitchen fittings have no list or price, and lights are not mentioned.</li><li>Some areas look large, such as 95 sq ft for the master bed panel and 60 sq ft for an office wall panel. Those two cost ₹1,93,750.</li><li>No date, contact, warranty or timeline. All quantities are provisional, and GST is left open.</li></ul></div>
   <div ${has("nipun")?"":"hidden"}><h3>Nipun Interiors</h3><ul><li>A wide scope at a low price: Murphy bed, sinks, side tables and a clear list of kitchen fittings.</li><li>The 31 December revision costs ₹1,40,200 more. It adds Aristo sliding glass doors, Hettich channels, the wash area arch, Apcolite paint, a PVC ceiling and a mesh door.</li><li>Two painting lines both include 2 coats of paint, so you may be paying ₹29,000 twice.</li><li>Main door panelling is only 24 sq ft, and the ceiling is plain.</li><li>Gives 12 months on workmanship and 10 years on products. No timeline, and GST is not mentioned.</li></ul></div>
   <div ${has("classic")?"":"hidden"}><h3>Classic Interio</h3><ul><li>The highest printed total. Kitchen areas, the 4 ft loft and the 15 ft office wardrobe are larger than the others bill, and electrical is ₹2,50,000.</li><li>Contradicts itself on materials: Century 710 ply and Hafele hardware on one page, own-brand IS 303 ply and extra cost for Hafele on another.</li><li>Leaves out the shoe rack, breakfast counter, kitchen tall unit, both arches and master side tables.</li><li>All the money is due by 90% of the work, and the 15% booking amount is not refundable.</li><li>Offers a 10-year warranty with 5 years of free service. Called a tentative estimate, with no timeline.</li></ul></div>
   <div ${has("faithwood")?"":"hidden"}><h3>Faithwood Interiors</h3><ul><li>The quote says 18% GST is extra, which would add about ₹4.5 lakh. The totals here treat it as included, so settle this first.</li><li>The clearest quantities for lights, painting and Hettich kitchen fittings.</li><li>High rates for thinner board: hinged wardrobes are ₹1,850 per sq ft in 16 mm plywood, and brands are “or any equivalent”.</li><li>Beds come with side units, panelling and cushioned headboards. Sliding Aristo doors are priced.</li><li>The kitchen tall unit, breakfast counter and Murphy bed itself are not listed. They may be inside other lines.</li><li>Called tentative. The final bill follows the actual work, and 95% is due once material reaches the site.</li></ul></div>
  </div></section>
  <section><h2>Budget separately for these</h2><p class="sub">They appear in your designs or are needed to move in, but are not in the totals above.</p><ul class="unq">${D.unquoted.map(u=>`<li>${esc(u)}</li>`).join("")}</ul></section>`;
}

function cellHtml(it,v){
  const c=cell(it,v); if(!c) return `<div class="cell" data-n="${esc(V[v].short)}"><small>Not quoted</small></div>`;
  const g=gap(it,v), show=c.amt>0;
  return `<button class="cell" data-n="${esc(V[v].short)}" data-item="${it.id}" data-v="${v}" aria-label="${esc(it.name)}, ${esc(V[v].short)}: open details"><div>
   ${show?`<span class="amt">${inr(c.amt)}</span>${c.rate?`<span class="rate">${inr(c.rate)}/sq ft</span>`:""} `:""}${c.s!=="full"?`<span class="tag t-${c.s}">${LABEL[c.s]}</span>`:""}${c.bundle?`<span class="tag t-included">Covers several items</span>`:""}${c.edited?` <span class="tag t-edited">Updated by you</span>`:""}
   ${g>0?`<span class="est">+ ${inr(g)} estimate</span>`:""}${c.sft?`<small>${Math.round(c.sft*10)/10} sq ft billed</small>`:""}${c.note?`<small>${esc(c.note)}</small>`:""}</div></button>`;
}
function pageRooms(){
  const all=S.room==="all", room=D.rooms.find(r=>r.id===S.room)||D.rooms[1], rooms=all?D.rooms:[room];
  const vs=active();
  let body="";
  for(const r of rooms){
    const its=D.items.filter(i=>i.room===r.id&&(!S.only||vs.some(v=>{const c=cell(i,v);return c&&(c.s==="missing"||c.s==="partial"||c.s==="unclear")})));
    if(!its.length) continue;
    body+=`${all?`<div class="sec"><h2>${esc(r.name)}</h2></div>`:""}${its.map(i=>`<div class="row"><div class="nm"><strong>${esc(i.name)}</strong><small>${esc(i.design)}</small></div>${vs.map(v=>cellHtml(i,v)).join("")}</div>`).join("")}
    <div class="row tot-row"><div class="nm">${S.only?"Total of items shown":"Total"}, ${estOn()?"with estimates":"as quoted"}</div>${vs.map(v=>{let q=0,g=0;its.forEach(i=>{const c=cell(i,v);if(c){q+=c.amt;g+=gap(i,v)}});return `<div data-n="${esc(V[v].short)}">${its.some(i=>i.v[v])?inr((q+g)):"–"}${g>0?`<small class="est" style="font-weight:400">${inr(q)} quoted</small>`:""}</div>`}).join("")}</div>`;
  }
  const img=room.imgs[S.img]||room.imgs[0];
  return `<h1>${all?"All rooms":esc(room.name)}</h1>
  <div class="roomtop"><div><div class="plan"><img src="img/plan.png" alt="Floor plan of the flat">${D.rooms.filter(r=>r.box).map(r=>`<button class="${r.id}" data-room="${r.id}" aria-pressed="${!all&&r.id===room.id}" aria-label="${esc(r.name)}" title="${esc(r.name)}" style="left:${r.box[0]}%;top:${r.box[1]}%;width:${r.box[2]}%;height:${r.box[3]}%">${r.id==="foyer"?"Entrance":""}</button>`).join("")}</div><p class="sub">Select a room on the plan.</p></div>
  <div>${!all&&img?`<a href="img/${img}.jpg" target="_blank" title="Open full size"><img class="big" src="img/${img}.jpg" alt="Design view of ${esc(room.name.toLowerCase())}"></a><div class="thumbs">${room.imgs.length>1?room.imgs.map((n,i)=>`<button data-img="${i}" aria-pressed="${n===img}" aria-label="View ${i+1}"><img src="img/${n}.jpg" alt="" loading="lazy"></button>`).join(""):""}</div>`:`<h2>${all?"Every item, side by side":"Work that covers the full flat"}</h2><p class="sub">${all?"Pick a room to see its design views.":"Ceiling, wiring, lights, paint, transport and cleaning."}</p>`}</div></div>
  <div class="chips">${D.rooms.map(r=>`<button data-room="${r.id}" aria-pressed="${!all&&r.id===room.id}">${esc(r.name)}</button>`).join("")}<button data-room="all" aria-pressed="${all}">All rooms</button></div>
  <div class="controls"><label class="check"><input type="checkbox" data-toggle="only" ${S.only?"checked":""}> Show only gaps</label></div><div class="controls" style="margin-top:0">${settings()}</div>
  ${vs.length?`<div class="cmp${vs.length>4?" many":""}" style="--n:${vs.length};--c:${Math.min(vs.length,6)}">${head(vs,"Select a price to see the original lines or enter a new one")}${body||`<div class="sec"><p>No gaps in this room. Turn off “Show only gaps” to see its items.</p></div>`}</div>`:`<p class="lead">No vendor selected. Choose at least one under Vendors at the top of the page.</p>`}`;
}

const MARK={good:["✓","Clear"],ask:["?","Ask"],risk:["!","Watch out"],none:["",""]};
function pageSpecs(){
  const vs=active(); const n=(v,r)=>D.specs.flatMap(g=>g.rows).filter(x=>x.v[v][0]===r).length;
  return `<h1>Materials and terms, side by side</h1><p class="lead">What is written in each quotation. GST follows what you confirmed, and answers you enter under What to ask appear in green.</p>
  ${vs.length?`<div class="cmp${vs.length>4?" many":""}" style="--n:${vs.length};--c:${Math.min(vs.length,6)}">${head(vs,"✓ clear &nbsp; ? ask the vendor &nbsp; ! watch out")}
  <div class="row tot-row"><div class="nm">Summary</div>${vs.map(v=>`<div data-n="${esc(V[v].short)}">${n(v,"good")} clear, ${n(v,"ask")} to ask, ${n(v,"risk")} to watch</div>`).join("")}</div>
  ${D.specs.map(g=>`<div class="sec"><h2>${esc(g.group)}</h2></div>${g.rows.map(r=>`<div class="row"><div class="nm"><strong>${esc(r.name)}</strong>${r.help?`<small>${esc(r.help)}</small>`:""}</div>${vs.map(v=>{const [k,t]=r.v[v];const got=(r.m||[]).map(id=>MATS.find(m=>m.id===id)).filter(m=>answer(m.id,v)); const k2=k==="ask"&&got.length?"good":k; return `<div class="r-${k2}" data-n="${esc(V[v].short)}">${MARK[k2][0]?`<span class="mk" role="img" aria-label="${MARK[k2][1]}">${MARK[k2][0]}</span>`:""}${esc(t)}${got.map(m=>`<span class="told"><b>${esc(m.label)}:</b> ${esc(answer(m.id,v))}</span>`).join("")}</div>`}).join("")}</div>`).join("")}`).join("")}
  <div class="sec"><h2>Other materials</h2></div>${MATS.filter(m=>!D.specs.some(g=>g.rows.some(r=>r.m&&r.m.includes(m.id)))).map(m=>`<div class="row"><div class="nm"><strong>${esc(m.label)}</strong></div>${vs.map(v=>{const [t,q]=known(m,v),a=answer(m.id,v),k=a||!q?"good":"ask";return `<div class="r-${k}" data-n="${esc(V[v].short)}"><span class="mk" role="img" aria-label="${MARK[k][1]}">${MARK[k][0]}</span>${esc(m.v[v]?t:a?"":"Not stated")}${a?`<span class="told"><b>They said:</b> ${esc(a)}</span>`:""}</div>`}).join("")}</div>`).join("")}</div>`:`<p class="lead">No vendor selected. Choose at least one under Vendors at the top of the page.</p>`}`;
}

const MATS=D.materials.flatMap(g=>g.rows);
const known=(m,v)=>m.v[v]||["Not stated in the quote",1];
const answer=(id,v)=>S.ans[v+"|"+id]||"";
const toConfirm=v=>MATS.filter(m=>known(m,v)[1]&&!answer(m.id,v));
const asked=(it,v)=>["missing","partial","unclear"].includes(it.v[v].s);   // vendor's own quote has a gap here
const priceLeft=v=>D.items.filter(i=>asked(i,v)&&!S.edits[i.id+"|"+v]);
const askQs=v=>[...D.questions[v].map(q=>[q[0],q[1],q[2]]),...D.questions.all.map(q=>[q,"",3])];
const qLeft=v=>askQs(v).filter(q=>!S.done[v+"|"+q[0]]);
function askCounts(v){return {p:priceLeft(v).length,m:toConfirm(v).length,q:qLeft(v).length,t:lakh(totals(v).t)}}
function pageAsk(){
  if(!active().length) return NONE;
  const v=S.ask, n=askCounts(v), g=V[v].gst;
  const li=q=>`<li><label><input type="checkbox" data-done="${esc(v+"|"+q[0])}" ${S.done[v+"|"+q[0]]?"checked":""}><span>${esc(q[0])}${q[1]?`<small>${esc(q[1])}</small>`:""}</span></label></li>`;
  const list=k=>`<ul class="qs">${askQs(v).filter(q=>q[2]===k).map(li).join("")}</ul>`;
  const rows=D.items.filter(i=>asked(i,v));
  const price=it=>{const o=it.v[v],k=it.id+"|"+v,e=S.edits[k],raw=(o.lines||[]).reduce((a,l)=>a+l[1],0),inc=!!e&&(e.inc||e.s==="included");
    return `<div class="fill"><div><strong>${esc(it.name)}</strong><small>${esc(roomName(it.room).split(":")[0])}. ${esc(it.design)}</small><small class="was">${o.s==="partial"?`Quoted ${inr(raw)} for part of this. Enter the price for all of it.`:o.s==="unclear"?"Quote does not say if this is covered.":"Not in their quote."}</small></div>
    <div class="fin"><label><span class="vis">Price for ${esc(it.name)}</span><span class="rs">₹</span><input type="number" min="0" step="1" inputmode="numeric" placeholder="Enter price" data-price="${k}" value="${e&&!inc&&e.amt?e.amt:""}" ${inc?"disabled":""}></label><label class="check"><input type="checkbox" data-inc="${k}" ${inc?"checked":""}> Included, no extra cost</label></div></div>`};
  const mat=m=>{const [t,q]=known(m,v),id="m-"+m.id;return `<div class="fill"><div><label for="${id}"><strong>${esc(m.q)}</strong></label><small class="${q?"was":"ok"}">${m.v[v]?"Quote says: ":""}${esc(t)}</small></div><div class="fin"><input type="text" id="${id}" maxlength="300" placeholder="${q?"Enter their answer":"Clear. Add a note if it changes"}" data-ans="${v}|${m.id}" value="${esc(answer(m.id,v))}"></div></div>`};
  return `<h1>What to ask each vendor</h1><p class="lead">Fill this in while you talk to them. Prices go into the totals, and material answers appear under Materials and terms.</p>
  <div class="chips">${active().map(k=>`<button data-ask="${k}" aria-pressed="${k===v}">${esc(V[k].name)}</button>`).join("")}</div>
  <div class="askgrid"><div>
   <h2>Prices to get</h2><p class="sub">${g?"Enter prices before GST. The app adds 18% for DLIFE.":"Enter the final price, including GST."} ${estOn()?"Until you enter one, the total uses an estimate from the other vendors, unless another line probably covers it.":"Estimates are off, so missing prices are not in the total."}</p>
   <div class="fills">${rows.map(price).join("")}</div>
   <h2>Materials to confirm</h2><p class="sub">Ask for brand, grade and thickness, not only “good quality”.</p>
   ${D.materials.map(gr=>`<h3 class="gh">${esc(gr.group)}</h3><div class="fills">${gr.rows.map(mat).join("")}</div>`).join("")}
   <h2>Questions that change the price</h2>${list(1)}
   <h2>Good to settle before signing</h2>${list(2)}
   <h2>Ask every vendor</h2>${list(3)}</div>
  <aside class="side"><h3>${esc(V[v].name)}</h3><p>${esc(V[v].contact)}</p>
   <dl id="counts"><dt>${estOn()?"Total for the same work":"Total as quoted"}</dt><dd data-c="t">${n.t}</dd><dt>Prices still needed</dt><dd data-c="p">${n.p}</dd><dt>Materials to confirm</dt><dd data-c="m">${n.m}</dd><dt>Questions open</dt><dd data-c="q">${n.q}</dd></dl>
   <hr><h3>Send as a message</h3><p>Only what is still open is included, and never another vendor’s price.</p>
   <button class="btn main" data-copy="all">Copy everything</button><button class="btn" data-copy="mat">Copy materials only</button><button class="btn" data-copy="price">Copy missing prices only</button>
   <hr><h3>Blank quote form</h3><p>All ${D.items.length} items, for every vendor to fill in the same way.</p><button class="btn" data-act="form">Download form (Excel CSV)</button>
   <hr><h3>Your entries</h3><p>${window.SHEET_URL?"They are saved in Google Sheets once this device has the passcode.":"They are saved only in this browser. Download a backup after your calls."}</p>${window.SHEET_URL?`<button class="btn" data-act="sync">Saving and passcode</button>`:""}<button class="btn" data-act="backup">Download backup</button><button class="btn" data-act="restore">Restore from backup</button><input type="file" id="restore" accept=".json,application/json" hidden><button class="btn" data-act="export">Download comparison (Excel CSV)</button>${Object.keys(S.edits).length?`<button class="btn" data-act="reset">Undo all price updates</button>`:""}</aside></div>`;
}
function refreshCounts(){const n=askCounts(S.ask);document.querySelectorAll("#counts [data-c]").forEach(e=>e.textContent=n[e.dataset.c])}

/* ---- dialog ---- */
function openCell(id,v){
  const it=D.items.find(i=>i.id===id), c=cell(it,v), orig=it.v[v], b=benchmark(it), g=gap(it,v);
  $("#dlg").innerHTML=`<div class="dh"><div><h2>${esc(it.name)}</h2><p class="sub">${esc(V[v].name)}</p></div><button class="btn" data-act="close">Close</button></div>
  <p><b>In your design:</b> ${esc(it.design)}</p>
  ${orig.lines?`<table class="plain"><thead><tr><th>In their quotation</th><th>Sq ft</th><th>Amount</th></tr></thead><tbody>${orig.lines.map(l=>`<tr><td>${esc(l[0])}</td><td>${l[2]||"–"}</td><td>${inr(l[1])}</td></tr>`).join("")}</tbody></table>`:`<p class="sub">No price for this in their quotation.</p>`}
  ${orig.note?`<p class="sub">${esc(orig.note)}</p>`:""}${g>0?`<p class="sub">Estimate added: ${inr(g)}${c.add?` for ${esc(it.add.why)}, from what other vendors charge`:`. Other vendors’ ${S.fill==="avg"?"typical price":S.fill==="low"?"lowest price":"highest price"} for this item is ${inr(b)}`}.</p>`:""}<p class="sub">Source: ${esc(V[v].file)}. ${V[v].gst?`Lines above are before GST. With 18% GST, this item is ${inr(c.amt)}.`:"Price includes GST."}</p>
  <form id="ed" data-item="${id}" data-v="${v}"><h3>Enter a revised price</h3><label>Coverage<select name="s">${Object.entries(LABEL).map(([k,t])=>`<option value="${k}" ${k===(c.s==="missing"&&!c.edited?"full":c.s)?"selected":""}>${t}</option>`).join("")}</select></label>
  <label>${V[v].gst?"Amount before GST, in rupees (18% is added for you)":"Final amount including GST, in rupees"}<input name="amt" type="number" min="0" step="1" value="${c.raw||""}"></label><label>Area in sq ft, if given<input name="sft" type="number" min="0" step="any" value="${c.sft?Math.round(c.sft*10)/10:""}"></label><label>Note<input name="note" maxlength="300" value="${c.edited?esc(S.edits[id+"|"+v].note):""}"></label>
  <div class="acts"><button class="btn main">Save price</button>${c.edited?`<button type="button" class="btn" data-act="undo" data-k="${id}|${v}">Go back to original quote</button>`:""}</div></form>`;
  $("#dlg").showModal();
}

/* ---- files ---- */
let tt; function toast(m){const t=$("#toast");t.textContent=m;t.classList.add("on");clearTimeout(tt);tt=setTimeout(()=>t.classList.remove("on"),2600)}
function csv(name,rows){
  const q=x=>{x=String(x??"");if(/^[=+@-]/.test(x)&&isNaN(x))x="'"+x;return `"${x.replace(/"/g,'""')}"`};
  const a=document.createElement("a");a.href=URL.createObjectURL(new Blob(["\ufeff"+rows.map(r=>r.map(q).join(",")).join("\r\n")],{type:"text/csv"}));a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000);toast("Downloaded "+name);
}
const roomName=id=>D.rooms.find(r=>r.id===id).name;
function formCsv(){
  const cols=["Room","Item","What the design shows","Included? (Yes / No)","Length ft","Height ft","Depth in","Billed sq ft","Rate per sq ft","Amount before GST","Body board: brand, grade, thickness","Shutter board: brand, grade, thickness","Back panel thickness","Outside finish: type, brand, sheet price","Inside finish","Hardware brand and quantity","Remarks"];
  const blank=n=>Array(n).fill(""), foot=["Total before GST","GST %","Total with GST","Working days to complete","Warranty on workmanship","Warranty on boards","Warranty on hardware","Payment stages","Price valid until","Items not included"];
  csv("A-905 standard quote form.csv",[["Flat A-905, Magna Solitaire: standard quotation form"],["Please fill in every row. Write No if an item is not included. Quote for the design views shared with you."],["Vendor name",""],["Date",""],[],cols,...D.items.map(i=>[roomName(i.room),i.name,i.design,...blank(14)]),[],...foot.map(f=>[f,""])]);
}
function exportCsv(){
  const vs=active();
  csv("A-905 vendor comparison.csv",[["Room","Item",...vs.flatMap(v=>["Coverage","Quoted","Sq ft","Estimate for gap"].map(x=>V[v].short+": "+x)),...vs.map(v=>V[v].short+": Note")],
   ...D.items.map(i=>[roomName(i.room),i.name,...vs.flatMap(v=>{const c=cell(i,v);return c?[LABEL[c.s],Math.round(c.amt),c.sft?Math.round(c.sft*10)/10:"",Math.round(gap(i,v))]:["Not quoted","","",""]}),...vs.map(v=>cell(i,v)?.note||"")]),[],["All amounts are final prices including GST."],...vs.filter(v=>V[v].discount).map(v=>[`${V[v].name} also takes ${inr(V[v].discount*gst(v))} off the whole bill. It is not in the item prices above.`]),[],["Materials","",...vs.map(v=>V[v].name)],...D.materials.flatMap(g=>g.rows.map(m=>[g.group,m.label,...vs.map(v=>answer(m.id,v)||(m.v[v]?m.v[v][0]:"Not stated"))]))]);
}
function message(kind="all"){
  const v=S.ask, parts=[]; let n=0; const num=a=>a.map(x=>`${++n}. ${x}`).join("\n");
  const pr=priceLeft(v), ms=toConfirm(v), qs=qLeft(v).sort((a,b)=>a[2]-b[2]);
  if(kind!=="mat"&&pr.length) parts.push(`*Please give a price for these, or confirm they are included:*\n`+num(pr.map(i=>`${i.name}, ${roomName(i.room).split(":")[0].toLowerCase()} (${i.design.charAt(0).toLowerCase()+i.design.slice(1)})${i.v[v].s==="partial"?": your quote covers only part of this":""}`)));
  if(kind!=="price"&&ms.length) parts.push(`*Materials: please give brand, grade and thickness:*\n`+num(ms.map(m=>m.q)));
  if(kind==="all"&&qs.length) parts.push(`*Other questions:*\n`+num(qs.map(q=>q[0])));
  return parts.length?`Hello, thank you for the quotation for Flat A-905, Magna Solitaire. To finalise, I need these details in writing.\n\n${parts.join("\n\n")}\n\nThank you.`:"";
}
async function copyMsg(kind){
  const m=message(kind); if(!m) return toast("Nothing is left to ask here");
  try{await navigator.clipboard.writeText(m)}catch{const t=document.createElement("textarea");t.value=m;document.body.append(t);t.select();document.execCommand("copy");t.remove()}
  toast("Message copied");
}
function backup(){
  const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([JSON.stringify({app:"a905",edits:S.edits,ans:S.ans,done:S.done},null,1)],{type:"application/json"}));a.download="A-905 my entries.json";a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000);toast("Backup downloaded");
}
// Keeps only well-formed entries, from a backup file or from the Google Sheet
function clean(b){
  const okKey=k=>{const [i,v]=k.split("|");return Object.hasOwn(V,v)&&D.items.some(x=>x.id===i&&x.v[v])}, of=o=>Object.entries(o||{});
  return {edits:Object.fromEntries(of(b.edits).filter(([k,e])=>okKey(k)&&e&&Object.hasOwn(LABEL,e.s)).map(([k,e])=>[k,{s:e.s,amt:+e.amt||0,sft:+e.sft||0,note:String(e.note||""),inc:!!e.inc}])),
    ans:Object.fromEntries(of(b.ans).filter(([,x])=>x).map(([k,x])=>[k,String(x)])), done:Object.fromEntries(of(b.done).filter(([,x])=>x).map(([k])=>[k,true]))};
}
async function restore(file){
  let b; try{b=JSON.parse(await file.text())}catch{}
  if(!b||b.app!=="a905") return toast("That is not a backup file from this app");
  if(!confirm("Replace your current entries with the ones in this backup?")) return;
  Object.assign(S,clean(b));
  save();render();toast("Entries restored");
}

/* ---- routing and events ---- */
const PAGES={totals:pageTotals,rooms:pageRooms,specs:pageSpecs,ask:pageAsk};
function render(top){
  const p=PAGES[location.hash.slice(1)]?location.hash.slice(1):"totals", y=scrollY, f=document.activeElement, d=f&&f.dataset?Object.entries(f.dataset):[];
  const vs=active(); if(vs.length&&!vs.includes(S.ask)) S.ask=vs[0];
  showPick(); $("#main").innerHTML=PAGES[p]();
  document.querySelectorAll("#nav a").forEach(a=>a.hash==="#"+p?a.setAttribute("aria-current","page"):a.removeAttribute("aria-current"));
  scrollTo(0,top?0:y);
  // keep keyboard focus on the same control after redraw
  if(!top&&d.length){const el=[...$("#main").querySelectorAll("button,input")].find(e=>d.every(([k,x])=>e.dataset[k]===x));el?.focus({preventScroll:true})}
}
addEventListener("hashchange",()=>{$("#pick").open=false;render(true)});
document.addEventListener("click",e=>{if(!e.target.closest("#pick"))$("#pick").open=false});
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&$("#pick").open){$("#pick").open=false;$("#pick summary").focus()}});
// the header can take one or two rows, so sticky headings below it follow its real height
new ResizeObserver(()=>document.documentElement.style.setProperty("--top",$(".top").offsetHeight+"px")).observe($(".top"));
document.addEventListener("click",e=>{
  const b=e.target.closest("button"); if(!b) return; const d=b.dataset;
  if(d.pick){S.off=d.pick==="all"?[]:[...FULL]}
  else if(d.set){S[d.set]=d.val}
  else if(d.room){S.room=d.room;S.img=0}
  else if(d.img){S.img=+d.img}
  else if(d.ask){S.ask=d.ask}
  else if(d.item){return openCell(d.item,d.v)}
  else if(d.act==="close"){return $("#dlg").close()}
  else if(d.act==="undo"){delete S.edits[d.k];$("#dlg").close();toast("Original quote restored")}
  else if(d.act==="reset"){if(!confirm("Undo all your price updates and go back to the original quotes?"))return;S.edits={}}
  else if(d.copy){return copyMsg(d.copy)} else if(d.act==="backup"){return backup()} else if(d.act==="restore"){return $("#restore").click()} else if(d.act==="form"){return formCsv()} else if(d.act==="export"){return exportCsv()}
  else return;
  save();render();
});
// Entries on the What to ask page save in place, without a redraw, so typing and tabbing are not interrupted
function setPrice(k,amt,inc){
  const [id,v]=k.split("|"), o=D.items.find(i=>i.id===id).v[v], raw=(o.lines||[]).reduce((a,l)=>a+l[1],0), sft=(o.lines||[]).reduce((a,l)=>a+(l[2]||0),0);
  if(inc) S.edits[k]={s:raw?"full":"included",amt:raw,sft,note:"Vendor says this is included, no extra cost",inc:true};
  else if(amt>0) S.edits[k]={s:"full",amt,sft:0,note:"Price given by vendor after the quote"};
  else delete S.edits[k];
}
document.addEventListener("change",e=>{const d=e.target.dataset;
  if(e.target.id==="restore"){const f=e.target.files[0];e.target.value="";return f&&restore(f)}
  if(d.price){setPrice(d.price,+e.target.value||0);save();refreshCounts();return toast(+e.target.value>0?"Price saved":"Price cleared")}
  if(d.inc){const p=e.target.closest(".fin").querySelector("[data-price]");if(e.target.checked)p.value="";p.disabled=e.target.checked;setPrice(d.inc,0,e.target.checked);save();refreshCounts();return toast(e.target.checked?"Marked as included":"Mark removed")}
  if(d.ans){const x=e.target.value.trim();if(x)S.ans[d.ans]=x;else delete S.ans[d.ans];save();refreshCounts();return toast(x?"Answer saved":"Answer cleared")}
  if(d.toggle)S[d.toggle]=e.target.checked; else if(d.vendor)S.off=e.target.checked?S.off.filter(x=>x!==d.vendor):[...S.off,d.vendor]; else if(d.done)S.done[d.done]=e.target.checked; else return;
  save();render();});
document.addEventListener("submit",e=>{if(e.target.id!=="ed")return;e.preventDefault();const f=new FormData(e.target),d=e.target.dataset,s=f.get("s"),amt=+f.get("amt")||0;
  if((s==="full"||s==="partial")&&!amt){return toast("Enter an amount, or change the coverage")}
  S.edits[d.item+"|"+d.v]={s,amt:["full","partial","bundled"].includes(s)?amt:0,sft:+f.get("sft")||0,note:f.get("note").trim()};$("#dlg").close();save();render();toast("Price saved")});
render(true);
