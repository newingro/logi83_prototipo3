/* Logi83, sito vetrina: intestazione, menu a cassetto, contatori, moduli (convalida e conferma, nessun invio). */
(()=>{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;

/* intestazione: trasparente sulla foto, chiara dopo lo scorrimento */
const hd=$('#hd');
const onS=()=>hd.classList.toggle('sc',scrollY>40);
addEventListener('scroll',onS,{passive:true});onS();

/* menu a cassetto su telefono */
const burg=$('.burg'),drw=$('#drw');drw.inert=true;
function setMenu(open){burg.setAttribute('aria-expanded',open);burg.setAttribute('aria-label',open?'Chiudi il menu':'Apri il menu');
 drw.classList.toggle('on',open);drw.inert=!open;hd.classList.toggle('mo',open);document.documentElement.style.overflow=open?'hidden':''}
burg.addEventListener('click',()=>setMenu(burg.getAttribute('aria-expanded')!=='true'));
drw.addEventListener('click',e=>{if(e.target.closest('a'))setMenu(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&drw.classList.contains('on')){setMenu(false);burg.focus()}});
matchMedia('(min-width:1100px)').addEventListener('change',e=>{if(e.matches)setMenu(false)});

/* voce di menu della sezione visibile (solo in home, dove i link sono ancore) */
const links=$$('.nv a');
if('IntersectionObserver' in window){
 const so=new IntersectionObserver(es=>es.forEach(en=>{if(en.isIntersecting)links.forEach(a=>a.classList.toggle('on',a.getAttribute('href')==='#'+en.target.id))}),{rootMargin:'-45% 0px -50% 0px'});
 links.forEach(a=>{const h=a.getAttribute('href');const s=h[0]==='#'&&$(h);if(s)so.observe(s)})}

/* contatori dei numeri (il valore finale è già nella pagina) */
const fmt=n=>n.toLocaleString('it-IT');
if(!RM&&'IntersectionObserver' in window){
 const co=new IntersectionObserver(es=>es.forEach(en=>{if(!en.isIntersecting)return;co.unobserve(en.target);const el=en.target,n=+el.dataset.n,t0=performance.now();
  const step=t=>{const k=Math.min(1,(t-t0)/1600);el.textContent=fmt(Math.round(n*(1-(1-k)**3)));if(k<1)requestAnimationFrame(step)};el.textContent='0';requestAnimationFrame(step)}),{threshold:.6});
 $$('[data-n]').forEach(el=>co.observe(el))}

/* moduli: convalida e conferma, nessun invio. Ogni modulo .vf ha la sua conferma (data-ok). */
const MSG={email:'Indica un’email valida, ad esempio nome@azienda.it.',tel:'Il numero di telefono non sembra corretto.',privacy:'Serve il consenso per ricontattarti.',select:'Scegli una voce.',req:'Campo obbligatorio.'};
function check(el){const v=(el.value||'').trim();let m='';
 if(el.type==='checkbox'){if(el.required&&!el.checked)m=MSG.privacy}
 else if(el.required&&!v)m=el.tagName==='SELECT'?MSG.select:el.type==='email'?MSG.email:MSG.req;
 else if(v&&el.type==='email'&&!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v))m=MSG.email;
 else if(v&&el.type==='tel'&&!/^[+()\d\s.\/-]{6,20}$/.test(v))m=MSG.tel;
 const er=document.getElementById(el.getAttribute('aria-describedby'));if(er)er.textContent=m;
 el.setAttribute('aria-invalid',m?'true':'false');return !m}
window.dataLayer=window.dataLayer||[];
$$('form.vf').forEach(f=>{
 const fields=[...f.elements].filter(el=>el.name&&el.type!=='hidden'&&el.type!=='submit');
 fields.forEach(el=>{el.addEventListener(el.type==='checkbox'||el.tagName==='SELECT'?'change':'blur',()=>{if(el.type==='checkbox'||el.tagName==='SELECT'||el.value||el.hasAttribute('aria-invalid'))check(el)});
  el.addEventListener('input',()=>{if(el.getAttribute('aria-invalid')==='true')check(el)})});
 f.addEventListener('submit',e=>{e.preventDefault();
  const bad=fields.filter(el=>!check(el));if(bad.length){bad[0].focus();return}
  const d={};fields.forEach(el=>{if(el.type!=='checkbox')d[el.name]=el.value.trim()});
  if(f.dataset.event)dataLayer.push({event:f.dataset.event,pagina:location.pathname,modulo:f.dataset.kind,servizio:d.servizio||undefined});
  const ok=document.getElementById(f.dataset.ok),p=ok.querySelector('[data-ok]'),nome=(d.nome||'').split(/\s+/)[0];
  if(nome&&!p.dataset.done){p.textContent=nome+', '+p.textContent.charAt(0).toLowerCase()+p.textContent.slice(1);p.dataset.done=1}
  f.hidden=true;ok.hidden=false;ok.focus()})});
})();
