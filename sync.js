"use strict";
/* Keeps your entries (prices, answers, ticks) the same in the browser and in the Google Sheet.
   BASE is what the Sheet held when we last spoke to it. Anything that differs from BASE is still to be sent,
   so changes made offline are kept and go up later. */
const URL_=window.SHEET_URL||"", BKEY=KEY+"-synced", PKEY=KEY+"-passcode";
const store={get:k=>{try{return localStorage.getItem(k)||""}catch{return ""}},set:(k,x)=>{try{localStorage.setItem(k,x)}catch{}}};
let BASE={}; try{BASE=JSON.parse(store.get(BKEY)||"{}")}catch{}
let pass=store.get(PKEY), busy=false, again=false, stale=false, timer, state="wait";

function flat(b){const c=clean(b),o={};
  for(const p of ["edits","ans","done"]) for(const [k,x] of Object.entries(c[p])) o[p+"|"+k]=JSON.stringify({v:x});
  return o}
function unflat(o){const b={edits:{},ans:{},done:{}};
  for(const [k,x] of Object.entries(o)){const i=k.indexOf("|"),p=k.slice(0,i);if(Object.hasOwn(b,p)) try{b[p][k.slice(i+1)]=JSON.parse(x).v}catch{}}
  return clean(b)}
function diff(a,b){const o={};for(const k in a)if(a[k]!==b[k])o[k]=a[k];for(const k in b)if(!(k in a))o[k]=null;return o}
function patch(a,d){const o={...a};for(const k in d)if(d[k]===null)delete o[k];else o[k]=d[k];return o}
const pending=()=>diff(flat(S),BASE);

// The first three columns of the Sheet are for people to read
function describe(k,v){
  const [p,a,b]=k.split("|"); if(v===null) return {k,v};
  const x=JSON.parse(v).v;
  if(p==="edits"){const i=D.items.find(i=>i.id===a);return {k,v,what:roomName(i.room)+": "+i.name,vendor:V[b].name,entry:LABEL[x.s]+(x.amt?", "+inr(x.amt)+(V[b].gst?" before GST":""):"")+(x.note?". "+x.note:"")}}
  if(p==="ans") return {k,v,what:D.materials.flatMap(g=>g.rows).find(m=>m.id===b)?.q||b,vendor:V[a]?.name||a,entry:x};
  return {k,v,what:k.split("|").slice(2).join("|"),vendor:V[a]?.name||a,entry:"Done"};
}
const typing=()=>$("#dlg").open||/^(INPUT|SELECT|TEXTAREA)$/.test(document.activeElement?.tagName)&&document.activeElement.type!=="checkbox";
function redraw(){if(typing()){stale=true;return} stale=false;render()}
document.addEventListener("focusout",()=>setTimeout(()=>{if(stale)redraw()},0));
$("#dlg").addEventListener("close",()=>setTimeout(()=>{if(stale)redraw()},0));

async function sync(){
  if(!URL_) return show();
  if(busy){again=true;return}
  busy=true; clearTimeout(timer);
  const d=pending(), send=!!pass&&Object.keys(d).length>0; let retry=0;
  state=send?"saving":"wait"; show();
  try{
    // A plain-text body avoids a preflight request, which Apps Script cannot answer
    const r=await fetch(URL_,{...(send?{method:"POST",body:JSON.stringify({passcode:pass,changes:Object.entries(d).map(([k,v])=>describe(k,v))})}:{}),signal:AbortSignal.timeout(45000)});
    const j=await r.json();
    if(j.ok){
      const mine=diff(flat(S),send?patch(BASE,d):BASE), before=JSON.stringify(flat(S));   // typed while the request was running
      BASE=flat(unflat(j.entries)); store.set(BKEY,JSON.stringify(BASE));
      Object.assign(S,unflat(patch(BASE,mine))); keep();
      const now=flat(S), was=JSON.parse(before);
      if(Object.keys(diff(now,was)).length) redraw();
      state="ok"; if(pass&&Object.keys(pending()).length) again=true;
    }else if(j.error==="wrong passcode"){pass="";store.set(PKEY,"");state="ok";toast("That passcode is not correct")}
    else{state="error";retry=60000}
  }catch{state="error";retry=30000}
  busy=false; show();
  if(again){again=false;timer=setTimeout(sync,state==="error"?retry:300)} else if(retry) timer=setTimeout(sync,retry);
}
function changed(){show();if(URL_&&pass&&Object.keys(pending()).length){clearTimeout(timer);timer=setTimeout(sync,700)}}

function status(){
  const n=Object.keys(pending()).length;
  if(!URL_) return "Saved in this browser only";
  if(state==="error") return n?"Not in Google Sheets yet":"Cannot reach Google Sheets";
  if(!pass) return n?"Not in Google Sheets yet":"View only";
  return state==="wait"?"Checking Google Sheets":n?"Saving":"Saved to Google Sheets";
}
function show(){const b=$("#sync"),t=status();if(b.textContent!==t)b.textContent=t;b.classList.toggle("warn",URL_!==""&&/^(Not|Cannot)/.test(t))}
function openSync(){
  const n=Object.keys(pending()).length;
  $("#dlg").innerHTML=`<div class="dh"><div><h2>Saving your entries</h2></div><button class="btn" data-act="close">Close</button></div>`+
  (!URL_?`<p>Google Sheets is not connected yet, so your entries are saved in this browser only.</p>`:
   `<p>${n?`${n} ${n===1?"change is":"changes are"} in this browser but not in Google Sheets yet.`:"Everything here matches Google Sheets."}${state==="error"?" Google Sheets could not be reached. The app will keep trying.":""}</p>`+
   (pass?`<p class="sub">This device can save. Your changes are sent as you make them.</p><div class="acts"><button class="btn main" data-act="syncnow">Check now</button><button class="btn" data-act="forget">Forget passcode on this device</button></div>`:
   `<form id="pf"><label>Passcode<input name="p" type="password" autocomplete="current-password" required></label><p class="sub">Enter it once on this device to save your changes to Google Sheets. Without it, you can only view.</p><div class="acts"><button class="btn main">Turn on saving</button></div></form>`));
  if(!$("#dlg").open)$("#dlg").showModal();
}
document.addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;const a=b.dataset.act;
  if(a==="sync")openSync();
  else if(a==="syncnow"){$("#dlg").close();sync()}
  else if(a==="forget"){pass="";store.set(PKEY,"");$("#dlg").close();show();toast("Passcode removed from this device")}});
document.addEventListener("submit",e=>{if(e.target.id!=="pf")return;e.preventDefault();pass=new FormData(e.target).get("p").trim();store.set(PKEY,pass);$("#dlg").close();sync()});
document.addEventListener("visibilitychange",()=>{if(!document.hidden)sync()});
addEventListener("online",sync);
sync();
