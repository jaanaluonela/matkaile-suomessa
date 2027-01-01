/* Non-destructive progressive disclosure for the existing result cards. */
(()=>{'use strict';
function init(){
 const root=document.querySelector('#ms302-results,#municipality-results');
 if(!root)return;
 function enhance(card){
   const heading=card.querySelector(':scope > h2,:scope > strong');
   if(!heading||heading.querySelector('.ms-result-toggle'))return;
   const toggle=document.createElement('button');
   toggle.type='button';toggle.className='ms-result-toggle';toggle.setAttribute('aria-expanded','false');
   while(heading.firstChild)toggle.append(heading.firstChild);
   heading.append(toggle);heading.classList.add('ms-result-title');card.classList.add('ms-result-compact');
   if(card.matches('.ms302-result')){
     const distance=[...card.querySelectorAll(':scope > p')].find(p=>/km linnuntietä$/.test(p.textContent));
     distance?.classList.add('ms-result-distance');
   }
 }
 const scan=()=>root.querySelectorAll('.ms302-result,.stay').forEach(enhance);
 root.addEventListener('click',e=>{
   const card=e.target.closest('.ms-result-compact');if(!card||!root.contains(card))return;
   const toggle=card.querySelector('.ms-result-toggle');if(!toggle)return;
   if(e.target.closest('a,button,input,select,label,summary')&&!toggle.contains(e.target))return;
   const open=card.classList.toggle('ms-result-open');toggle.setAttribute('aria-expanded',String(open));
 });
 let queued=false;
 const observer=new MutationObserver(records=>{
   if(queued||!records.some(r=>[...r.addedNodes].some(n=>n.nodeType===1&&(n.matches?.('.stay,.ms302-result,h2,strong')||n.querySelector?.('.stay,.ms302-result')))))return;
   queued=true;queueMicrotask(()=>{queued=false;scan()});
 });
 observer.observe(root,{childList:true,subtree:true});scan();
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();