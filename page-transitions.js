(function(){
  const curtain=document.createElement('div');curtain.className='page-curtain';curtain.innerHTML='<span>ELVARÉ</span>';document.body.appendChild(curtain);
  document.querySelectorAll('a[data-transition]').forEach(link=>link.addEventListener('click',e=>{const url=link.href;if(!url||url.startsWith('mailto:')||link.target==='_blank')return;e.preventDefault();curtain.classList.add('is-leaving');setTimeout(()=>{if(document.startViewTransition){document.startViewTransition(()=>location.href=url)}else location.href=url},420)}));
  window.addEventListener('pageshow',()=>requestAnimationFrame(()=>curtain.classList.remove('is-leaving')));
})();
