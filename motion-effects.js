(function(){
  let last=window.scrollY,velocity=0;function onScroll(){const now=window.scrollY;velocity+=(now-last-velocity)*.14;last=now;document.documentElement.style.setProperty('--scroll-velocity',Math.min(Math.abs(velocity),18));document.querySelectorAll('.depth-image').forEach(el=>{el.style.transform=`translateY(${Math.max(-12,Math.min(12,velocity*.5))}px) scale(1.035)`})}window.addEventListener('scroll',onScroll,{passive:true});
  document.querySelectorAll('.magnetic').forEach(el=>el.addEventListener('pointermove',e=>{const r=el.getBoundingClientRect();el.style.transform=`translate(${(e.clientX-r.left-r.width/2)*.12}px,${(e.clientY-r.top-r.height/2)*.12}px)`}));document.querySelectorAll('.magnetic').forEach(el=>el.addEventListener('pointerleave',()=>el.style.transform=''));
})();
