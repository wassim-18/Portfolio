(()=>{
'use strict';
const el=id=>document.getElementById(id);
const controls=['open-beginner','open-desk','open-quiz'];
const keys=['share','print','wifi'];
const tips={
 wifi:'Consulte les propriétés IP. Une adresse qui commence par 169.254 indique ici que le poste n’a pas reçu ses paramètres réseau. Renouvelle le bail DHCP, puis ouvre la page de test.',
 print:'Imprime une page de test et vérifie l’état de la file. Si elle est en pause, reprends l’impression, puis imprime une autre page de test.',
 share:'Essaie d’ouvrir S:. Si le lecteur est absent, choisis « Connecter un lecteur réseau » et saisis le chemin indiqué dans le ticket ou le cahier du technicien. Rouvre ensuite S:.'
};
const host=el('desk-work').parentElement;
const detail=el('starter-detail');
let view='beginner',chosen=null;
const focus=id=>{const n=el(id);n.focus({preventScroll:true});n.scrollIntoView({block:'start'});};
const status=()=>{
 const s=el('desk-badge').textContent;
 if(chosen && view==='beginner' && s)el('status-'+chosen).textContent=s;
};
const decorate=()=>{
 for(const b of controls){
   const on=b===({beginner:'open-beginner',all:'open-desk',guided:'open-quiz'})[view];
   el(b).classList.toggle('primary',on);el(b).setAttribute('aria-pressed',String(on));
 }
 el('starter').hidden=view!=='beginner';
 el('desk').hidden=view!=='all';
 el('guided').hidden=view!=='guided';
 el('welcome').hidden=!!chosen;
 el('beginner-tip').hidden=view!=='beginner';
 el('desk-work').classList.toggle('onboarding',view==='beginner');
 el('desk-work').querySelector('.ticket-admin').open=view==='all';
 if(view==='beginner'&&chosen){ if(el('desk-work').parentElement!==detail) detail.append(el('desk-work')); }
 else if(el('desk-work').parentElement!==host) host.append(el('desk-work'));
 if(view==='beginner'&&chosen){el('beginner-hint').textContent=tips[chosen];}
};
const pick=k=>{
 chosen=k;
 el('open-desk').click();
 view='beginner';
 for(const key of keys)el('case-'+key).setAttribute('aria-current',key===k?'true':'false');
 const hints=el('beginner-tip').querySelector('details');if(hints)hints.open=false;
 const b=el('machine-picks').querySelectorAll('button')[keys.indexOf(k)];
 b.click();decorate();status();focus('desk-case');
};
for(const key of keys)el('case-'+key).addEventListener('click',()=>pick(key));
el('tour-start').addEventListener('click',()=>pick('wifi'));
el('open-beginner').addEventListener('click',()=>{chosen=null;view='beginner';for(const k of keys)el('case-'+k).removeAttribute('aria-current');decorate();});
el('open-desk').addEventListener('click',()=>{view='all';decorate();});
el('open-quiz').addEventListener('click',()=>{view='guided';decorate();});
new MutationObserver(status).observe(el('desk-badge'),{childList:true,subtree:true});
decorate();
})();
