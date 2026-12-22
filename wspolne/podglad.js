/* Podglad: formularze i telefony sa wylaczone, a ekran porownania moze przewijac strone do wybranego miejsca. */
(function(){
  var t,box,skok=0,otw=null;
  if(parent!==window){var st=document.createElement('style');st.textContent='html{scrollbar-width:none}.reveal-up,.reveal-left,.reveal-right,.fade-in,.advantages-image-container,.advantages-content{opacity:1!important;transform:none!important}';document.head.appendChild(st)}
  function info(m){if(!box){box=document.createElement('div');box.className='pg-info';box.setAttribute('role','status');document.body.appendChild(box)}
    box.textContent=m;box.classList.add('on');clearTimeout(t);t=setTimeout(function(){box.classList.remove('on')},2600)}
  document.addEventListener('submit',function(e){e.preventDefault();e.stopImmediatePropagation();info('To podgląd. Formularz niczego nie wysyła.')},true);
  document.addEventListener('click',function(e){
    var a=e.target.closest&&e.target.closest('[data-demo]');if(!a)return;e.preventDefault();e.stopPropagation();
    info(a.dataset.demo==='tel'?'To podgląd. Na prawdziwej stronie zaczyna się rozmowa.':a.dataset.demo==='film'?'Tu będzie film. Trzeba go jeszcze nagrać.':a.dataset.demo==='mail'?'To podgląd. Na prawdziwej stronie otwiera się e-mail.':'To podgląd. Ten link działa na prawdziwej stronie.')
  },true);
  // strzalki lewo/prawo dzialaja na ekranie porownania takze po kliknieciu w telefon
  if(parent!==window)addEventListener('keydown',function(e){if(e.ctrlKey||e.altKey||e.metaKey||!/^(ArrowLeft|ArrowRight|Escape)$/.test(e.key))return;
    if(e.target.closest&&e.target.closest('input,textarea,select,.po-rzad,[role=slider],[data-slider]'))return;parent.postMessage({typ:'klawisz',k:e.key},'*')});
  addEventListener('message',function(e){
    var d=e.data;if(!d||d.typ!=='idz')return;var el=d.cel==='gora'?document.body:document.querySelector(d.cel);if(!el)return;
    // sekcja otwarta przez poprzedni skok zamyka sie; otwartych recznie nie ruszamy
    var dt=el.closest&&el.closest('details');if(otw&&otw!==dt)otw.open=false;if(otw!==dt)otw=null;
    if(dt){if(!dt.open){dt.open=true;otw=dt}el=dt}
    // obrazki doczytuja sie po skoku i przesuwaja strone, wiec poprawiamy pozycje, dopoki sie nie ustali (chyba ze ktos sam przewija)
    var nr=++skok,ile=0;['wheel','touchstart','pointerdown','keydown'].forEach(function(z){addEventListener(z,function(){if(nr===skok)skok++},{once:true,passive:true})});
    (function ustaw(){if(nr!==skok)return;var y=d.cel==='gora'?0:Math.max(0,el.getBoundingClientRect().top+scrollY-(d.odstep||64));
      if(Math.abs(y-scrollY)>3)scrollTo({top:y,behavior:'instant'});if(++ile<16)setTimeout(ustaw,ile<6?120:250)})()
  });
})();
