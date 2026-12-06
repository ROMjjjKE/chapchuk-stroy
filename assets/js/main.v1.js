
(function(){
  var d=document.querySelector('[data-drawer]'),b=document.querySelector('[data-burger]');
  function close(){if(!d)return;d.setAttribute('data-open','false');if(b)b.setAttribute('aria-expanded','false');document.body.classList.remove('is-locked');}
  if(b&&d){b.addEventListener('click',function(){var o=d.getAttribute('data-open')==='true';d.setAttribute('data-open',o?'false':'true');b.setAttribute('aria-expanded',o?'false':'true');document.body.classList.toggle('is-locked',!o);if(!o){var f=d.querySelector('a');if(f)f.focus();}});
   d.addEventListener('click',function(e){if(e.target===d)close();});
   d.querySelectorAll('a').forEach(function(a){a.addEventListener('click',close);});
   document.addEventListener('keydown',function(e){if(e.key==='Escape')close();});}
  document.querySelectorAll('[data-carousel]').forEach(function(c){
   var t=c.querySelector('.carousel__track'),sc=c.closest('section')||document,
       p=sc.querySelector('[data-prev]'),n=sc.querySelector('[data-next]'),dots=c.querySelector('.carousel__dots');
   var slides=[].slice.call(t.querySelectorAll('.carousel__slide'));
   if(dots){slides.forEach(function(s,i){var b2=document.createElement('button');b2.className='carousel__dot';b2.type='button';b2.setAttribute('aria-label','Слайд '+(i+1));b2.setAttribute('aria-current',i===0?'true':'false');b2.addEventListener('click',function(){t.scrollTo({left:s.offsetLeft-t.offsetLeft,behavior:'smooth'});});dots.appendChild(b2);});}
   function step(){return slides[0]?slides[0].getBoundingClientRect().width+14:300;}
   if(p)p.addEventListener('click',function(){t.scrollBy({left:-step(),behavior:'smooth'});});
   if(n)n.addEventListener('click',function(){t.scrollBy({left:step(),behavior:'smooth'});});
   function upd(){var i=Math.round(t.scrollLeft/step());var ds=dots?dots.querySelectorAll('.carousel__dot'):[];
     for(var k=0;k<ds.length;k++)ds[k].setAttribute('aria-current',k===i?'true':'false');
     if(p)p.disabled=t.scrollLeft<8;if(n)n.disabled=t.scrollLeft+t.clientWidth>t.scrollWidth-8;}
   t.addEventListener('scroll',function(){window.requestAnimationFrame(upd);});upd();});
  var calc=document.getElementById('calc');
  if(calc){var S=document.getElementById('c-s'),F=document.getElementById('c-f'),R=document.getElementById('c-r');
   function num(id){var e=document.getElementById(id);return e?parseFloat(e.value)||0:0;}
   function f(x){return (Math.round(x*10)/10).toString().replace('.',',');}
   function run(){
     var s=num('c-s')||100,fl=num('c-f')||1,roof=R?R.value:'metallo',fac=F?F.value:'siding';
     var per=4*Math.sqrt(s)*1.06, h=2.85*fl, wall=per*h*0.85;
     var blocks=wall*0.3/0.036, roofA=s*1.28, facA=per*h, gut=per*1.1, soff=per*0.7, ins=facA;
     document.getElementById('o-s').textContent=f(s)+' м²';
     document.getElementById('o-per').textContent=f(per)+' м';
     document.getElementById('o-wall').textContent=f(wall)+' м²';
     document.getElementById('o-blocks').textContent=Math.round(blocks)+' шт';
     document.getElementById('o-roof').textContent=f(roofA)+' м²'+(roof==='profnastil'?' (профнастил)':' (металлочерепица)');
     document.getElementById('o-fac').textContent=f(facA)+' м²'+(fac==='siding'?' (утепление + сайдинг)':' (утепление + штукатурка)');
     document.getElementById('o-ins').textContent=f(ins)+' м²';
     document.getElementById('o-gut').textContent=f(gut)+' пог. м';
     document.getElementById('o-soff').textContent=f(soff)+' м²';
   }
   calc.addEventListener('input',run);calc.addEventListener('change',run);run();}
})();
