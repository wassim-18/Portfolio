'use strict';
const get=id=>document.getElementById(id);
const cards=[...document.querySelectorAll('.kb-card')];
const norm=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
const indexed=cards.map(c=>[c,norm(c.dataset.search)]);
function render(){
 const tokens=norm(get('kb-q').value).split(' ').filter(Boolean);
 const category=get('kb-category').value;
 let count=0;
 for(const [card,text] of indexed){card.hidden=!!(category&&card.dataset.category!==category)||!tokens.every(t=>text.includes(t));if(!card.hidden)count++;}
 get('kb-count').textContent=count+' fiche'+(count!==1?'s':'');
 get('kb-empty').hidden=!!count;
}
function openHash(){const target=cards.find(x=>'#'+x.id===location.hash);if(target){if(target.hidden){get('kb-q').value='';get('kb-category').value='';render();}target.open=true;target.scrollIntoView({block:'start'});}}
get('kb-q').addEventListener('input',render);get('kb-category').addEventListener('change',render);
get('kb-reset').addEventListener('click',()=>{get('kb-q').value='';get('kb-category').value='';render();get('kb-q').focus();});
window.addEventListener('hashchange',openHash);render();openHash();
