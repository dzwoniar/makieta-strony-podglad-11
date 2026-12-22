/* Rozwijane sekcje, rzedy przesuwane palcem, "Wiecej" w opiniach, zaznaczenie w menu. */
(function(){
  function cel(h){try{return h&&h.length>1?document.querySelector(h):null}catch(e){return null}}
  function otworz(el){for(var d=el&&el.closest('details');d;d=d.parentElement&&d.parentElement.closest('details'))d.open=true;
    if(el&&el.id==='wiecej')return}
  // link do sekcji, ktora jest zwinieta: najpierw rozwin, potem przewin
  document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[href^="#"]');if(!a||a.dataset.demo)return;var el=cel(a.getAttribute('href'));if(!el)return;
    otworz(el);var c=el.closest('details.po-d')||el,ruch=0;e.preventDefault();
    // strona Rodaka ma wlasny skrypt, ktory przewija za daleko: przy zwinietych sekcjach przewijamy tylko my
    if(document.body.dataset.klient==='rodak'&&c!==el){e.stopImmediatePropagation();if(a.closest('#mobilePanel'))document.getElementById('mobilePanelOverlay').click()}
    function h(){var n=document.querySelector('.navbar-container')||document.querySelector('.navbar,.site-header');return n?Math.max(0,n.getBoundingClientRect().bottom)+8:8}
    function stop(){ruch=1}['wheel','touchstart','keydown'].forEach(function(z){addEventListener(z,stop,{once:true,passive:true})});
    setTimeout(function(){scrollTo({top:c.getBoundingClientRect().top+scrollY-h(),behavior:'smooth'})},60);
    // obrazki doczytuja sie po drodze i przesuwaja strone, wiec na koncu sprawdzamy, czy trafilismy
    [1500,2300].forEach(function(t){setTimeout(function(){if(!ruch&&Math.abs(c.getBoundingClientRect().top-h())>24)scrollTo({top:c.getBoundingClientRect().top+scrollY-h(),behavior:'smooth'})},t)})},true);
  document.querySelectorAll('.po-g').forEach(function(k){var t=k.querySelector('.po-gt'),b=k.querySelector('.po-gw');
    function mierz(){if(!k.classList.contains('cala'))b.hidden=t.scrollHeight<=t.clientHeight+2}mierz();addEventListener('load',mierz);
    b.addEventListener('click',function(){var c=k.classList.toggle('cala');b.textContent=c?'Zwiń':'Więcej';var r=k.closest('.po-rzad');if(r)r.classList.toggle('otw',!!r.querySelector('.cala'))})});
  document.querySelectorAll('.po-rzad').forEach(function(r){var s=document.createElement('div');s.className='po-strz';
    s.innerHTML='<button type="button" aria-label="Poprzednie">←</button><button type="button" aria-label="Następne">→</button>';r.after(s);
    var b=s.children;function st(){b[0].disabled=r.scrollLeft<8;b[1].disabled=r.scrollLeft+r.clientWidth>r.scrollWidth-8}st();r.addEventListener('scroll',st,{passive:true});
    [0,1].forEach(function(i){b[i].onclick=function(){r.scrollBy({left:(i?1:-1)*r.clientWidth*.9,behavior:'smooth'})}})});
  var l=[].slice.call(document.querySelectorAll('.po-nav a,.po-lewo a'));
  if(l.length&&'IntersectionObserver'in window){var o=new IntersectionObserver(function(es){es.forEach(function(x){l.forEach(function(a){if(a.getAttribute('href')==='#'+x.target.id)a.classList.toggle('tu',x.isIntersecting)})})},{rootMargin:'-35% 0px -60% 0px'});
    l.forEach(function(a){var e=cel(a.getAttribute('href'));if(e)o.observe(e)})}
})();
