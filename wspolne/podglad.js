/* Podglad: formularze i telefony sa wylaczone, a ekran porownania moze przewijac strone do wybranego miejsca. */
(function(){
  var t,box;
  function info(m){if(!box){box=document.createElement('div');box.className='pg-info';box.setAttribute('role','status');document.body.appendChild(box)}
    box.textContent=m;box.classList.add('on');clearTimeout(t);t=setTimeout(function(){box.classList.remove('on')},2600)}
  document.addEventListener('submit',function(e){e.preventDefault();e.stopImmediatePropagation();info('To podgląd. Formularz niczego nie wysyła.')},true);
  document.addEventListener('click',function(e){
    var a=e.target.closest&&e.target.closest('[data-demo]');if(!a)return;e.preventDefault();e.stopPropagation();
    info(a.dataset.demo==='tel'?'To podgląd. Na prawdziwej stronie zaczyna się rozmowa.':a.dataset.demo==='film'?'Tu będzie film. Trzeba go nagrać z Patrykiem.':a.dataset.demo==='mail'?'To podgląd. Na prawdziwej stronie otwiera się e-mail.':'To podgląd. Ten link działa na prawdziwej stronie.')
  },true);
  addEventListener('message',function(e){
    var d=e.data;if(!d||d.typ!=='idz')return;var el=d.cel==='gora'?document.body:document.querySelector(d.cel);if(!el)return;
    if(el.closest){var dt=el.closest('details');if(dt){dt.open=true;el=dt}}
    var y=d.cel==='gora'?0:el.getBoundingClientRect().top+scrollY-(d.odstep||64);
    scrollTo({top:y,behavior:'auto'});setTimeout(function(){var y2=d.cel==='gora'?0:el.getBoundingClientRect().top+scrollY-(d.odstep||64);scrollTo({top:y2,behavior:'auto'})},350)
  });
})();
