// ---------- Gratis und Pro. Nur wer die Runde startet, braucht Pro; alle anderen spielen gratis mit ----------
const NAT=()=>window.NATIV,PK9='schluckauf-pro';
let pro9=(()=>{try{return localStorage.getItem(PK9)==='1'}catch(e){return false}})();
const setPro=v=>{pro9=v;try{localStorage.setItem(PK9,v?'1':'')}catch(e){}if(!$('home').hidden)drawMG()};
const FREI9=new Set(['fremde','freunde','never','race','mix','real','d:box','d:tau','d:ohr','c:maex','c:bus']);
const zu9=m=>!pro9&&!FREI9.has(m)&&m[0]+m[1]!=='k:';
const proAb=()=>{if(NAT())NAT().hat().then(v=>{if(v!==pro9)setPro(v)}).catch(()=>{})};
setTimeout(proAb,1200);document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')proAb()});
const PL9=['Beizentour, das ganze Brettspiel','Alle 13 Duelle und alle 7 Kartenspiele','Beste Freunde und Active Party','Alle Minigames einzeln wählbar'];
function shop9(){stOff();const e=dlg('Schluckauf Pro',`<button class="wx" aria-label="Schliessen">×</button><h2>Schluckauf Pro</h2><ul class="pl9">${PL9.map(x=>`<li>${x}</li>`).join('')}</ul><p>Einmal zahlen, kein Abo. Nur der Host braucht Pro, alle anderen spielen gratis mit.</p><p class="lbe" role="alert"></p><button class="dark ka9" disabled>Preis wird geladen …</button><button class="wh9">Kauf wiederherstellen</button><button class="ds9">Datenschutz</button>`),q=s=>e.querySelector(s),f=t=>{if(q('.lbe'))q('.lbe').textContent=t},ok=()=>{setPro(true);e.remove();toast('Pro ist frei','Alles ist offen. Viel Spass!',2200)};
 q('.wx').onclick=()=>e.remove();q('.ds9').onclick=()=>open9(SLK_CFG.datenschutz);
 const preis=()=>NAT().preis().then(p=>{const b=q('.ka9');b.disabled=false;b.textContent='Pro kaufen für '+p}).catch(()=>{q('.ka9').textContent='Store nicht erreichbar';f('Der Store antwortet gerade nicht. Prüfe dein Internet.')});preis();
 q('.ka9').onclick=async()=>{const b=q('.ka9');b.disabled=true;f('');try{if(await NAT().kaufen())return ok();f('Der Kauf ist noch nicht bestätigt. Sobald der Store ihn freigibt, wird Pro automatisch freigeschaltet.')}catch(x){f(/cancel|abgebrochen/i.test(String(x&&x.message))?'Kauf abgebrochen.':'Der Kauf hat nicht geklappt. Es wurde nichts freigeschaltet.')}b.disabled=false};
 q('.wh9').onclick=async()=>{f('Einen Moment …');try{await NAT().zurueck()?ok():f('Für dieses Store-Konto gibt es noch keinen Kauf.')}catch(x){f('Wiederherstellen hat nicht geklappt. Versuch es nochmals.')}}}
const open9=u=>window.open(u,NAT()?'_system':'_blank');
// Mitspiel-Seite im Browser: nur beitreten, Runden starten geht in der App
function hol9(){const l=[['appstore','App Store'],['playstore','Google Play']].filter(x=>SLK_CFG[x[0]]),e=dlg('App holen',`<button class="wx" aria-label="Schliessen">×</button><h2>Eigene Runde? Hol dir die App</h2><p>Im Browser kannst du gratis bei anderen mitspielen. Eine eigene Runde startest du in der App.</p>${l.map(x=>`<button data-l9="${x[0]}">${x[1]}</button>`).join('')||'<p>Die App kommt bald in den App Store und zu Google Play.</p>'}`);e.querySelector('.wx').onclick=()=>e.remove();e.querySelectorAll('[data-l9]').forEach(b=>b.onclick=()=>open9(SLK_CFG[b.dataset.l9]))}
const halt9=m=>{if(!NAT()){hol9();return true}if(m&&zu9(m)){shop9();return true}return false};
