(()=>{
 'use strict';
 const el=id=>document.getElementById(id);
 const dialog=el('diagnostic'), step=el('diag-step'), heading=el('diag-question'), options=el('diag-options'), result=el('diag-result'), back=el('diag-back'), ticket=el('diag-ticket');
 // Keep the first checks observational. The linked exercises remain fictitious even when the answers point to a different cause.
 const labs={
  wifi:{name:'Wi-Fi sans Internet', title:'Internet ne marche pas', question:'Qu’est-ce qui est inaccessible ?', answers:[
   ['Plusieurs sites ou applications','Sur le poste touché, consulte les propriétés IP pour vérifier si une adresse et une passerelle ont été attribuées.'],
   ['Un seul site ou service','Essaie le même site depuis un autre poste autorisé. Si le reste fonctionne, la panne peut être limitée à ce service.'],
   ['Je ne sais pas','Essaie deux sites ou services autorisés pour déterminer si la panne touche toute la connexion.']
  ], shared:'Si plusieurs postes sont touchés, vérifie s’ils utilisent le même réseau et consulte les avis d’incident avant de changer leurs réglages.',unknown:'Vérifie d’abord si un autre poste relié au même réseau est touché.'},
  print:{name:'Impression bloquée', title:'L’imprimante n’imprime pas', question:'Que vois-tu dans la file d’impression ?', answers:[
   ['Le document est en attente ou la file est en pause','Vérifie l’état de la file et le premier document bloqué, sans supprimer les travaux des autres.'],
   ['L’imprimante est indiquée hors ligne','Vérifie que l’imprimante sélectionnée est la bonne, puis regarde son écran et sa connexion.'],
   ['Je n’ai pas encore vérifié','Ouvre la file de l’imprimante sélectionnée et note l’état du document.']
  ], shared:'Si plusieurs postes sont touchés, commence par vérifier l’état de l’imprimante partagée ou les avis d’incident.',unknown:'Vérifie si une deuxième personne peut imprimer sur la même imprimante.'},
  share:{name:'Lecteur S: disparu', title:'Un dossier partagé est inaccessible', question:'Que vois-tu dans l’Explorateur Windows ?',answers:[
   ['Le lecteur réseau a disparu','Vérifie le lecteur dans « Ce PC » et confirme le chemin du partage avant toute reconnexion.'],
   ['Le lecteur est présent, mais l’accès est refusé','Note le message exact et vérifie le chemin et les droits attendus auprès du responsable. Ne change pas les permissions au hasard.'],
   ['Je n’ai pas encore vérifié','Ouvre « Ce PC » pour distinguer un lecteur manquant d’un lecteur visible mais inaccessible.']
  ],shared:'Si plusieurs personnes sont touchées, compare le chemin utilisé et consulte les avis d’incident avant de reconnecter les lecteurs.',unknown:'Vérifie si une autre personne autorisée peut ouvrir ce même partage.'}
 };
 let page=0,key=null,scope=null,answer=null;
 function draw(focus=true){
   options.replaceChildren();result.hidden=page!==3;ticket.hidden=page!==3;back.hidden=page===0;
   const lab=labs[key];
   const button=(label,action)=>{const n=document.createElement('button');n.type='button';n.textContent=label;n.addEventListener('click',action);options.append(n);};
   step.textContent=page===3?'Bilan · premier test':`Étape ${page+1} sur 3`;
   if(page===0){
     heading.textContent='Quel est le symptôme ?';
     for(const [id,item] of Object.entries(labs))button(item.title,()=>{key=id;scope=null;answer=null;page=1;draw();});
   }else if(page===1){
     heading.textContent='Combien de postes ou de personnes sont touchés ?';
     ['Un seul','Plusieurs','Je ne sais pas'].forEach((label,i)=>button(label,()=>{scope=i;answer=null;page=2;draw();}));
   }else if(page===2){
     heading.textContent=lab.question;
     lab.answers.forEach(([label],i)=>button(label,()=>{answer=i;page=3;draw();}));
   }else{
     heading.textContent='Premier contrôle à faire';
     result.textContent=[scope===1?lab.shared:scope===2?lab.unknown:'',lab.answers[answer][1],`Pour pratiquer : « ${lab.name} ». Le scénario peut avoir une cause différente.`].filter(Boolean).join(' ');
   }
   if(focus)heading.focus();
 }
 el('diag-open').addEventListener('click',()=>{page=0;key=null;scope=null;answer=null;draw(false);dialog.showModal();heading.focus();});
 back.addEventListener('click',()=>{if(page>0){page--;draw();}});
 ticket.addEventListener('click',()=>{if(page!==3||!key)return;const id='case-'+key;dialog.close();el(id).click();});
})();
