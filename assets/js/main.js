(function(){
  var $=function(s){return document.querySelector(s)};
  var $$=function(s){return Array.prototype.slice.call(document.querySelectorAll(s))};
  var reduce=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var panel=$('#cb'), open=$('#cbOpen'), close=$('#cbClose'), frm=$('#cbF'), msg=$('#cbMsg'), phone=$('#cbPhone');

  function show(){
    panel.hidden=false;
    requestAnimationFrame(function(){ panel.classList.add('is-open'); });
    open.setAttribute('aria-expanded','true');
    setTimeout(function(){ phone.focus(); },reduce?0:420);
  }
  function hide(){
    panel.classList.remove('is-open');
    open.setAttribute('aria-expanded','false');
    open.focus();
    setTimeout(function(){ if(!panel.classList.contains('is-open')) panel.hidden=true; },reduce?0:700);
  }
  open.addEventListener('click',show);
  close.addEventListener('click',hide);
  document.addEventListener('keydown',function(e){ if(e.key==='Escape'&&panel.classList.contains('is-open')) hide(); });

  frm.addEventListener('submit',function(e){
    e.preventDefault();
    var v=(phone.value||'').replace(/[^0-9+]/g,'');
    if(v.replace(/[^0-9]/g,'').length<8){ msg.textContent='اكتب رقمًا صحيحًا الأول.'; phone.focus(); return; }
    var text='طلب تواصل — أ.د خالد صلاح\nرقم الموبايل: '+v;
    msg.textContent='الرسالة جاهزة، وهنفتح واتساب على رقم العيادة المنشور. مفيش حاجة اتبعتت من الصفحة.';
    window.open('https://wa.me/201096354031?text='+encodeURIComponent(text),'_blank','noopener');
  });

  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(es){
      es.forEach(function(e){ if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target); } });
    },{rootMargin:'0px 0px -8% 0px',threshold:.05});
    $$('.hero .col,.top__l li,.abt__l li').forEach(function(e){ e.classList.add('rv'); io.observe(e); });
  }
})();
