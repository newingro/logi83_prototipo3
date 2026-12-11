/* Logi83, sito vetrina: intestazione, menu a cassetto, comparsa delle sezioni, contatori, modulo di contatto (non invia dati). */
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

/* voce di menu della sezione visibile */
const links=$$('.nv a');
if('IntersectionObserver' in window){
 const so=new IntersectionObserver(es=>es.forEach(en=>{if(en.isIntersecting)links.forEach(a=>a.classList.toggle('on',a.getAttribute('href')==='#'+en.target.id))}),{rootMargin:'-45% 0px -50% 0px'});
 links.forEach(a=>{const s=$(a.getAttribute('href'));if(s)so.observe(s)})}

/* comparsa leggera delle sezioni (il CSS la applica solo senza prefers-reduced-motion) */
const rv=$$('.rv');
if(RM||!('IntersectionObserver' in window))rv.forEach(el=>el.classList.add('in'));
else{const io=new IntersectionObserver(es=>es.forEach(en=>{if(en.isIntersecting){en.target.classList.add('in');io.unobserve(en.target)}}),{threshold:.12,rootMargin:'0px 0px -6% 0px'});
 rv.forEach(el=>io.observe(el))}

/* contatori dei numeri */
if(!RM&&'IntersectionObserver' in window){
 const co=new IntersectionObserver(es=>es.forEach(en=>{if(!en.isIntersecting)return;co.unobserve(en.target);const el=en.target,n=+el.dataset.n,t0=performance.now();
  const step=t=>{const k=Math.min(1,(t-t0)/1600);el.textContent=Math.round(n*(1-(1-k)**3));if(k<1)requestAnimationFrame(step)};el.textContent='0';requestAnimationFrame(step)}),{threshold:.6});
 $$('[data-n]').forEach(el=>co.observe(el))}

/* schede servizi: aprono il dettaglio del servizio */
const openSvc=h=>{const d=h&&/^#svc-\d$/.test(h)&&$(h);if(d)d.open=true};
document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#svc-"]');if(a)openSvc(a.getAttribute('href'))});
openSvc(location.hash);

/* modulo di contatto: convalida e conferma, nessun invio */
const f=$('#form'),ok=$('#ok');
const rules={
 nome:v=>v.trim().length>=2||'Indicate nome e cognome.',
 email:v=>!v.trim()?'Indicate l’email.':(/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim())||'L’email non sembra corretta, ad esempio nome@azienda.it.'),
 telefono:v=>!v.trim()||/^[+()\d\s.\/-]{6,20}$/.test(v.trim())||'Il numero di telefono non sembra corretto.',
 messaggio:v=>v.trim().length>=10||'Scrivete un messaggio di almeno 10 caratteri.'};
function check(el){let msg='';
 if(el.type==='checkbox')msg=el.checked?'':'Per inviare il messaggio serve il consenso al trattamento dei dati.';
 else{const r=rules[el.name](el.value);msg=r===true?'':r}
 $('#'+el.getAttribute('aria-describedby')).textContent=msg;
 el.setAttribute('aria-invalid',msg?'true':'false');return !msg}
const fields=[...f.elements].filter(el=>el.name);
fields.forEach(el=>el.addEventListener(el.type==='checkbox'?'change':'blur',()=>{if(el.type==='checkbox'||el.value||el.hasAttribute('aria-invalid'))check(el)}));
fields.forEach(el=>el.addEventListener('input',()=>{if(el.getAttribute('aria-invalid')==='true')check(el)}));
f.addEventListener('submit',e=>{e.preventDefault();ok.classList.remove('on');ok.textContent='';
 const bad=fields.filter(el=>!check(el));
 if(bad.length){bad[0].focus();return}
 const b=document.createElement('b');b.textContent='Grazie, '+f.elements.nome.value.trim().split(/\s+/)[0]+'!';
 ok.append(b,'Abbiamo ricevuto il vostro messaggio: vi risponderemo al più presto, per email o per telefono.');
 ok.classList.add('on');f.reset();fields.forEach(el=>el.removeAttribute('aria-invalid'));ok.focus()});
})();
