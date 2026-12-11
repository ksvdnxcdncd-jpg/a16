(function(){
var b=document.querySelector('.burger'),n=document.getElementById('nav');
if(b&&n)b.addEventListener('click',function(){var o=n.classList.toggle('open');b.setAttribute('aria-expanded',o?'true':'false');b.setAttribute('aria-label',o?'Close menu':'Open menu');});
function $(i){return document.getElementById(i);}
var f=$('cform');
if(f)f.addEventListener('submit',function(e){e.preventDefault();var fm=$('fm');
 if($('website').value)return;
 if(!f.checkValidity()){fm.hidden=false;fm.textContent='Please add your name, a valid email address and a message, and tick the agreement box.';return;}
 var body='Name: '+$('name').value+'\nEmail: '+$('email').value+'\nTopic: '+$('topic').value+'\n\n'+$('message').value;
 location.href='mailto:'+f.getAttribute('data-to')+'?subject='+encodeURIComponent(f.getAttribute('data-brand')+': '+$('topic').value)+'&body='+encodeURIComponent(body);
 fm.hidden=false;fm.textContent='Your email app should open with the message ready to send. If nothing happens, write to us directly at '+f.getAttribute('data-to')+'.';});
var c=$('cookie'),k=null;try{k=localStorage.getItem('ck_'+location.hostname);}catch(e){}
if(c&&!k)c.classList.add('show');
if(c)c.querySelectorAll('button').forEach(function(bt){bt.addEventListener('click',function(){try{localStorage.setItem('ck_'+location.hostname,bt.getAttribute('data-cookie'));}catch(e){}c.classList.remove('show');});});
var y=$('year');if(y)y.textContent=new Date().getFullYear();
})();
(function(){var d=document.documentElement,rm=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
[].forEach.call(document.querySelectorAll('.stg'),function(g){[].forEach.call(g.children,function(c,i){c.style.transitionDelay=(i*110)+'ms';});});
function cnt(el){var to=parseFloat(el.getAttribute('data-count')),dec=(el.getAttribute('data-count').split('.')[1]||'').length,t0=null,dur=1600;if(rm){el.textContent=to.toFixed(dec);return;}function f(t){if(!t0)t0=t;var p=Math.min(1,(t-t0)/dur),e=1-Math.pow(1-p,3);el.textContent=(to*e).toFixed(dec);if(p<1)requestAnimationFrame(f);}requestAnimationFrame(f);}
var els=[].slice.call(document.querySelectorAll('.rv,[data-count]'));
if(rm||!('IntersectionObserver' in window)){els.forEach(function(e){e.classList.add('in');if(e.hasAttribute('data-count'))e.textContent=e.getAttribute('data-count');});}
else{var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){var ts=(e.target.__rv||[]).concat(els.indexOf(e.target)>-1?[e.target]:[]);ts.forEach(function(t){t.classList.add('in');if(t.hasAttribute('data-count'))cnt(t);});io.unobserve(e.target);}});},{rootMargin:'0px 0px -6% 0px',threshold:.01});
 els.forEach(function(e){var o=e;if(e.classList.contains('rv-c')||e.classList.contains('rv-w')){o=e.parentElement;}if(o!==e){(o.__rv=o.__rv||[]).push(e);}io.observe(o);});
 setTimeout(function(){els.forEach(function(e){var r=e.getBoundingClientRect();if(r.top<innerHeight&&r.bottom>0)e.classList.add('in');});},1200);}
var px=[].slice.call(document.querySelectorAll('[data-px]')),pr=document.getElementById('prog'),tk=false;
function upd(){var h=innerHeight;if(!rm)px.forEach(function(el){var r=el.parentElement.getBoundingClientRect();if(r.bottom<0||r.top>h)return;var s=+el.getAttribute('data-px');el.style.transform='translate3d(0,'+((r.top+r.height/2-h/2)*s).toFixed(1)+'px,0) scale(1.14)';});
 if(pr){var m=d.scrollHeight-h;pr.style.width=(m>0?scrollY/m*100:0)+'%';}d.classList.toggle('scd',scrollY>60);tk=false;}
addEventListener('scroll',function(){if(!tk){requestAnimationFrame(upd);tk=true;}},{passive:true});addEventListener('resize',upd);upd();
[].forEach.call(document.querySelectorAll('.hs'),function(s){var down=false,x0=0,s0=0,mv=0;s.addEventListener('pointerdown',function(e){if(e.pointerType!=='mouse')return;down=true;mv=0;x0=e.clientX;s0=s.scrollLeft;s.classList.add('drag');});addEventListener('pointerup',function(){down=false;s.classList.remove('drag');});s.addEventListener('pointermove',function(e){if(!down)return;mv=Math.abs(e.clientX-x0);s.scrollLeft=s0-(e.clientX-x0);});s.addEventListener('click',function(e){if(mv>6){e.preventDefault();e.stopPropagation();}},true);});
})();
(function(){function $(i){return document.getElementById(i);}
var SC={lb:['Lemon butter','Bright, silky and quick','8 min','#F1D27A'],sv:['Salsa verde','Herby, tangy and fresh','10 min','#5E8F52'],ts:['Fresh tomato sauce','Sweet and light','20 min','#E0553C'],mp:['Mushroom cream','Earthy and comforting','15 min','#8A6A4A'],pp:['Peppercorn sauce','Warming and savoury','12 min','#6B4A32'],gr:['Rich gravy','Deep and roasty','20 min','#5A3220'],ch:['Chimichurri','Garlicky and zesty','10 min','#4E7A3A'],ar:['Arrabbiata','Tomato with chilli heat','20 min','#C2361F'],ha:['Hollandaise','Buttery and luxurious','10 min','#F1C75B'],bc:['Cheese sauce','Creamy and mellow','12 min','#F4E2B0'],hb:['Herb velout&eacute;','Delicate and silky','15 min','#DCE3B4'],ys:['Yoghurt and herb','Cool and tangy','5 min','#EDEDE0'],pe:['Pesto','Fragrant basil and nuts','10 min','#3F6B3A'],ha2:['Harissa butter','Smoky and spicy','6 min','#B8401F'],mu:['Mustard pan sauce','Tangy and glossy','10 min','#C9A23A']};
var M=[[['lb','sv','ys'],['mp','gr','bc'],['ha2','ch','ar']],[['lb','sv','hb'],['ha','bc','mp'],['ch','ha2','ar']],[['ch','sv','mu'],['pp','mp','gr'],['ha2','ch','pp']],[['ys','sv','pe'],['bc','mp','hb'],['ha2','ar','ch']],[['ts','pe','lb'],['bc','mp','ts'],['ar','ha2','pe']],[['ys','sv','ts'],['ha','bc','mp'],['ar','ha2','ch']]];var A=0,B=0;
function pr(){$('pr-o').innerHTML=M[A][B].map(function(k){var s=SC[k];return '<div class="su-pc"><i style="background:radial-gradient(circle at 35% 30%,rgba(255,255,255,.55),'+s[3]+' 45%)"></i><div><b>'+s[0]+'</b><span>'+s[1]+'</span></div><em>'+s[2]+'</em></div>';}).join('');}
function grp(id,fn,cb){[].slice.call(document.querySelectorAll('#'+id+' button')).forEach(function(x){x.addEventListener('click',function(){fn(x.dataset.v);[].slice.call(document.querySelectorAll('#'+id+' button')).forEach(function(y){y.classList.toggle('on',y===x);});cb();});});}
if($('pr-o')){grp('pr-a',function(v){A=+v;},pr);grp('pr-b',function(v){B=+v;},pr);pr();}
var RS=[{n:'Tomato',it:[['tinned tomatoes',100,'g'],['olive oil',.5,'tbsp'],['garlic',.5,'clove'],['basil leaves',2,'']],red:.3,min:20,col:'linear-gradient(#E0553C,#C2361F)',tip:'Simmer gently with the lid off; stir now and then so it does not catch.'},{n:'Bechamel',it:[['milk',125,'ml'],['butter',8,'g'],['plain flour',8,'g'],['nutmeg','a pinch','']],red:.1,min:10,col:'linear-gradient(#FFF6E3,#F0E2C4)',tip:'Add warm milk gradually and whisk constantly to avoid lumps.'},{n:'Gravy',it:[['stock',100,'ml'],['pan juices',1,'tbsp'],['butter',5,'g'],['flour',5,'g']],red:.35,min:12,col:'linear-gradient(#7A4A2A,#5A3220)',tip:'Scrape every browned bit from the roasting tin into the stock.'},{n:'Pan sauce',it:[['stock',60,'ml'],['shallot',.25,''],['cold butter',10,'g'],['mustard',.5,'tsp']],red:.5,min:8,col:'linear-gradient(#B07A3A,#7A4A22)',tip:'Reduce hard by half, then take off the heat before swirling in cold butter.'},{n:'Lemon butter',it:[['butter',20,'g'],['lemon juice',1,'tsp'],['stock',15,'ml'],['parsley',1,'tsp']],red:.25,min:6,col:'linear-gradient(#F6E39A,#E9C65A)',tip:'Keep the heat low so the butter emulsifies instead of turning oily.'}];
var S=0,run=null,left=0,total=0;function fmt(x){return typeof x==='string'?x:(x>=10?Math.round(x):Math.round(x*4)/4);}
function draw(){var m=Math.floor(left/60),s=left%60;$('sc-t').textContent=m+':'+('0'+s).slice(-2);var r=RS[S],done=1-left/total;$('sc-lv').style.height=(80-80*r.red*done)+'%';}
function sc(){var n=+$('sc-n').value,r=RS[S];$('sc-nv').textContent=n;$('sc-l').innerHTML=r.it.map(function(x){var q=typeof x[1]==='string'?x[1]:fmt(x[1]*n);return '<li><b>'+q+(x[2]?' '+x[2]+(x[2]==='clove'&&q!==1?'s':''):'')+'</b> '+x[0]+'</li>';}).join('');
 $('sc-r').textContent=r.red<.15?'thicken gently, little reduction':'reduce by about '+Math.round(r.red*100)+'%';$('sc-x').textContent=r.tip;$('sc-lv').style.background=r.col;$('sc-mk').style.bottom=(80-80*r.red)+'%';
 total=(r.min+(n>6?Math.round((n-6)*.8):0))*60;if(!run){left=total;draw();}}
if($('sc-n')){$('sc-n').addEventListener('input',sc);grp('sc-s',function(v){S=+v;if(run){clearInterval(run);run=null;$('sc-go').textContent='Start timer';}},sc);sc();
 $('sc-go').addEventListener('click',function(){if(run){clearInterval(run);run=null;$('sc-go').textContent='Resume';return;}if(left<=0)left=total;$('sc-go').textContent='Pause';run=setInterval(function(){left--;if(left<=0){left=0;clearInterval(run);run=null;$('sc-go').textContent='Ready to serve';}draw();},1000);});
 $('sc-rs').addEventListener('click',function(){if(run){clearInterval(run);run=null;}left=total;$('sc-go').textContent='Start timer';draw();});}
})();
