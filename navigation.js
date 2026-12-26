(() => {
  const sections=[...document.querySelectorAll('main > section')];
  const langs=[...document.querySelectorAll('.langs a')];
  function render(focus=false){
    const hash=location.hash.slice(1);
    const id=sections.some(s=>s.id===hash)?hash:'home';
    for(const s of sections)s.hidden=s.id!==id;
    langs.forEach(a=>a.href=a.getAttribute('data-page')+(id==='home'?'':'#'+id));
    const active=document.getElementById(id);
    if(focus){active.querySelector('h1').focus({preventScroll:true});window.scrollTo(0,0);}
  }
  window.addEventListener('hashchange',()=>render(true));
  render();
})();
