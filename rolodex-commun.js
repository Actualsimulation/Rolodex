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
const dateFr=p=>new Date(2000,p.birth_month-1,p.birth_day).toLocaleDateString('fr-CA',{day:'numeric',month:'long'})+(p.birth_year!=null?' '+p.birth_year:'');
function line(p,now){
  const born=p.birth_year!=null?new Date(p.birth_year,p.birth_month-1,p.birth_day):null,D=DEAD[p.gender]||DEAD.x;
  if(p.is_deceased){
    if(born&&p.death_year!=null&&p.death_month&&p.death_day){const dd=new Date(p.death_year,p.death_month-1,p.death_day),ago=diff(dd,now).y;return `${D} à ${an(diff(born,dd).y)} · ${ago<1?'il y a moins d’un an':'il y a '+an(ago)}`}
    if(born&&p.death_year!=null)return `${D} en ${p.death_year}, à environ ${an(p.death_year-p.birth_year)}`;
    return p.death_year!=null?`${D} en ${p.death_year} (année de naissance inconnue)`:`${D} (date inconnue)`}
  return born?fmt(diff(born,now)):(p.hide_age?'Âge non affiché':'Âge inconnu (année de naissance manquante)')}
const nick=n=>{const m=n.match(/"([^"]+)"/);return m?m[1]:n.split(' ')[0]};
const cap=s=>s.charAt(0).toUpperCase()+s.slice(1);
const THEMES={auto:'Thème : auto',clair:'Clair',sombre:'Sombre',ocean:'Océan',foret:'Forêt',prune:'Prune',matrix:'Matrix',ambre:'Ambre rétro',minuit:'Minuit',sakura:'Sakura',cafe:'Café',multi:'Multicolore'};
const DEFAULT_THEME='multi';
function setTheme(t){if(!THEMES[t])t=DEFAULT_THEME;const r=document.documentElement;t==='auto'?r.removeAttribute('data-theme'):r.setAttribute('data-theme',t);try{localStorage.setItem('theme',t)}catch(e){}return t}
function themeSelect(sel){let s;try{s=localStorage.getItem('theme')}catch(e){}const t=setTheme(s||DEFAULT_THEME);sel.innerHTML=Object.entries(THEMES).map(([k,v])=>`<option value="${k}">${v}</option>`).join('');sel.value=t;sel.onchange=e=>setTheme(e.target.value)}
async function who(){const{data}=await sb.auth.getSession();const s=data.session;if(!s)return{session:null,isAdmin:false,uid:null};const a=await sb.from('admins').select('user_id');return{session:s,isAdmin:!!(a.data&&a.data.length),uid:s.user.id}}
const toEmail=v=>{v=v.trim().toLowerCase();return v.includes('@')?v:v+'@rolodex.invalid'};
const okMail=v=>/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v.trim());
(function(){const s=document.createElement('style');s.textContent=`
:root{--bg:#faf8f4;--fg:#1d1b18;--mut:#736d63;--card:#fff;--line:#e6e1d8;--acc:#c2410c}
html[data-theme=clair]{--bg:#faf8f4;--fg:#1d1b18;--mut:#736d63;--card:#fff;--line:#e6e1d8;--acc:#c2410c}
html[data-theme=sombre]{--bg:#16140f;--fg:#f1ece2;--mut:#9a9385;--card:#201d17;--line:#332f26;--acc:#fb923c}
@media(prefers-color-scheme:dark){:root:not([data-theme]){--bg:#16140f;--fg:#f1ece2;--mut:#9a9385;--card:#201d17;--line:#332f26;--acc:#fb923c}}
html[data-theme=ocean]{--bg:#f0f7fa;--fg:#0f2a35;--mut:#53707e;--card:#fff;--line:#d3e4ec;--acc:#0e7490}
html[data-theme=foret]{--bg:#f3f6f1;--fg:#1b2a1f;--mut:#5d7062;--card:#fff;--line:#d9e3d6;--acc:#2f7d4f}
html[data-theme=prune]{--bg:#1b1424;--fg:#f0e8f7;--mut:#a894bd;--card:#261c33;--line:#3a2c4d;--acc:#e879f9}
html[data-theme=matrix]{--bg:#000;--fg:#00ff41;--mut:#0a9a2e;--card:#021207;--line:#0b4d1a;--acc:#00ff41;font-family:ui-monospace,Menlo,Consolas,monospace}
html[data-theme=ambre]{--bg:#120c00;--fg:#ffb000;--mut:#af7700;--card:#1c1200;--line:#4d3300;--acc:#ffcc33;font-family:ui-monospace,Menlo,Consolas,monospace}
html[data-theme=minuit]{--bg:#0b1020;--fg:#e6ecff;--mut:#8793b8;--card:#131a30;--line:#232c4d;--acc:#38bdf8}
html[data-theme=sakura]{--bg:#fff5f7;--fg:#3a1f2b;--mut:#8d6071;--card:#fff;--line:#f3d3dc;--acc:#db2777}
html[data-theme=cafe]{--bg:#f5ede3;--fg:#2b1d14;--mut:#7b6250;--card:#fffaf3;--line:#e3d3c1;--acc:#8b4513}
html[data-theme=multi]{--bg:#fffdf8;--fg:#231f1a;--mut:#7a7061;--card:#fff;--line:#eadfcc;--acc:#6366f1}
html[data-theme=multi] h1{background:linear-gradient(90deg,#ef4444,#f59e0b,#22c55e,#06b6d4,#6366f1,#d946ef);-webkit-background-clip:text;background-clip:text;color:transparent}
html[data-theme=multi] .row{border-left-width:6px}
html[data-theme=multi] .row:nth-child(6n+1){border-left-color:#ef4444}
html[data-theme=multi] .row:nth-child(6n+2){border-left-color:#f59e0b}
html[data-theme=multi] .row:nth-child(6n+3){border-left-color:#22c55e}
html[data-theme=multi] .row:nth-child(6n+4){border-left-color:#06b6d4}
html[data-theme=multi] .row:nth-child(6n+5){border-left-color:#6366f1}
html[data-theme=multi] .row:nth-child(6n+6){border-left-color:#d946ef}
*{box-sizing:border-box}body{margin:0;background:var(--bg);color:var(--fg);font:16px/1.4 system-ui,sans-serif}
main{max-width:720px;margin:0 auto;padding:20px}
h1{font-size:1.5rem;margin:0 0 12px}h2{font-size:1.1rem;margin:24px 0 8px}
.row{background:var(--card);border:1px solid var(--line);border-radius:12px;padding:12px 14px;margin:8px 0;display:flex;justify-content:space-between;gap:12px;align-items:flex-start}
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
.grp{position:sticky;top:0;z-index:2;background:var(--bg);margin:0;padding:12px 0 4px;font-size:.95rem;color:var(--mut)}
dialog{border:1px solid var(--line);border-radius:12px;background:var(--card);color:var(--fg);max-width:420px;width:92%;max-height:90vh;overflow:auto}
dialog textarea,dialog input,dialog select{width:100%;margin-top:8px}dialog input[type=checkbox]{width:auto}
dialog h3{margin:12px 0 4px;font-size:1rem}dialog ul{margin:0;padding-left:20px}
.cg{display:grid;grid-template-columns:repeat(7,1fr);gap:4px;margin:8px 0}.ch{text-align:center;font-size:12px}
.cd{min-height:64px;border:1px solid var(--line);border-radius:8px;padding:4px;font-size:11px;overflow:hidden;cursor:pointer;background:var(--card)}
.cd b{display:block;font-size:12px}.cd span{display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.cd.t{border:2px solid var(--acc)}.cd.s{outline:2px solid var(--acc)}.cd.e{border:0;background:none;cursor:default}
@media(pointer:coarse){button,select,input:not([type=checkbox]){min-height:44px}button.x{padding:12px 14px}}
`;document.head.appendChild(s)})();
