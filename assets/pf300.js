'use strict';
const box=document.querySelector('input[type=search]');
if(box){
 const fold=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').trim();
 const items=Array.from(document.querySelectorAll('details'),e=>[e,fold(e.textContent)]);
 function update(){
  const words=fold(box.value).split(/\s+/);let n=0;
  for(const [el,s] of items){el.hidden=!words.every(w=>s.includes(w));if(!el.hidden)n++;}
  document.querySelector('[data-n]').textContent=n;
  for(const h of document.querySelectorAll('[data-head]'))h.hidden=!h.parentNode.querySelector('details:not([hidden])');
 }
 box.addEventListener('input',update);
 document.querySelector('button').addEventListener('click',()=>{box.value='';update();box.focus()});
 update();
}
