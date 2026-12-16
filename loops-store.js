(function(){
  const stage=document.querySelector('#loop-stage');if(!stage)return;
  const cards=[...stage.querySelectorAll('.loop-card')];let active=0,dragging=false,startX=0,rotation=0;
  function render(){cards.forEach((card,i)=>{const offset=(i-active+cards.length)%cards.length;const angle=offset*120;card.style.setProperty('--loop-angle',angle+'deg');card.classList.toggle('is-active',i===active)});stage.style.setProperty('--loop-rotation',rotation+'deg')}
  function select(i){active=(i+cards.length)%cards.length;rotation-=120;render()}
  cards.forEach((card,i)=>card.addEventListener('click',()=>{if(!dragging)select(i)}));
  stage.addEventListener('pointerdown',e=>{dragging=false;startX=e.clientX;stage.setPointerCapture(e.pointerId)});stage.addEventListener('pointermove',e=>{if(Math.abs(e.clientX-startX)>10)dragging=true});stage.addEventListener('pointerup',e=>{const delta=e.clientX-startX;if(Math.abs(delta)>35)select(active+(delta<0?1:-1));setTimeout(()=>dragging=false,40)});
  document.querySelector('[data-loop-next]')?.addEventListener('click',()=>select(active+1));document.querySelector('[data-loop-prev]')?.addEventListener('click',()=>select(active-1));render();
})();
