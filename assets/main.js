/* Logi83, sito vetrina: intestazione, menu con tendina, menu a cassetto, dissolvenza delle sezioni, moduli (convalida e conferma, nessun invio). */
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

/* tendina «Servizi»: clic o tastiera; si chiude con Esc, clic fuori o uscendo con Tab. Su computer si apre anche al passaggio del mouse */
const dd=$('.dd'),ddb=$('.ddb'),ddp=$('#ddp');
if(dd&&ddb&&ddp){
 const set=o=>{ddb.setAttribute('aria-expanded',o);ddp.classList.toggle('on',o)};
 ddb.addEventListener('click',()=>set(ddb.getAttribute('aria-expanded')!=='true'));
 ddb.addEventListener('keydown',e=>{if(e.key==='ArrowDown'){e.preventDefault();set(true);ddp.querySelector('a').focus()}});
 ddp.addEventListener('keydown',e=>{const a=[...ddp.querySelectorAll('a')],i=a.indexOf(document.activeElement);
  if(e.key==='ArrowDown'){e.preventDefault();a[(i+1)%a.length].focus()}else if(e.key==='ArrowUp'){e.preventDefault();a[(i-1+a.length)%a.length].focus()}});
 dd.addEventListener('keydown',e=>{if(e.key==='Escape'&&ddb.getAttribute('aria-expanded')==='true'){e.stopPropagation();set(false);ddb.focus()}});
 dd.addEventListener('focusout',e=>{if(!dd.contains(e.relatedTarget))set(false)});
 document.addEventListener('click',e=>{if(!dd.contains(e.target))set(false)});
 let tm=0;dd.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'){clearTimeout(tm);set(true)}});
 dd.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse')tm=setTimeout(()=>set(false),180)})}

/* dissolvenza leggera: solo per le sezioni che entrano dal basso durante lo scorrimento; prima sono già visibili */
if(!RM&&'IntersectionObserver' in window){
 const io=new IntersectionObserver(es=>es.forEach(en=>{if(!en.isIntersecting)return;io.unobserve(en.target);
  if(en.boundingClientRect.top>innerHeight*.8)en.target.classList.add('fx')}),{threshold:0});
 $$('.rv').forEach(el=>io.observe(el))}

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
