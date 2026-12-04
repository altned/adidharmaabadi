(function(){
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
addEventListener('load',()=>setTimeout(()=>$('#pre').classList.add('h'),900));
const hd=$('header'),pw=$('.pw'),pp=$('.pw path'),L=pp.getTotalLength();pp.style.strokeDasharray=L;
function sc(){const y=scrollY,h=document.documentElement.scrollHeight-innerHeight;hd.classList.toggle('s',y>60);pw.classList.toggle('on',y>300);pp.style.strokeDashoffset=L-L*y/h;
let cur='';$$('section[id]').forEach(s=>{if(s.getBoundingClientRect().top<200)cur=s.id});$$('nav a').forEach(a=>a.classList.toggle('on',a.getAttribute('href')==='#'+cur))}
addEventListener('scroll',sc,{passive:true});sc();pw.onclick=()=>scrollTo({top:0,behavior:'smooth'});
$('.bur').onclick=()=>$('nav').classList.toggle('on');$$('nav a').forEach(a=>a.onclick=()=>$('nav').classList.remove('on'));
const io=new IntersectionObserver(e=>e.forEach(x=>{if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}}),{threshold:.12});
$$('[data-a]').forEach(e=>io.observe(e));
const tl=$('.tl'),tf=$('.tl-line i');function tls(){if(!tl)return;const r=tl.getBoundingClientRect(),p=Math.min(Math.max((innerHeight*.6-r.top)/r.height,0),1);tf.style.height=p*100+'%'}addEventListener('scroll',tls,{passive:true});tls();
const co=new IntersectionObserver(e=>e.forEach(x=>{if(!x.isIntersecting)return;co.unobserve(x.target);const el=x.target,n=+el.dataset.n,t0=performance.now();
(function f(t){const p=Math.min((t-t0)/1800,1);el.textContent=Math.round(n*(1-Math.pow(1-p,3)));if(p<1)requestAnimationFrame(f)})(t0)}),{threshold:.5});
$$('[data-n]').forEach(e=>co.observe(e));
$$('.tabs').forEach(t=>$$('button',t).forEach(b=>b.onclick=()=>{const g=t.dataset.g;$$('button',t).forEach(x=>x.classList.remove('on'));b.classList.add('on');$$('.pn[data-g="'+g+'"]').forEach(p=>p.classList.toggle('on',p.id===b.dataset.t))}));
$$('.ce img,.gal img,.dig img').forEach(i=>i.onclick=()=>{$('#lb img').src=i.src;$('#lb').classList.add('on')});$('#lb').onclick=()=>$('#lb').classList.remove('on');
$$('[data-f]').forEach(b=>b.onclick=()=>{$$('[data-f]').forEach(x=>x.classList.remove('on'));b.classList.add('on');$$('.ce img').forEach(i=>i.classList.toggle('x',b.dataset.f!=='all'&&i.dataset.k!==b.dataset.f))});
$$('.btn').forEach(b=>b.addEventListener('mousemove',e=>{const r=b.getBoundingClientRect();b.style.transform=`translate(${(e.clientX-r.left-r.width/2)/8}px,${(e.clientY-r.top-r.height/2)/6-3}px)`}));
$$('.btn').forEach(b=>b.addEventListener('mouseleave',()=>b.style.transform=''));
const f=$('form');if(f)f.onsubmit=e=>{e.preventDefault();const d=new FormData(f);location.href='mailto:adidharmaabadipt@gmail.com?subject='+encodeURIComponent('Permintaan Penawaran - '+d.get('n'))+'&body='+encodeURIComponent(d.get('m')+'\n\nTelp: '+d.get('t'))};
})();
