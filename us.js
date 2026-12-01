// US edition: Vogue-style menu (right panel, accordions, overlay)
(function(){
  var dr=document.getElementById('drawer');
  function setOpen(o){ document.body.classList.toggle('menu-open',o); if(dr) dr.classList.toggle('open',o); }
  document.querySelectorAll('[data-open]').forEach(function(b){ b.addEventListener('click',function(){ setOpen(true); }); });
  document.querySelectorAll('[data-close]').forEach(function(b){ b.addEventListener('click',function(){ setOpen(false); }); });
  document.addEventListener('keydown',function(e){ if(e.key==='Escape') setOpen(false); });
  document.querySelectorAll('.drawer a').forEach(function(a){ a.addEventListener('click',function(){ if(a.getAttribute('href').charAt(0)!=='#'||a.getAttribute('href').length>1) setOpen(false); }); });
  document.querySelectorAll('.drawer .acc > button').forEach(function(b){
    b.addEventListener('click',function(){ var li=b.parentNode, o=!li.classList.contains('on'); li.classList.toggle('on',o); b.setAttribute('aria-expanded',o); });
  });
})();
