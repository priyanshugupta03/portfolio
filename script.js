const canvas = document.getElementById('network-canvas');
const ctx = canvas.getContext('2d');
let points = [];
let mouse = { x: -9999, y: -9999 };

function resizeCanvas(){
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = innerWidth * dpr;
  canvas.height = innerHeight * dpr;
  canvas.style.width = innerWidth + 'px';
  canvas.style.height = innerHeight + 'px';
  ctx.setTransform(dpr,0,0,dpr,0,0);
  const count = Math.min(90, Math.floor(innerWidth * innerHeight / 18000));
  points = Array.from({length:count},()=>({
    x:Math.random()*innerWidth,y:Math.random()*innerHeight,
    vx:(Math.random()-.5)*.22,vy:(Math.random()-.5)*.22,r:Math.random()*1.6+.5
  }));
}
function drawNetwork(){
  ctx.clearRect(0,0,innerWidth,innerHeight);
  for(let i=0;i<points.length;i++){
    const p=points[i]; p.x+=p.vx; p.y+=p.vy;
    if(p.x<0||p.x>innerWidth)p.vx*=-1; if(p.y<0||p.y>innerHeight)p.vy*=-1;
    const dm=Math.hypot(p.x-mouse.x,p.y-mouse.y); if(dm<110){ p.x+=(p.x-mouse.x)*.0025; p.y+=(p.y-mouse.y)*.0025; }
    ctx.beginPath(); ctx.arc(p.x,p.y,p.r,0,Math.PI*2); ctx.fillStyle='rgba(96,165,250,.34)'; ctx.fill();
    for(let j=i+1;j<points.length;j++){
      const q=points[j],d=Math.hypot(p.x-q.x,p.y-q.y); if(d<130){ ctx.beginPath(); ctx.moveTo(p.x,p.y);ctx.lineTo(q.x,q.y);ctx.strokeStyle=`rgba(37,99,235,${(1-d/130)*.16})`;ctx.lineWidth=.7;ctx.stroke(); }
    }
  }
  requestAnimationFrame(drawNetwork);
}
resizeCanvas();drawNetwork();
addEventListener('resize',resizeCanvas);addEventListener('mousemove',e=>mouse={x:e.clientX,y:e.clientY});

const header=document.querySelector('.site-header');
addEventListener('scroll',()=>header.classList.toggle('scrolled',scrollY>24));

const toggle=document.querySelector('.menu-toggle');
const navLinks=document.querySelector('.nav-links');
toggle.addEventListener('click',()=>{const open=navLinks.classList.toggle('open');toggle.setAttribute('aria-expanded',open)});
document.querySelectorAll('.nav-links a').forEach(a=>a.addEventListener('click',()=>navLinks.classList.remove('open')));

const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting)e.target.classList.add('visible')}),{threshold:.12});
document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));

document.getElementById('year').textContent=new Date().getFullYear();

const phrases=['scan --network','python deploy.py','secure --by-design','connect --nodes','learn && build'];
let phrase=0,char=0,deleting=false;
function type(){
  const el=document.getElementById('typed-text'); const current=phrases[phrase];
  el.textContent=current.slice(0,char);
  if(!deleting && char<current.length){char++;setTimeout(type,80)}
  else if(!deleting){deleting=true;setTimeout(type,1100)}
  else if(char>0){char--;setTimeout(type,35)}
  else{deleting=false;phrase=(phrase+1)%phrases.length;setTimeout(type,350)}
}type();

const tooltip=document.getElementById('skill-tooltip');
document.querySelectorAll('.skill-matrix button').forEach(btn=>{
  const activate=()=>{document.querySelectorAll('.skill-matrix button').forEach(b=>b.classList.remove('active'));btn.classList.add('active');tooltip.textContent=btn.dataset.skill};
  btn.addEventListener('mouseenter',activate);btn.addEventListener('focus',activate);btn.addEventListener('click',activate);
});

const modal=document.getElementById('project-modal');
const content=document.getElementById('modal-content');
const projectData={
  visiovox:{title:'VisioVox',kicker:'Facial recognition attendance system',body:'A facial-recognition-based attendance management system. The résumé identifies Python, Tailwind CSS and MongoDB as the major technologies used.'},
  career:{title:'Career Tarot',kicker:'Student career guidance website',body:'A career prediction website designed to suggest university branches based on a student’s courses and interests, helping them choose a better-fit path.'}
};
document.querySelectorAll('.project-detail').forEach(btn=>btn.addEventListener('click',()=>{
  const p=projectData[btn.dataset.project];
  content.innerHTML=`<p class="eyebrow">PROJECT DETAIL</p><h3>${p.title}</h3><strong>${p.kicker}</strong><p>${p.body}</p>`;
  modal.showModal();
}));
document.querySelector('.modal-close').addEventListener('click',()=>modal.close());
modal.addEventListener('click',e=>{if(e.target===modal)modal.close()});
