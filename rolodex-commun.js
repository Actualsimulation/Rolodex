const SUPABASE_URL='https://hnnhxgwzdjrcmshoxqay.supabase.co';
const SUPABASE_KEY='eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imhubmh4Z3d6ZGpyY21zaG94cWF5Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTUxOTUzNzUsImV4cCI6MjExMDc3MTM3NX0.i85gq5dzC00VOe3gA2yPC7M_c42QQI_F3s78tdFimlU';
const sb=supabase.createClient(SUPABASE_URL,SUPABASE_KEY);
const $=id=>document.getElementById(id);
const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const dim=(y,m)=>new Date(y,m+1,0).getDate();
const addY=(f,y,m)=>{const Y=f.getFullYear()+y,M=f.getMonth()+m;const yy=Y+Math.floor(M/12),mm=((M%12)+12)%12;return new Date(yy,mm,Math.min(f.getDate(),dim(yy,mm)),f.getHours(),f.getMinutes(),f.getSeconds())};
function diff(from,to){let y=to.getFullYear()-from.getFullYear();while(y>0&&addY(from,y,0)>to)y--;let m=0;while(m<11&&addY(from,y,m+1)<=to)m++;const s=Math.floor((to-addY(from,y,m))/1000);return{y,m,d:Math.floor(s/86400)}}
const an=n=>`${n} an${n>1?'s':''}`;
const fmt=d=>`<b class="big">${an(d.y)}</b> <span class="mut">${d.m} mois ${d.d} j</span>`;
const DEAD={f:'Décédée',m:'Décédé',x:'Décès'};
function nextBday(p,now){const t=new Date(now.getFullYear(),now.getMonth(),now.getDate());let n=new Date(t.getFullYear(),p.birth_month-1,Math.min(p.birth_day,dim(t.getFullYear(),p.birth_month-1)));if(n<t){const Y=t.getFullYear()+1;n=new Date(Y,p.birth_month-1,Math.min(p.birth_day,dim(Y,p.birth_month-1)))}return{days:Math.round((n-t)/864e5),year:n.getFullYear(),d:n}}
const dFr=(d,m,y)=>new Date(2000,m-1,d).toLocaleDateString('fr-CA',{day:'numeric',month:'long'})+(y!=null?' '+y:'');
const dateFr=p=>dFr(p.birth_day,p.birth_month,p.birth_year);
function line(p,now){
  const born=p.birth_year!=null?new Date(p.birth_year,p.birth_month-1,p.birth_day):null,D=DEAD[p.gender]||DEAD.x;
  if(p.is_deceased){
    if(born&&p.death_year!=null&&p.death_month&&p.death_day){const dd=new Date(p.death_year,p.death_month-1,p.death_day),ago=diff(dd,now).y;return `${D} à ${an(diff(born,dd).y)} · ${ago<1?'il y a moins d’un an':'il y a '+an(ago)}`}
    if(born&&p.death_year!=null)return `${D} en ${p.death_year}, à environ ${an(p.death_year-p.birth_year)}`;
    return p.death_year!=null?`${D} en ${p.death_year} (année de naissance inconnue)`:`${D} (date inconnue)`}
  return born?fmt(diff(born,now)):(p.hide_age?'Âge non affiché':'Âge inconnu (année de naissance manquante)')}
const _decoupe=n=>{const m=String(n||'').match(/^(.+?)\s*[«"“]\s*(.+?)\s*[»"”]\s*(.*)$/);return m?{prenom:m[1].trim(),surnom:m[2].trim(),initiale:m[3].replace(/\.$/,'').trim()}:null};
const nomParts=x=>{if(x&&typeof x==='object'&&(x.prenom||x.surnom))return{prenom:String(x.prenom||'').trim(),surnom:String(x.surnom||'').trim(),initiale:String(x.initiale||'').trim().replace(/\.$/,'')};const n=x&&typeof x==='object'?x.name:x;return _decoupe(n)||{prenom:String(n||'').trim().split(' ')[0],surnom:'',initiale:''}};
const nomAff=x=>{const p=nomParts(x);return[p.prenom,p.surnom?'« '+p.surnom+' »':'',p.initiale?p.initiale+'.':''].filter(Boolean).join(' ')};
const nomAffNB=x=>{const p=nomParts(x);return[p.prenom,p.surnom?'«\u00A0'+p.surnom+'\u00A0»':'',p.initiale?p.initiale+'.':''].filter(Boolean).join(' ')};
const nick=x=>{const p=nomParts(x);return p.surnom||p.prenom};
const nomCourt=x=>{const p=nomParts(x);return[p.prenom,p.initiale?p.initiale+'.':''].filter(Boolean).join(' ')};
function ajusterNoms(root){(root||document).querySelectorAll('.nom[data-fit]').forEach(el=>{
  el.style.removeProperty('font-size');
  const cs=getComputedStyle(el);let size=parseFloat(cs.fontSize)||16;
  const lines=parseInt(cs.webkitLineClamp,10)||2;
  const lh=()=>parseFloat(getComputedStyle(el).lineHeight)||size*1.15;
  const sd=el.style.display,sc=el.style.webkitLineClamp;
  el.style.display='block';el.style.webkitLineClamp='unset';
  while(size>12.5&&el.scrollHeight>lines*lh()+1){size-=0.5;el.style.fontSize=size+'px'}
  el.style.display=sd;el.style.webkitLineClamp=sc});
  ajusterVersos(root)}
function ajusterVersos(root){(root||document).querySelectorAll('.verso-droite').forEach(col=>{
  const nom=col.querySelector('.nom[data-fit]'),fam=col.querySelector('.fam-nom'),age=col.querySelector('.age-detaille');
  if(!nom||!fam||!col.clientHeight)return;
  fam.style.removeProperty('font-size');if(age)age.style.removeProperty('font-size');
  let fs=parseFloat(getComputedStyle(fam).fontSize)||17,ns=parseFloat(getComputedStyle(nom).fontSize)||16,as=age?parseFloat(getComputedStyle(age).fontSize)||13.5:0,n=0;
  while(col.scrollHeight>col.clientHeight+1&&n++<80){
    let moved=false;
    if(age&&as>11){as-=0.5;age.style.fontSize=as+'px';moved=true}
    if(fs>12){fs-=0.5;fam.style.fontSize=fs+'px';moved=true}
    if(ns>12.5&&n%2===0){ns-=0.5;nom.style.fontSize=ns+'px';moved=true}
    if(!moved)break}})}
const SONS_KEY='rolodex_sons',SON_VOL=0.4;
function sonsActifs(){try{return localStorage.getItem(SONS_KEY)==='1'}catch(e){return false}}
function setSons(on){try{localStorage.setItem(SONS_KEY,on?'1':'0')}catch(e){}return on}
let _ac=null;
function _ctx(){if(!_ac){const C=window.AudioContext||window.webkitAudioContext;if(!C)return null;try{_ac=new C()}catch(e){return null}}if(_ac.state==='suspended')_ac.resume();return _ac}
function _ton(c,f0,f1,t0,dur,type,peak){const o=c.createOscillator(),g=c.createGain();o.type=type;o.frequency.setValueAtTime(f0,t0);if(f1!==f0)o.frequency.exponentialRampToValueAtTime(f1,t0+dur*0.6);g.gain.setValueAtTime(0.0001,t0);g.gain.exponentialRampToValueAtTime(peak*SON_VOL,t0+0.006);g.gain.exponentialRampToValueAtTime(0.0001,t0+dur);o.connect(g).connect(c.destination);o.start(t0);o.stop(t0+dur+0.02)}
function sonJouer(nom,dir){if(!sonsActifs())return;const c=_ctx();if(!c)return;const t=c.currentTime+0.02;
  if(nom==='tada'){_ton(c,784,784,t,0.18,'triangle',0.45);[1046.5,1318.5,1568].forEach(f=>_ton(c,f,f,t+0.16,0.7,'triangle',0.3))}
  else _ton(c,dir>0?950:760,dir>0?430:340,t,0.08,'triangle',0.6)}
function dateExiste(d,m,y){if(d==null||m==null||d<1||d>31||m<1||m>12)return false;if(y!=null&&(y<1000||y>2200))return false;const t=new Date(y||2000,m-1,d);return t.getMonth()===m-1&&t.getDate()===d}
function dateAuto(root){(root||document).querySelectorAll('.date3').forEach(g=>{if(g.dataset.auto)return;g.dataset.auto='1';
  const ins=[...g.querySelectorAll('input')];
  ins.forEach((el,i)=>{
    el.addEventListener('input',()=>{el.value=el.value.replace(/\D/g,'').slice(0,el.maxLength);const v=el.value;
      const fini=v.length>=el.maxLength||(i===0&&v.length===1&&+v>3)||(i===1&&v.length===1&&+v>1);
      if(fini&&ins[i+1])ins[i+1].focus()});
    el.addEventListener('focus',()=>el.select())})})}
if(document.readyState==='loading')addEventListener('DOMContentLoaded',()=>dateAuto());else dateAuto();
let _rzNoms;addEventListener('resize',()=>{clearTimeout(_rzNoms);_rzNoms=setTimeout(()=>ajusterNoms(),150)});
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(()=>ajusterNoms());
const signe=(d,m)=>{const S=[['♒','Verseau'],['♓','Poissons'],['♈','Bélier'],['♉','Taureau'],['♊','Gémeaux'],['♋','Cancer'],['♌','Lion'],['♍','Vierge'],['♎','Balance'],['♏','Scorpion'],['♐','Sagittaire'],['♑','Capricorne']],B=[20,19,21,20,21,21,23,23,23,23,22,22];
  const i=d>=B[m-1]?m-1:(m+10)%12;return[S[i][0]+'\uFE0F',S[i][1]]};
const cap=s=>s.charAt(0).toUpperCase()+s.slice(1);
const THEMES={auto:'Auto',light:'Clair',dark:'Sombre'};
const DEFAULT_THEME='auto',THEME_KEY='rolodex_theme_mode';
const mqDark=window.matchMedia('(prefers-color-scheme: dark)');
function savedTheme(){let v;try{v=localStorage.getItem(THEME_KEY)}catch(e){}return THEMES[v]?v:DEFAULT_THEME}
function applyTheme(pref){const r=document.documentElement;r.dataset.theme=pref==='auto'?(mqDark.matches?'dark':'light'):pref;r.dataset.themePref=pref}
function setTheme(t){if(!THEMES[t])t=DEFAULT_THEME;applyTheme(t);try{localStorage.setItem(THEME_KEY,t)}catch(e){}return t}
function themeSelect(sel){const t=savedTheme();applyTheme(t);sel.innerHTML=Object.entries(THEMES).map(([k,v])=>`<option value="${k}">${v}</option>`).join('');sel.value=t;sel.onchange=e=>setTheme(e.target.value)}
if(mqDark.addEventListener)mqDark.addEventListener('change',()=>{if(savedTheme()==='auto')applyTheme('auto')});
applyTheme(savedTheme());
async function who(){const{data}=await sb.auth.getSession();const s=data.session;if(!s)return{session:null,isAdmin:false,uid:null};const a=await sb.from('admins').select('user_id');return{session:s,isAdmin:!!(a.data&&a.data.length),uid:s.user.id}}
const toEmail=v=>{v=v.trim().toLowerCase();return v.includes('@')?v:v+'@rolodex.invalid'};
const okMail=v=>/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v.trim());
(function(){
const LIGHT=`--bg:#f4f6f9;--bg-image:radial-gradient(at 0% 0%,rgba(255,89,94,.08) 0,transparent 50%),radial-gradient(at 100% 0%,rgba(25,130,196,.08) 0,transparent 50%),radial-gradient(at 100% 100%,rgba(138,201,38,.08) 0,transparent 50%),radial-gradient(at 0% 100%,rgba(106,76,147,.08) 0,transparent 50%);--fg:#1e293b;--mut:#64748b;--card:#fff;--surface-2:#f8fafc;--line:rgba(15,23,42,.10);--acc:#4f46e5;--title-gradient:linear-gradient(90deg,#e03131,#f08c00,#2b8a3e,#1864ab,#5f3dc4);--today-gradient:linear-gradient(90deg,#ff595e,#f08c00,#1982c4);--shadow:0 4px 14px rgba(15,23,42,.06);--shadow-hover:0 8px 22px rgba(15,23,42,.11);--btn-hover:#eef2f6;--fam-mix-bg:8%;--fam-card-bg:10%;--fam-card-border:28%;--fam-defaut:#000000;color-scheme:light;`;
const DARK=`--bg:#0f1218;--bg-image:radial-gradient(at 0% 0%,rgba(255,89,94,.12) 0,transparent 50%),radial-gradient(at 100% 0%,rgba(25,130,196,.12) 0,transparent 50%),radial-gradient(at 100% 100%,rgba(138,201,38,.10) 0,transparent 50%),radial-gradient(at 0% 100%,rgba(106,76,147,.12) 0,transparent 50%);--fg:#f1f5f9;--mut:#94a3b8;--card:#181c24;--surface-2:#202631;--line:rgba(255,255,255,.12);--acc:#818cf8;--title-gradient:linear-gradient(90deg,#ff6b6b,#ffd43b,#69db7c,#4dabf7,#b197fc);--today-gradient:linear-gradient(90deg,#ff6b6b,#ffd43b,#4dabf7);--shadow:0 6px 18px rgba(0,0,0,.35);--shadow-hover:0 10px 26px rgba(0,0,0,.50);--btn-hover:#2a3140;--fam-mix-bg:13%;--fam-card-bg:16%;--fam-card-border:36%;--fam-defaut:#cbd5e1;color-scheme:dark;`;
const s=document.createElement('style');s.textContent=`
:root{--rainbow:linear-gradient(90deg,#ff595e,#ffca3a,#8ac926,#1982c4,#6a4c93);${LIGHT}}
:root[data-theme=light]{${LIGHT}}
:root[data-theme=dark]{${DARK}}
@media(prefers-color-scheme:dark){:root:not([data-theme]){${DARK}}}
html{scrollbar-gutter:stable}
@supports not (scrollbar-gutter:stable){html{overflow-y:scroll}}
*{box-sizing:border-box}body{margin:0;background-color:var(--bg);background-image:var(--bg-image);background-attachment:fixed;min-height:100vh;color:var(--fg);font:16px/1.4 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif}
main{max-width:820px;margin:0 auto;padding:14px 20px}
h1{font-size:1.5rem;font-weight:800;margin:0 0 12px;display:inline-block;background:var(--title-gradient);-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent}
h1::after{content:"";display:block;height:4px;border-radius:4px;margin-top:6px;background:var(--rainbow)}
h2{font-size:1.1rem;margin:24px 0 8px}
.row{background:var(--card);border:1px solid var(--line);border-radius:12px;padding:12px 14px;margin:8px 0;display:flex;justify-content:space-between;gap:12px;align-items:flex-start;box-shadow:var(--shadow)}
.row.dead{opacity:.8}.row.today{border:2px solid var(--acc)}
.name{font-weight:600}.mut{color:var(--mut);font-size:.92rem}.big{font-size:1.15rem}.age{font-variant-numeric:tabular-nums;font-size:.95rem}
.hero{font-size:1.05rem;font-weight:600}.soon{color:var(--acc)}
.pill{background:var(--acc);color:var(--card);border-radius:999px;padding:2px 12px;display:inline-block}
.warn{color:#b91c1c;font-size:.85rem;font-weight:600;margin-left:6px}
input,button,select,textarea{font:inherit;padding:8px;border-radius:8px;border:1px solid var(--line);background:var(--card);color:var(--fg)}
button{cursor:pointer}button.p{background:var(--acc);color:var(--card);border-color:var(--acc)}button.on{background:var(--acc);color:var(--card);border-color:var(--acc)}
button:disabled{opacity:.45;cursor:not-allowed}
button.x{border:0;background:none;color:var(--mut);padding:8px 10px}
form{display:grid;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:8px;margin:12px 0}form .w{grid-column:1/-1}
details{margin:12px 0}.bar{display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap;align-items:center;margin-bottom:8px}
h2.grp{position:sticky;top:0;z-index:2;background:var(--bg);margin:14px 0 8px;padding:8px 0 6px;font-size:1.05rem;font-weight:800;text-transform:uppercase;letter-spacing:.05em;color:var(--fg)}
h2.grp::after{content:"";position:absolute;left:0;right:0;bottom:0;height:3px;border-radius:3px;background:var(--rainbow);opacity:.8}
dialog{border:1px solid var(--line);border-radius:12px;background:var(--card);color:var(--fg);max-width:420px;width:92%;max-height:90vh;overflow:auto}
dialog textarea,dialog input,dialog select{width:100%;margin-top:8px}dialog input[type=checkbox]{width:auto}
dialog h3{margin:12px 0 4px;font-size:1rem}dialog ul{margin:0;padding-left:20px}
.cg{display:grid;grid-template-columns:repeat(7,1fr);gap:4px;margin:8px 0}.ch{text-align:center;font-size:12px}
.cd{min-height:64px;border:1px solid var(--line);border-radius:8px;padding:4px;font-size:11px;overflow:hidden;cursor:pointer;background:var(--card)}
.cd .pt{display:inline-block;width:7px;height:7px;border-radius:50%;margin-right:4px;vertical-align:1px}.cal-fiches{margin-top:6px}.cd .ini-wrap{display:none}.cl-titre{margin:18px 0 6px}.cl-row{display:flex;align-items:center;gap:10px;padding:8px 6px;border-bottom:1px solid var(--line);cursor:pointer;border-radius:6px}.cl-row.s{background:color-mix(in srgb,var(--acc) 13%,transparent)}.cl-j{width:3.6rem;flex:none;font-weight:700}.cl-row .pt{display:inline-block;width:10px;height:10px;border-radius:50%;flex:none}.cl-nom{min-width:0;overflow-wrap:anywhere}@media(max-width:560px){.cd .pn,.cd .mut{display:none}.cd .ini-wrap{display:flex;flex-direction:column;align-items:flex-start;gap:3px;margin-top:3px}.cd .ini{display:inline-flex;align-items:center;justify-content:center;min-width:26px;height:18px;padding:0 4px;box-sizing:border-box;border-radius:9px;font-style:normal;font-weight:800;font-size:10px;letter-spacing:.02em;line-height:1}.cd .ini-plus{font-style:normal;font-size:10px;color:var(--mut);align-self:center}}.date3{display:grid;grid-template-columns:1fr 1fr 1.7fr;gap:8px;grid-column:1/-1;margin-top:12px}.date3 input{width:100%;min-width:0;box-sizing:border-box;text-align:center}.date3 label{margin-top:0!important}.lib-date{grid-column:1/-1}.alerte{color:#e5484d}.onglets button.alerte:not(.on){color:#e5484d}.btn-admin{display:inline-block;padding:8px 14px;border:1px solid currentColor;border-radius:10px;font:inherit;text-decoration:none;color:inherit}.btn-admin.alerte{color:#e5484d}.sep-admin{border:0;border-top:1px solid currentColor;opacity:.25;margin:18px 0}select{max-width:100%;min-width:0;text-overflow:ellipsis}.cd b{display:block;font-size:12px}.cd span{display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.cd.f{background:color-mix(in srgb,var(--acc) 13%,var(--card));border-color:color-mix(in srgb,var(--acc) 45%,var(--line))}.cd.f b{color:var(--acc)}.cd.t{border:2px solid var(--acc)}.cd.s{outline:2px solid var(--acc)}.cd.e{border:0;background:none;cursor:default}

/* Manuel (aide) */
dialog#dlgaide{width:min(92vw,520px);max-width:none;padding:0;border-radius:14px;overflow:hidden}
dialog#dlgaide[open]{display:flex;flex-direction:column;max-height:85vh}
.aide-tete{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:10px 12px 10px 18px;border-bottom:1px solid var(--line);flex:0 0 auto}
.aide-tete .name{font-size:1.1rem;font-weight:800}
.aide-tete button{width:40px;height:40px;min-width:40px;min-height:40px;padding:0;border-radius:50%;border:0;background:var(--surface-2);font-size:1.05rem;line-height:1}
.aide-corps{overflow:auto;padding:2px 18px 14px;flex:1 1 auto}
.aide-corps details{border-bottom:1px solid var(--line)}
.aide-corps summary{cursor:pointer;padding:13px 0;font-weight:700;list-style:none;display:flex;justify-content:space-between;align-items:center;gap:8px}
.aide-corps summary::-webkit-details-marker{display:none}
.aide-corps summary::after{content:"+";font-size:1.3rem;font-weight:400;color:var(--mut)}
.aide-corps details[open] summary::after{content:"–"}
.aide-corps ul{margin:0 0 12px;padding-left:20px}
.aide-corps li{margin:5px 0;font-size:.95rem}
@media(max-width:560px){dialog#dlgaide{width:100vw;height:100dvh;max-height:100dvh;margin:0;border:0;border-radius:0}}

/* En-tête, onglets, filtres */
.entete{display:flex;align-items:center;justify-content:space-between;gap:8px;margin:0 0 6px}
.entete h1{margin:0}
.aide-btn{width:40px;height:40px;min-width:40px;min-height:40px;aspect-ratio:1/1;border-radius:50%;padding:0;font-weight:800;font-size:1.05rem;line-height:1;flex:0 0 auto;background:var(--card);box-shadow:var(--shadow)}
.onglets{display:flex;align-items:center;gap:6px;margin:4px 0 8px}
.onglets button{padding:7px 14px;font-weight:700;border-radius:10px}
.onglets .droite{margin-left:auto}
.recherche{flex:1 1 0;min-width:0;position:relative;margin:0 4px}
.recherche[hidden]{display:none}
.recherche input[type=search]{width:100%;text-align:center;padding:8px 72px 8px 10px;-webkit-appearance:none;appearance:none}
.tombe{position:absolute;right:4px;top:50%;transform:translateY(-50%);width:30px;height:30px;min-width:0;min-height:0;padding:0;display:flex;align-items:center;justify-content:center;border:1px solid transparent;border-radius:8px;background:transparent;font-size:1.15rem;line-height:1;opacity:.45;filter:grayscale(1);cursor:pointer;transition:opacity .15s,background-color .15s}
.tombe:hover{opacity:.8}.groupes-btn{right:36px}.menu-tombe .gp{display:inline-block;width:12px;height:12px;border-radius:50%;border:2px solid var(--line);margin-right:10px;vertical-align:-1px;box-sizing:border-box}
.tombe.actif{opacity:1;filter:none;background:color-mix(in srgb,var(--acc) 22%,var(--card));border-color:var(--acc);box-shadow:0 0 0 1px var(--acc)}
.menu-tombe{position:absolute;right:0;top:calc(100% + 6px);z-index:6;min-width:190px;padding:4px;background:var(--card);border:1px solid var(--line);border-radius:12px;box-shadow:var(--shadow-hover)}
.menu-tombe button{display:block;width:100%;text-align:left;padding:10px 12px;border:0;border-radius:8px;background:none;font-weight:600}
.menu-tombe button:hover{background:var(--btn-hover)}
.menu-tombe button[aria-checked=true]{color:var(--acc)}
.lien-export{text-align:center;margin:12px 0 4px}
button.lien{border:0;background:none;color:var(--mut);text-decoration:underline;font-size:.9rem;padding:8px 12px}
button.lien:hover{color:var(--fg)}
.reglages{display:flex;flex-direction:column;gap:18px;margin-top:8px}
.reglages[hidden]{display:none}
.titre-reg{font-size:.74rem;font-weight:700;text-transform:uppercase;letter-spacing:.06em;color:var(--mut);margin:0 6px 6px}
.carte-reg{background:var(--card);border:1px solid var(--line);border-radius:14px;box-shadow:var(--shadow);overflow:hidden}
.carte-reg .ligne{display:flex;align-items:center;justify-content:space-between;gap:10px;width:100%;min-height:52px;padding:10px 16px;border:0;border-radius:0;background:none;box-shadow:none;color:var(--fg);font:inherit;font-weight:600;text-align:left;text-decoration:none;cursor:pointer}
.carte-reg>.ligne+.ligne,.carte-reg>.ligne+details,.carte-reg>details+.ligne{border-top:1px solid var(--line)}
button.ligne:hover,a.ligne:hover,summary.ligne:hover{background:var(--btn-hover)}
.ligne.fleche::after{content:"›";color:var(--mut);font-size:1.5rem;font-weight:400;line-height:1;transition:transform .15s}
details.demandes>summary{list-style:none}
details.demandes>summary::-webkit-details-marker{display:none}
details.demandes[open]>summary.ligne::after{transform:rotate(90deg)}
details.demandes{border-top:1px solid var(--line)}
details.demandes #reqs{padding:4px 12px 12px}
.interrupteur{appearance:none;-webkit-appearance:none;flex:0 0 auto;width:46px;height:28px;min-height:0;padding:0;margin:0;border-radius:999px;border:1px solid var(--line);background:color-mix(in srgb,var(--mut) 35%,var(--card));position:relative;cursor:pointer;transition:background-color .15s}
.interrupteur::after{content:"";position:absolute;top:2px;left:2px;width:22px;height:22px;border-radius:50%;background:var(--card);box-shadow:var(--shadow);transition:transform .15s}
.interrupteur:checked{background:var(--acc);border-color:var(--acc)}
.interrupteur:checked::after{transform:translateX(18px)}
.interrupteur:focus-visible{outline:3px solid var(--acc);outline-offset:2px}
.ligne-txt small{display:block;font-weight:400;font-size:.8rem;color:var(--mut)}
.carte-reg select{width:auto;max-width:62%;border:0;background:var(--surface-2);padding:8px 10px;border-radius:8px;font-weight:600}
.pied button.p{background:var(--acc);color:var(--card);border-color:var(--acc)}

/* Pied de page */
.pied{margin:36px 0 8px;padding-top:18px;position:relative}
.pied::before{content:"";position:absolute;top:0;left:0;right:0;height:3px;border-radius:3px;background:var(--rainbow);opacity:.8}
.pied h2{margin:0 0 14px;font-size:1.05rem;font-weight:800;text-transform:uppercase;letter-spacing:.05em}
.pied-grille{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px}
.pied-item{display:flex;flex-direction:column;gap:6px;min-width:0}
.pied-item[hidden]{display:none}
.pied-item.large{grid-column:1/-1}
.pied .etiq{font-size:.72rem;font-weight:700;text-transform:uppercase;letter-spacing:.05em;color:var(--mut)}
.pied select,.pied button,.pied a.btn{width:100%;min-height:46px;padding:10px 12px;font-size:.95rem;font-weight:600;border:1px solid var(--line);border-radius:10px;background:var(--card);color:var(--fg);box-shadow:var(--shadow);text-align:center;text-align-last:center;cursor:pointer}
.pied button,.pied a.btn{display:flex;align-items:center;justify-content:center;text-decoration:none}
.pied button:hover,.pied a.btn:hover,.pied select:hover{background:var(--btn-hover)}
@media(max-width:560px){.pied-grille{grid-template-columns:1fr}}

/* Fiches recto/verso */
.tuile-wrap{width:100%;height:150px;perspective:1000px;cursor:pointer;margin:10px 0}
.tuile-wrap:focus-visible{outline:3px solid var(--acc);outline-offset:3px;border-radius:12px}
.tuile{position:relative;width:100%;height:100%;transform-style:preserve-3d;transition:transform .45s cubic-bezier(.22,1,.36,1)}
.tuile-wrap:hover .face{box-shadow:var(--shadow-hover)}
.tuile-wrap.retournee .tuile{transform:rotateY(180deg)}
.face{position:absolute;inset:0;backface-visibility:hidden;-webkit-backface-visibility:hidden;background:var(--card);border-radius:12px;overflow:hidden;display:flex;align-items:stretch;border:1px solid var(--line);box-shadow:var(--shadow);transition:box-shadow .2s ease,background-color .2s ease}
.verso{transform:rotateY(180deg)}
@keyframes contourPulsant{
0%,100%{border-color:#ff595e;box-shadow:0 0 0 2px rgba(255,89,94,.40),0 6px 18px rgba(255,202,58,.30)}
33%{border-color:#ffca3a;box-shadow:0 0 0 3px rgba(255,202,58,.50),0 6px 22px rgba(138,201,38,.35)}
66%{border-color:#1982c4;box-shadow:0 0 0 2px rgba(25,130,196,.42),0 6px 20px rgba(106,76,147,.32)}}
.tuile-wrap.aujourdhui .face{border-width:2px;animation:contourPulsant 3s ease-in-out infinite}
.bande-gauche,.bande-droite{width:14px;flex:0 0 14px;background:var(--fam)}
.recto-gauche{flex:1;padding:12px 18px;display:flex;flex-direction:column;justify-content:space-between;min-width:0;background:linear-gradient(90deg,color-mix(in srgb,var(--fam) var(--fam-mix-bg),transparent) 0%,transparent 58%)}
.entete-recto{display:flex;align-items:flex-start;gap:10px;min-width:0}
.icone{font-size:1.65rem;line-height:1;flex-shrink:0;display:inline-block}
.icone-miroir{transform:scaleX(-1)}
.barre-v{width:2px;height:24px;background:var(--line);flex-shrink:0;margin-top:1px}
.nom{font-weight:800;font-size:1.18rem;line-height:1.15;color:var(--fg);min-width:0;overflow:hidden;overflow-wrap:anywhere;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;line-clamp:2;margin-top:2px}
.entete-verso .nom{text-align:right}
.age-recto{font-size:1.65rem;font-weight:800;line-height:1.1;letter-spacing:-.02em;color:var(--fg)}
.age-recto.neutre{color:var(--mut);font-size:1.35rem;font-weight:700}
.sep-droite{width:1px;background:var(--line);margin:14px 0}
.recto-droite{width:230px;flex:0 0 230px;padding:12px 18px;display:flex;flex-direction:column;justify-content:space-between;text-align:right;gap:3px}
.rd-haut{display:flex;flex-direction:column;gap:3px}
.rd-bas{display:flex;flex-direction:column;gap:3px;align-items:flex-end}
.titre-fete{font-size:.72rem;font-weight:700;text-transform:uppercase;letter-spacing:.05em;color:var(--mut)}
.date-fete{font-weight:800;font-size:1.18rem;line-height:1.15;color:var(--fg)}
.decompte,.mention{font-size:.86rem;font-weight:600;color:var(--mut)}
.pastille-demain{display:inline-block;padding:2px 12px;border-radius:999px;background:var(--acc);color:var(--card);font-weight:800;font-size:.78rem;letter-spacing:.05em;text-transform:uppercase}
.mention.auj{background:var(--today-gradient);-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent;font-weight:900;font-size:1.24rem;letter-spacing:.04em;text-transform:uppercase;line-height:1.15;margin-top:2px}
.verso-gauche{width:220px;flex:0 0 220px;padding:12px 16px;display:flex;flex-direction:column;justify-content:space-between;gap:4px}
.verso-info{display:flex;flex-direction:column;gap:3px;align-items:flex-start}
.zodiaque-ligne{display:flex;align-items:center;gap:6px;margin-top:2px}.zodiaque{font-size:1.65rem}.zodiaque-nom{font-size:.85rem;font-weight:600;color:var(--mut);line-height:1.2}
.age-detaille,.deces-info{font-size:.85rem;font-weight:600;color:var(--mut);line-height:1.25}
.btn-signaler{align-self:flex-start;padding:5px 12px;font-size:.78rem;font-weight:700;border-radius:7px;border:1px solid var(--line);background:var(--surface-2);color:var(--fg);cursor:pointer;transition:background .15s ease}
.btn-signaler:hover{background:var(--btn-hover)}
.verso-droite{flex:1;padding:12px 18px 10px;display:flex;flex-direction:column;justify-content:space-between;text-align:right;min-width:0;gap:6px;background:linear-gradient(270deg,color-mix(in srgb,var(--fam) var(--fam-mix-bg),transparent) 0%,transparent 58%)}
.verso-entete-bloc{display:flex;flex-direction:column;align-items:flex-end;gap:2px;min-width:0}
.entete-verso{display:flex;align-items:flex-start;justify-content:flex-end;gap:10px;min-width:0;max-width:100%}
.date-naissance-verso{font-size:.86rem;font-weight:600;color:var(--mut)}
.bloc-famille{background:color-mix(in srgb,var(--fam) var(--fam-card-bg),var(--card));border:1px solid color-mix(in srgb,var(--fam) var(--fam-card-border),transparent);border-right:4px solid var(--fam);border-radius:8px;padding:8px 12px;display:flex;flex-direction:column;gap:2px}
.fam-etiquette{font-size:.68rem;font-weight:700;text-transform:uppercase;letter-spacing:.05em;color:var(--mut)}
.fam-nom{font-size:1.2rem;font-weight:800;color:var(--fg);overflow-wrap:anywhere;line-height:1.15;overflow:hidden;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;line-clamp:2}
@media(max-width:560px){
main{padding:10px 12px}
.tuile-wrap{margin:8px 0}
.onglets{gap:4px}.onglets button{padding:7px 8px;font-size:.88rem}
.recherche{margin:0}.recherche input[type=search]{padding:7px 56px 7px 6px}
.tombe{right:1px;width:26px}.groupes-btn{right:29px}
.recto-gauche{padding:8px 10px 8px 12px}
.entete-recto{gap:6px}
.icone{font-size:1.35rem}
.barre-v{height:20px}
.nom{font-size:1rem;-webkit-line-clamp:3;line-clamp:3}
.recto-droite{width:136px;flex:0 0 136px;padding:8px 10px}.decompte,.mention{font-size:.8rem}
.date-fete{font-size:1rem}
.verso-gauche{width:150px;flex:0 0 150px;padding:8px 10px}
.age-detaille,.deces-info{font-size:.8rem}
.verso-droite{padding:8px 10px;gap:4px}.bloc-famille{padding:5px 10px;gap:1px}
.age-recto{font-size:1.38rem}.age-recto.neutre{font-size:1.15rem}
.mention.auj{font-size:.92rem}.fam-nom{font-size:1.05rem}}
@media(prefers-reduced-motion:reduce){.tuile{transition:none}.tuile-wrap.aujourdhui .face{animation:none}}
@media(pointer:coarse){button,select,input:not([type=checkbox]){min-height:44px}button.x{padding:12px 14px}}
`;document.head.appendChild(s)})();
