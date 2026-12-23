(function(){'use strict';
var $=function(s){return document.querySelector(s)},$$=function(s){return [].slice.call(document.querySelectorAll(s))};
var red=matchMedia('(prefers-reduced-motion: reduce)').matches;try{if(localStorage.getItem('gcp-handbook-motion')==='0')red=true}catch(e){}
$('#themebtn').addEventListener('click',function(){var d=document.documentElement,k=d.dataset.theme==='dark';if(k)delete d.dataset.theme;else d.dataset.theme='dark';try{localStorage.setItem('gcp-handbook-theme',k?'light':'dark')}catch(e){}});
/* progress from each handbook */
$$('[data-k]').forEach(function(a){var n=0;try{n=Object.keys(JSON.parse(localStorage.getItem(a.dataset.k+'-handbook-done-v1')||'{}')).length}catch(e){}if(n)a.querySelector('.pg').textContent=n+' of '+a.dataset.q+' mastered'});
/* ring */
var g=$('.rg'),C=$$('.rc'),N=C.length,R=292,a=0,aim=null,vel=0,box=$('.ringbox'),nm=$('.rctl p'),on=true,last=0,dn=null,moved=0,hold=0;
function front(){var i=Math.round(-a/360*N)%N;return (i+N)%N}
function draw(){g.style.transform='translateZ(-'+R+'px) rotateX(-7deg) rotateY('+a.toFixed(2)+'deg)';C.forEach(function(c,i){var t=((a+i*360/N)%360+540)%360-180,d=Math.abs(t)/180;c.style.filter='brightness('+(1-d*.42).toFixed(2)+')';c.tabIndex=-1});var f=C[front()].querySelector('b').textContent;if(nm.textContent!==f)nm.textContent=f}
C.forEach(function(c,i){c.style.transform='rotateY('+(i*360/N)+'deg) translateZ('+R+'px)'});
function to(d){aim=-(Math.round(-a/360*N)+d)*360/N;hold=4000;if(red){a=aim;aim=null;draw()}else kick()}
$('#prev').addEventListener('click',function(){to(-1)});$('#next').addEventListener('click',function(){to(1)});$('#openp').addEventListener('click',function(){location.href=C[front()].href});
box.addEventListener('pointerdown',function(e){if(e.target.closest('.rctl'))return;dn=e.clientX;moved=0;aim=null;vel=0});
addEventListener('pointermove',function(e){if(dn===null)return;var d=e.clientX-dn;dn=e.clientX;moved+=Math.abs(d);a+=d*.28;vel=d*.28;if(red)draw();else kick()});
addEventListener('pointerup',function(){if(dn!==null){dn=null;hold=2500}});box.addEventListener('click',function(e){if(moved>6&&e.target.closest('.rc'))e.preventDefault()});box.addEventListener('dragstart',function(e){e.preventDefault()});
var id=0,vis=false;function kick(){if(!id&&vis){last=performance.now();id=requestAnimationFrame(f)}}
function f(t){id=0;if(!vis)return;var dt=Math.min(50,t-last);last=t;if(aim!==null){a+=(aim-a)*Math.min(1,dt/150);if(Math.abs(aim-a)<.05){a=aim;aim=null}}else if(dn===null){a+=vel;vel*=.94;if(hold>0)hold-=dt;else if(!red)a-=dt*.006}draw();if(!red||aim!==null||Math.abs(vel)>.05)id=requestAnimationFrame(f)}
new IntersectionObserver(function(e){vis=e[0].isIntersecting;if(vis&&!red)kick()}).observe(box);draw();
/* same job, different names */
var S=$$('.same a');function job(i){var j=JOBS[i];$$('.jobs .btn').forEach(function(b,k){b.setAttribute('aria-pressed',k===i)});S.forEach(function(s,k){s.querySelector('b').textContent=j[2][k];s.href=s.dataset.f+'/#to-'+j[1]})}
$$('.jobs .btn').forEach(function(b,i){b.addEventListener('click',function(){job(i)})});job(0);
})();