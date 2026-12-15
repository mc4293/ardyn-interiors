(function(){
  var nav=document.getElementById('nav'),m=document.getElementById('mobile'),btn=document.getElementById('menuBtn');
  var onScroll=function(){nav.classList.toggle('solid',document.body.classList.contains('light-top')||window.scrollY>40)};
  onScroll();window.addEventListener('scroll',onScroll,{passive:true});
  btn.addEventListener('click',function(){
    var open=m.style.display==='block';m.style.display=open?'none':'block';
    btn.setAttribute('aria-expanded',String(!open));
  });
  m.addEventListener('click',function(e){if(e.target.tagName==='A')m.style.display='none';});
  var form=document.getElementById('form'),sent=document.getElementById('sent');
  if(form){
    var t=new URLSearchParams(location.search).get('type'),sel=document.getElementById('type');
    if(t&&sel){for(var i=0;i<sel.options.length;i++){if(sel.options[i].value===t){sel.selectedIndex=i;}}}
    form.addEventListener('submit',function(e){
      e.preventDefault();
      if(!form.checkValidity()){form.reportValidity();return;}
      sent.style.display='block';form.querySelector('button[type=submit]').disabled=true;
      sent.scrollIntoView({block:'nearest'});
    });
  }
  var y=document.getElementById('yr');if(y)y.textContent=new Date().getFullYear();
})();
