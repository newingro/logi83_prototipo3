/* Logi83, sito vetrina: menu a cassetto, comparsa delle sezioni, modulo di contatto (non invia dati). */
(()=>{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];

/* menu a cassetto su telefono */
const burg=$('.burg'),drw=$('#drw'),scrim=$('#scrim');
function setMenu(open){burg.setAttribute('aria-expanded',open);burg.setAttribute('aria-label',open?'Chiudi il menu':'Apri il menu');
 drw.classList.toggle('on',open);scrim.classList.toggle('on',open);
 if(open)drw.querySelector('a').focus()}
burg.addEventListener('click',()=>setMenu(burg.getAttribute('aria-expanded')!=='true'));
scrim.addEventListener('click',()=>setMenu(false));
drw.addEventListener('click',e=>{if(e.target.closest('a'))setMenu(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&drw.classList.contains('on')){setMenu(false);burg.focus()}});
matchMedia('(min-width:1080px)').addEventListener('change',e=>{if(e.matches)setMenu(false)});

/* comparsa leggera delle sezioni (solo se l'utente non ha chiesto meno movimento: vedi il CSS) */
const rv=$$('.rv');
if('IntersectionObserver' in window){
 const io=new IntersectionObserver(es=>es.forEach(en=>{if(en.isIntersecting){en.target.classList.add('in');io.unobserve(en.target)}}),{rootMargin:'0px 0px -8% 0px'});
 rv.forEach(el=>io.observe(el))}
else rv.forEach(el=>el.classList.add('in'));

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
 const nome=f.elements.nome.value.trim().split(/\s+/)[0];
 const b=document.createElement('b');b.textContent='Grazie, '+nome+'!';
 ok.append(b,'Abbiamo ricevuto il vostro messaggio: vi risponderemo al più presto, per email o per telefono.');
 ok.classList.add('on');f.reset();fields.forEach(el=>el.removeAttribute('aria-invalid'));ok.focus()});
})();
