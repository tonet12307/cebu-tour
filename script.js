const toggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav-links");
toggle.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  toggle.setAttribute("aria-expanded", String(isOpen));
});
nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("open");
  toggle.setAttribute("aria-expanded", "false");
}));

const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
// preloader
let pc=0;const pt=setInterval(()=>{pc=Math.min(100,pc+Math.random()*14+5);$('#pn').textContent=Math.floor(pc)+'%';$('#pre i').style.width=pc+'%';if(pc>=100){clearInterval(pt);setTimeout(()=>{$('#pre').classList.add('done');document.body.classList.add('go')},300)}},80);
// hero letter animation
let n=0;const split=el=>[...el.childNodes].forEach(x=>{if(x.nodeType===3){const f=document.createDocumentFragment();x.textContent.split(/(\s+)/).forEach(w=>{if(!w)return;if(/^\s+$/.test(w)){f.append(' ');return}const ws=document.createElement('span');ws.className='w';[...w].forEach(c=>{const s=document.createElement('span');s.className='ch';s.style.setProperty('--n',n++);s.textContent=c;ws.append(s)});f.append(ws)});x.replaceWith(f)}else if(x.nodeType===1&&x.tagName!=='BR')split(x)});split($('.hero h1'));
// typing
const roles=['BSIT Student','Front-end Developer','Future IT Professional','Lifelong Learner'];let ri=0,ci=0,del=false;const ty=$('.typed');(function tick(){const w=roles[ri];ty.textContent=w.slice(0,ci+=del?-1:1);let d=del?40:90;if(!del&&ci===w.length){del=true;d=1400}else if(del&&ci===0){del=false;ri=(ri+1)%roles.length;d=300}setTimeout(tick,d)})();
// reveal
const sel='.section-kicker,.day-heading,.visit-media,.stats-row>div,.skill-card,.offer-title,.orbit,.gallery-grid figure,.education,.education-row,.personal-intro-grid>*,.profile-grid,.project-panel,.intro-grid>*,.contact-section>*';
$$(sel).forEach((e,i)=>{e.classList.add('rv');e.style.setProperty('--d',(i%4)*.1+'s')});
$$('.visit-card').forEach(c=>{const r=c.classList.contains('reverse');c.querySelector('.visit-copy').classList.add('rv',r?'r':'l');c.querySelector('.visit-media').classList.add(r?'l':'r')});
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.15});$$('.rv').forEach(e=>io.observe(e));
// counters
$$('.stats-row strong').forEach(s=>{const t=+s.textContent;new IntersectionObserver(([e],o)=>{if(!e.isIntersecting)return;o.disconnect();let k=0;const i=setInterval(()=>{k++;s.textContent=String(k).padStart(2,'0');if(k>=t)clearInterval(i)},250)}).observe(s)});
// progress, active nav, parallax
const links=$$('.nav-links a');addEventListener('scroll',()=>{const h=document.documentElement;$('#bar').style.width=scrollY/(h.scrollHeight-innerHeight)*100+'%';const hc=$('.hero-content');if(scrollY<innerHeight){hc.style.transform=`translateY(${scrollY*.25}px)`;hc.style.opacity=1-scrollY/(innerHeight*.9)}},{passive:true});
const so=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)links.forEach(l=>l.classList.toggle('on',l.getAttribute('href')==='#'+e.target.id))}),{rootMargin:'-45% 0px -50% 0px'});$$('main section[id]').forEach(s=>so.observe(s));
// cursor, magnetic buttons, spotlight
const cur=$('.cur');addEventListener('mousemove',e=>{cur.style.opacity=1;cur.style.left=e.clientX+'px';cur.style.top=e.clientY+'px'});
$$('a,button,figure,.todo li').forEach(e=>{e.addEventListener('mouseenter',()=>cur.classList.add('big'));e.addEventListener('mouseleave',()=>cur.classList.remove('big'))});
$$('.button,.social-links a').forEach(b=>{b.addEventListener('mousemove',e=>{const r=b.getBoundingClientRect();b.style.transform=`translate(${(e.clientX-r.left-r.width/2)*.25}px,${(e.clientY-r.top-r.height/2)*.35}px)`});b.addEventListener('mouseleave',()=>b.style.transform='')});
$$('.skill-card').forEach(c=>c.addEventListener('mousemove',e=>{const r=c.getBoundingClientRect();c.style.setProperty('--mx',e.clientX-r.left+'px');c.style.setProperty('--my',e.clientY-r.top+'px')}));
// particles
const cv=$('#pt'),cx=cv.getContext('2d');let P=[],vis=true;const rs=()=>{cv.width=cv.offsetWidth;cv.height=cv.offsetHeight;P=Array.from({length:cv.width<600?25:55},()=>({x:Math.random()*cv.width,y:Math.random()*cv.height,vx:(Math.random()-.5)*.5,vy:(Math.random()-.5)*.5}))};rs();addEventListener('resize',rs);new IntersectionObserver(([e])=>vis=e.isIntersecting).observe(cv);
(function an(){if(vis){cx.clearRect(0,0,cv.width,cv.height);P.forEach((p,i)=>{p.x=(p.x+p.vx+cv.width)%cv.width;p.y=(p.y+p.vy+cv.height)%cv.height;cx.fillStyle='#7ee8e0';cx.beginPath();cx.arc(p.x,p.y,2,0,7);cx.fill();for(let j=i+1;j<P.length;j++){const d=Math.hypot(p.x-P[j].x,p.y-P[j].y);if(d<120){cx.strokeStyle=`rgba(126,232,224,${1-d/120})`;cx.beginPath();cx.moveTo(p.x,p.y);cx.lineTo(P[j].x,P[j].y);cx.stroke()}}})}requestAnimationFrame(an)})();
// to-do mock
const tl=$$('.todo li');tl.forEach(l=>l.onclick=()=>l.classList.toggle('ck'));let tk=0;setInterval(()=>{tl[tk%4].classList.toggle('ck');tk++},1400);
// lightbox
const fg=$$('.gallery-grid figure'),lb=$('#lb'),li=$('#lb img');let cu=0;const show=i=>{cu=(i+fg.length)%fg.length;li.src=$('img',fg[cu]).src;lb.classList.add('on')};fg.forEach((f,i)=>f.onclick=()=>show(i));$('#lb .x').onclick=()=>lb.classList.remove('on');$('#lb .pv').onclick=()=>show(cu-1);$('#lb .nx').onclick=()=>show(cu+1);lb.onclick=e=>{if(e.target===lb)lb.classList.remove('on')};addEventListener('keydown',e=>{if(!lb.classList.contains('on'))return;if(e.key==='Escape')lb.classList.remove('on');if(e.key==='ArrowLeft')show(cu-1);if(e.key==='ArrowRight')show(cu+1)});
