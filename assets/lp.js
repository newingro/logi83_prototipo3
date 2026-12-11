/* Logi83, landing delle campagne: modulo breve con convalida, conferma, eventi in dataLayer e attribuzione degli annunci.
   Il modulo non invia dati: l'invio reale va aggiunto in send(). */
(()=>{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];

/* attribuzione: gclid, gbraid, wbraid, utm_* e kw. Con il consenso «Marketing» (cookie l83_consent, letto da consent.js
   in window.L83_C) resta in memoria per la visita (sessionStorage); senza, vale solo sulla pagina di arrivo. */
const KEYS=['gclid','gbraid','wbraid','utm_source','utm_medium','utm_campaign','utm_term','utm_content','kw'];
const mkt=()=>!!(window.L83_C&&window.L83_C.m);
const AT=(()=>{let a={};try{if(mkt())a=JSON.parse(sessionStorage.getItem('l83-at')||'{}')}catch(e){}
 const q=new URLSearchParams(location.search),n={};KEYS.forEach(k=>{const v=q.get(k);if(v&&(k!=='kw'||/^[a-z0-9-]{1,60}$/.test(v)))n[k]=v.slice(0,200)});
 if(Object.keys(n).length)a=Object.assign(n,{landing:location.pathname});return a})();
const keep=()=>{try{if(mkt()&&Object.keys(AT).length)sessionStorage.setItem('l83-at',JSON.stringify(AT));else if(!mkt())sessionStorage.removeItem('l83-at')}catch(e){}};
keep();document.addEventListener('l83:consent',keep);
window.L83_AT=AT;
/* conversioni Google Ads: incollare qui 'AW-XXXXXXXXX/etichetta' quando l'account le avrà; vuoto = solo eventi in dataLayer */
window.L83_ADS=window.L83_ADS||{lead:'',corso:'',call:''};
window.dataLayer=window.dataLayer||[];

/* clic sul numero di telefono */
document.addEventListener('click',e=>{if(!e.target.closest('a[href^="tel:"]'))return;
 dataLayer.push(Object.assign({event:'click_to_call',pagina:location.pathname},AT));
 if(L83_ADS.call&&window.gtag)gtag('event','conversion',{send_to:L83_ADS.call})});

/* barra fissa su telefono: nascosta quando il modulo è sullo schermo */
const bar=$('#lbar'),box=$('#lpform');
if(bar&&box&&'IntersectionObserver' in window)new IntersectionObserver(es=>{const on=es[0].isIntersecting;bar.classList.toggle('off',on);bar.querySelectorAll('a').forEach(a=>a.tabIndex=on?-1:0)},{threshold:.15}).observe(box);

/* modulo */
const f=$('#lpf'),ok=$('#lpok');if(!f)return;
const CHI={'Un’azienda':'azienda','Un lavoratore o una lavoratrice':'lavoratore','Cerco lavoro in magazzino':'cerca_lavoro'};
let pre={};try{pre=JSON.parse(f.dataset.preset||'{}')}catch(e){}
if(window.LP_PRESET&&typeof window.LP_PRESET==='object')Object.assign(pre,window.LP_PRESET);   // variante ?kw= (solo dall'elenco in pagina)
Object.entries(pre).forEach(([k,v])=>{const el=f.elements[k];if(!el)return;const vals=Array.isArray(v)?v:[v];
 if(el instanceof RadioNodeList||el.type==='checkbox'||el.type==='radio')$$(`#lpf [name="${k}"]`).forEach(i=>{i.checked=vals.includes(i.value)});
 else if(el.tagName==='SELECT'){if([...el.options].some(o=>o.value===vals[0]||o.text===vals[0]))el.value=vals[0]}});

const msg=(t,el)=>{if(t==='privacy')return'Serve il consenso per ricontattarvi.';if(t==='email')return el.value.trim()?'L’email non sembra corretta, ad esempio nome@azienda.it.':'Indicate l’email.';
 if(t==='tel')return el.value.trim()?'Il numero di telefono non sembra corretto.':'Indicate un numero di telefono.';if(t==='grp')return'Scegliete almeno una voce.';if(el.tagName==='SELECT')return'Scegliete una voce.';return'Campo obbligatorio.'};
function check(el){let bad=false,t;
 if(el.classList&&el.classList.contains('grp')){t='grp';bad=el.hasAttribute('data-req')&&!el.querySelector('input:checked')}
 else if(el.type==='checkbox'){t='privacy';bad=el.required&&!el.checked}
 else{t=el.type;const v=el.value.trim();bad=el.required&&!v;
  if(!bad&&v&&t==='email')bad=!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
  if(!bad&&v&&t==='tel')bad=!/^[+()\d\s.\/-]{6,20}$/.test(v)}
 const id=el.getAttribute('aria-describedby'),er=id&&document.getElementById(id);if(er)er.textContent=bad?msg(t,el):'';
 el.setAttribute('aria-invalid',bad?'true':'false');return !bad}
const items=()=>[...f.querySelectorAll('.fld > input, .fld > select, fieldset.grp, .chk > input')];
items().forEach(el=>{const ev=el.tagName==='FIELDSET'||el.type==='checkbox'||el.tagName==='SELECT'?'change':'blur';
 el.addEventListener(ev,()=>{if(ev==='change'||el.value||el.hasAttribute('aria-invalid'))check(el)});
 if(el.tagName==='INPUT')el.addEventListener('input',()=>{if(el.getAttribute('aria-invalid')==='true')check(el)})});

function data(){const d={};new FormData(f).forEach((v,k)=>{if(k in d)d[k]=[].concat(d[k],v);else d[k]=v});return d}
function send(d){/* prototipo: nessun invio. Qui andrà la chiamata al backend o al CRM. */return Promise.resolve()}
f.addEventListener('submit',e=>{e.preventDefault();
 const bad=items().filter(el=>!check(el));
 if(bad.length){const b=bad[0];(b.tagName==='FIELDSET'?b.querySelector('input'):b).focus();return}
 const d=data(),ev=f.dataset.event,params={pagina:f.dataset.src,tipo:f.dataset.kind};
 ['settore','area','posti','obiettivo','ordini','piattaforma','persone','mansione','sede'].forEach(k=>{if(d[k])params[k]=d[k]});
 if(d.chi)params.chi=CHI[d.chi]||d.chi;
 if(d.corsi)params.corsi=[].concat(d.corsi).join(', ');
 send(d).then(()=>{
  dataLayer.push(Object.assign({event:ev},params,AT));
  const cv=L83_ADS[{generate_lead:'lead',richiesta_corso:'corso'}[ev]];if(cv&&window.gtag)gtag('event','conversion',{send_to:cv});
  const p=ok.querySelector('[data-ok]'),nome=(d.nome||'').trim().split(/\s+/)[0];if(nome)p.textContent=nome+', '+p.textContent.charAt(0).toLowerCase()+p.textContent.slice(1);
  f.hidden=true;ok.hidden=false;ok.focus();if(bar)bar.classList.add('off')})});
})();
