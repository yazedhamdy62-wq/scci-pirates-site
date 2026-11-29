(function(){
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const page=document.body.dataset.page;
if(new URLSearchParams(location.search).has("still"))document.documentElement.classList.add("still");
const q=new URLSearchParams(location.search);

/* ---------- theme (dark / light), remembered ---------- */
const saved=q.get("theme")||localStorage.getItem("scci-theme");
const pref=saved||(matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light");
document.documentElement.dataset.theme=pref;

/* ---------- header + sidebar ---------- */
const links=[["home.html","Home"],["workshops.html","Workshops"],["crew.html","Crew"],["gallery.html","Gallery"],["contact.html","Contact"]];
document.body.insertAdjacentHTML("afterbegin",`
<header>
  <div class="hdr-left">
    <button class="sideBtn" id="sbBtn" aria-label="Open menu" aria-expanded="false"><span class="burger-line"></span><span class="burger-line"></span><span class="burger-line"></span></button>
    <a class="logo" href="home.html">${Art.logo(46)}<h1>SCCI</h1></a>
  </div>
  <nav class="navLinks navRespnsive">${links.map(l=>`<a href="${l[0]}" class="${page&&l[0].startsWith(page)?"active":""}">${l[1]}</a>`).join("")}</nav>
  <div class="tools"><button class="circle-btn" id="themeBtn" aria-label="Toggle dark mode"></button></div>
</header>
<aside class="sidebar" id="sidebar" aria-label="Pages">
  <h3>About us</h3>
  <p class="about-blur">${DATA.about}</p>
  <div class="side-sep"></div>
  <h3>Pages</h3>
  <nav>${DATA.pages.map((p,i)=>`<a class="pg ${p[2]===page?"active":""}" href="${p[0]}"><i class="num">${i+1}</i>${p[1]}</a>`).join("")}</nav>
</aside>
<div class="scrim" id="scrim"></div>`);

const sb=$("#sbBtn");
function setSb(open){document.body.classList.toggle("sb-open",open);sb.classList.toggle("active",open);sb.setAttribute("aria-expanded",open);localStorage.setItem("scci-sb",open?"1":"0")}
sb.onclick=()=>setSb(!document.body.classList.contains("sb-open"));
$("#scrim").onclick=()=>setSb(false);
document.addEventListener("keydown",e=>{if(e.key==="Escape")setSb(false)});
/* open by default on wide screens, after the first paint so the slide plays */
const sbPref=localStorage.getItem("scci-sb");
if(innerWidth>=1100&&sbPref!=="0"&&page!=="landing") setTimeout(()=>setSb(true),350);

const tb=$("#themeBtn");
function paintThemeBtn(){tb.textContent=document.documentElement.dataset.theme==="dark"?"\u2600":"\u263E"}
tb.onclick=()=>{const n=document.documentElement.dataset.theme==="dark"?"light":"dark";document.documentElement.dataset.theme=n;localStorage.setItem("scci-theme",n);paintThemeBtn()};
paintThemeBtn();

/* ---------- sea bar with the ship + treasure-island footer ---------- */
document.body.insertAdjacentHTML("beforeend",`
<div class="sea" id="sea" aria-hidden="true">${Art.waves("b")}${Art.waves()}<div class="water"></div>
  <div class="ship" id="ship">${Art.ship()}</div><div class="isle">${Art.isle()}</div></div>`);
const main=$("main");
main.insertAdjacentHTML("afterend",`
<footer class="pirate"><div class="end-foot wide" id="endFoot">${Art.waves("b")}${Art.waves()}
 <div class="isle">${Art.treasureIsle()}</div><div class="ship">${Art.ship()}</div>
 <div class="copy">2027 itscci all right reserved</div></div></footer>`);

const ship=$("#ship"),sea=$("#sea"),foot=$("#endFoot");
let tick=false;
function onScroll(){
  const max=document.documentElement.scrollHeight-innerHeight;
  const p=max>0?Math.min(1,scrollY/max):1;
  const travel=innerWidth-78-130;
  ship.style.left=(8+p*travel)+"px";
  const r=foot.getBoundingClientRect();
  sea.classList.toggle("gone",r.top<innerHeight-120);
  tick=false;
}
addEventListener("scroll",()=>{if(!tick){tick=true;requestAnimationFrame(onScroll)}},{passive:true});
addEventListener("resize",onScroll);onScroll();


/* ---------- voyage lane ---------- */
(function(){
const list=DATA.workshops.slice(0,4);
const lane=document.createElement("div");lane.className="voyage";lane.setAttribute("aria-label","Workshop treasure chests");
const fr=[.2,.4,.6,.8];
lane.innerHTML=list.map((w,i)=>`<a class="vchest" data-f="${fr[i]}" href="workshop.html?id=${w.id}" aria-label="Open workshop ${w.name}"><svg viewBox="0 0 64 56" aria-hidden="true"><ellipse class="glow" cx="32" cy="22" rx="26" ry="14" fill="#ffd36b" opacity=".6"/><rect x="6" y="24" width="52" height="28" rx="4" fill="#7a4a1c" stroke="#3a210b" stroke-width="2"/><rect x="6" y="34" width="52" height="5" fill="#b8860b"/><g class="lid"><path d="M6 24 Q6 6 32 6 Q58 6 58 24Z" fill="#8f5a24" stroke="#3a210b" stroke-width="2"/><rect x="6" y="18" width="52" height="4" fill="#b8860b"/></g><rect x="28" y="30" width="8" height="10" rx="2" fill="#ffd36b" stroke="#3a210b"/></svg><b>${w.name.split(":")[0]}</b><span>Open</span></a>`).join("")+`<div class="vship">${Art.ship()}</div>`;
document.body.appendChild(lane);
const vs=lane.querySelector(".vship"),ch=[...lane.querySelectorAll(".vchest")];
function place(){
  const H=document.documentElement.scrollHeight;lane.style.height=H+"px";
  const sh=vs.offsetHeight||120,y0=110,y1=Math.max(y0+300,H-620),span=y1-y0;
  ch.forEach(c=>{c.dataset.y=y0+span*c.dataset.f;c.style.top=(+c.dataset.y+sh*.55)+"px"});
  const max=H-innerHeight,p=q.get("p")!==null?+q.get("p"):(max>0?Math.min(1,scrollY/max):1);
  const y=y0+p*span;vs.style.transform=`translateY(${y}px)`;
  ch.forEach(c=>c.classList.toggle("open",y>=+c.dataset.y-20));
}
let t=false;addEventListener("scroll",()=>{if(!t){t=true;requestAnimationFrame(()=>{place();t=false})}},{passive:true});
addEventListener("resize",place);addEventListener("load",place);place();setTimeout(place,600);
if(q.get("y")){setTimeout(()=>{document.documentElement.style.scrollBehavior="auto";scrollTo({top:+q.get("y"),behavior:"instant"});place()},300)}
})();

/* ---------- reveal on scroll ---------- */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}}),{threshold:.12});
function reveals(){$$(".reveal:not(.in)").forEach(el=>io.observe(el))}

/* ---------- page content ---------- */
const W=DATA.workshops,C=DATA.crew;
const mon=(k)=>`<div class="mon-svg">${Art.monsters[k]}</div>`;
const wkCard=w=>`<a class="card wk-card reveal" href="workshop.html?id=${w.id}">${mon(w.monster)}<div><h3>${w.name}</h3><p>${w.short}</p><span class="badge">${w.level}</span><span class="badge">${w.date}</span></div></a>`;
const crewCard=c=>`<a class="card crew-card reveal" href="crew-profile.html?id=${c.id}">${Art.avatar(C.indexOf(c)+1)}<h3>${c.name}</h3><div class="role">${c.role}</div><span class="badge">${c.team}</span></a>`;

const fill={
 landing(){$("#landing-logo").innerHTML=Art.logo(190)},
 home(){
  $("#hero-art").innerHTML=Art.ship();
  $("#home-wk").innerHTML=W.slice(0,3).map(wkCard).join("");
  $("#home-crew").innerHTML=C.slice(0,4).map(crewCard).join("");
 },
 about(){$("#about-logo").innerHTML=Art.logo(200)},
 workshops(){$("#wk-list").innerHTML=W.map(wkCard).join("")},
 workshop(){
  const w=W.find(x=>x.id===q.get("id"))||W[0];
  document.title=w.name+" | SCCI";
  const i=W.indexOf(w),next=W[(i+1)%W.length];
  $("#wk-detail").innerHTML=`
  <a class="btn btn-outline" href="workshops.html">\u2190 All workshops</a>
  <div class="wk-hero section"><div><span class="eyebrow" style="text-align:left">${w.level}</span><h1>${w.name}</h1><p>${w.long}</p>
   <div class="btn-row"><a class="btn btn-primary" href="contact.html?topic=${encodeURIComponent(w.name)}">Join this voyage</a></div></div>${mon(w.monster)}</div>
  <div class="facts">
   <div class="card"><b>Date</b><span>${w.date}</span></div><div class="card"><b>Time</b><span>${w.time}</span></div>
   <div class="card"><b>Place</b><span>${w.place}</span></div><div class="card"><b>Seats</b><span>${w.seats}</span></div></div>
  <div class="contact">
   <div class="card"><h3>What you will learn</h3><ul class="list">${w.learn.map(x=>`<li>${x}</li>`).join("")}</ul></div>
   <div class="card"><h3>Good to know</h3><p>Led by <b>${w.by}</b>.</p><p>Bring: ${w.bring}.</p></div></div>
  <div class="section"><h3>Next on the map</h3>${wkCard(next)}</div>`;
 },
 crew(){
  const teams=["All",...new Set(C.map(c=>c.team))];
  const box=$("#crew-filters");
  box.innerHTML=teams.map((t,i)=>`<button class="chip ${i?"":"on"}" data-t="${t}">${t}</button>`).join("");
  const draw=t=>{$("#crew-list").innerHTML=C.filter(c=>t==="All"||c.team===t).map(crewCard).join("");reveals()};
  box.onclick=e=>{const b=e.target.closest(".chip");if(!b)return;$$(".chip",box).forEach(x=>x.classList.remove("on"));b.classList.add("on");draw(b.dataset.t)};
  draw("All");
 },
 "crew-profile"(){
  const c=C.find(x=>x.id===q.get("id"))||C[0];
  document.title=c.name+" | SCCI";
  $("#profile").innerHTML=`
  <a class="btn btn-outline" href="crew.html">\u2190 The crew</a>
  <div class="profile section">${Art.avatar(C.indexOf(c)+1)}<div><span class="eyebrow" style="text-align:left">${c.team} team</span><h1>${c.name}</h1><h4 style="text-align:left">${c.role}</h4><p>${c.bio}</p>
   <div>${c.skills.map(s=>`<span class="badge">${s}</span>`).join("")}</div>
   <div class="btn-row"><a class="btn btn-primary" href="contact.html">Send a message</a></div></div></div>`;
 },
 gallery(){
  const ks=["All",...new Set(DATA.gallery.map(g=>g.k))];
  const box=$("#gal-filters");
  box.innerHTML=ks.map((t,i)=>`<button class="chip ${i?"":"on"}" data-t="${t}">${t}</button>`).join("");
  const lb=$("#lightbox");
  const draw=t=>{$("#gal").innerHTML=DATA.gallery.map((g,i)=>({g,i})).filter(o=>t==="All"||o.g.k===t).map(o=>`<div class="shot reveal" data-i="${o.i}">${Art.scene(o.g.c,o.i)}<b>${o.g.t}</b></div>`).join("");reveals()};
  box.onclick=e=>{const b=e.target.closest(".chip");if(!b)return;$$(".chip",box).forEach(x=>x.classList.remove("on"));b.classList.add("on");draw(b.dataset.t)};
  $("#gal").onclick=e=>{const s=e.target.closest(".shot");if(!s)return;const g=DATA.gallery[s.dataset.i];lb.querySelector(".box").innerHTML=Art.scene(g.c,+s.dataset.i)+`<p><b>${g.t}</b> (${g.k})</p><button class="btn btn-primary" id="lbClose">Close</button>`;lb.classList.add("on");$("#lbClose").onclick=()=>lb.classList.remove("on")};
  lb.onclick=e=>{if(e.target===lb)lb.classList.remove("on")};
  draw("All");
 },
 contact(){
  $("#map").innerHTML=Art.scene("map",3);
  const t=q.get("topic");if(t)$("#topic").value=t;
  $("#cform").onsubmit=e=>{e.preventDefault();$("#toast").style.display="block";e.target.reset()};
 }
};
if(fill[page])fill[page]();
reveals();
setTimeout(()=>$$('.reveal').forEach(e=>e.classList.add('in')),2500);
})();
