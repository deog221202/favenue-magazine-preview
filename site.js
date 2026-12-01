// FAVENUE Magazine interactions
(function(){
  // date
  var d = document.getElementById('today');
  if (d) d.textContent = new Date().toLocaleDateString('en-US',{weekday:'long',year:'numeric',month:'long',day:'numeric',timeZone:'America/New_York'});

  // sticky compact header
  var st = document.getElementById('sticky'), mast = document.querySelector('.mast, .art-mast');
  function onScroll(){
    if (st && mast) st.classList.toggle('show', window.scrollY > mast.offsetTop + mast.offsetHeight);
    var p = document.getElementById('progress'), a = document.querySelector('.prose');
    if (p && a){
      var r = a.getBoundingClientRect(), h = a.offsetHeight - window.innerHeight * .6;
      p.style.width = Math.max(0, Math.min(100, (-r.top + window.innerHeight * .3) / h * 100)) + '%';
    }
  }
  window.addEventListener('scroll', onScroll, {passive:true}); onScroll();

  // drawer
  var dr = document.getElementById('drawer');
  document.querySelectorAll('[data-open]').forEach(function(b){ b.addEventListener('click', function(){ dr.classList.add('open'); }); });
  document.querySelectorAll('[data-close]').forEach(function(b){ b.addEventListener('click', function(){ dr.classList.remove('open'); }); });

  // map street lines
  var g = document.getElementById('streets');
  if (g){ for (var y = -200; y <= 1000; y += 30){ var l = document.createElementNS('http://www.w3.org/2000/svg','line'); l.setAttribute('x1',-200); l.setAttribute('x2',800); l.setAttribute('y1',y); l.setAttribute('y2',y); g.appendChild(l);} }

  // reveal on scroll
  var els = document.querySelectorAll('.rv');
  if ('IntersectionObserver' in window){
    var io = new IntersectionObserver(function(es){ es.forEach(function(e){ if (e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target);} }); }, {rootMargin:'0px 0px -8% 0px'});
    els.forEach(function(e){ io.observe(e); });
  } else els.forEach(function(e){ e.classList.add('in'); });
})();
