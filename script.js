/* ===== basic helpers ===== */
const q = s => document.querySelector(s);
const qa = s => Array.from(document.querySelectorAll(s));
/* ===== theme toggle ===== */
const themeBtn = q('#theme-toggle');
const setTheme = t => {
  if(t==='light'){document.documentElement.style.setProperty('--bg','#f7f9fc');document.documentElement.style.setProperty('--card','#ffffff');document.documentElement.style.setProperty('--muted','#405060');document.documentElement.style.setProperty('--accent','#0ea5a0');document.body.style.color='#082032';themeBtn.textContent='🌙'}
  else{document.documentElement.style.removeProperty('--bg');document.documentElement.style.removeProperty('--card');document.documentElement.style.removeProperty('--muted');document.documentElement.style.removeProperty('--accent');document.body.style.color='';themeBtn.textContent='🌙'}
};
themeBtn.addEventListener('click', () => {
  const cur = themeBtn.textContent==='🌙' ? 'light' : 'dark';
  setTheme(cur);
});

/* ===== year ===== */
q('#year').textContent = new Date().getFullYear();

/* ===== smooth nav ===== */
qa('.nav-links a').forEach(a=>{
  a.addEventListener('click', e=>{
    e.preventDefault();
    document.querySelector(a.getAttribute('href')).scrollIntoView({behavior:'smooth',block:'start'});
  });
});

/* ===== reveal on scroll ===== */
const obs = new IntersectionObserver((entries)=>{
  entries.forEach(e=>{
    if(e.isIntersecting){
      e.target.classList.add('is-visible');
      // animate skill bars when visible
      if(e.target.querySelectorAll){
        const fills = e.target.querySelectorAll('.fill');
        fills.forEach(f => {
          const val = f.dataset.fill || 80;
          f.style.width = val + '%';
        });
      }
    }
  });
},{threshold:0.18});
qa('.reveal').forEach(el=>obs.observe(el));

/* ===== canvas particle network ===== */
const canvas = q('#bg-canvas');
const ctx = canvas.getContext('2d');
let w,h,particles=[];
const DPR = Math.max(1,window.devicePixelRatio||1);
function resize(){w = canvas.width = innerWidth * DPR; h = canvas.height = innerHeight * DPR; canvas.style.width = innerWidth + 'px'; canvas.style.height = innerHeight + 'px'; initParticles();}
addEventListener('resize', resize);

function initParticles(){
  const count = Math.round((innerWidth+innerHeight)/30);
  particles = [];
  for(let i=0;i<count;i++){
    particles.push({
      x: Math.random()*w,
      y: Math.random()*h,
      vx: (Math.random()-0.5)*0.6,
      vy: (Math.random()-0.5)*0.6,
      r: (Math.random()*1.5+0.5)*DPR
    });
  }
}
function frame(){
  ctx.clearRect(0,0,w,h);
  // draw lines
  for(let i=0;i<particles.length;i++){
    const p = particles[i];
    for(let j=i+1;j<particles.length;j++){
      const qP = particles[j];
      const dx = p.x - qP.x, dy = p.y - qP.y;
      const d2 = dx*dx + dy*dy;
      if(d2 < (120*DPR)*(120*DPR)){
        const alpha = 0.12 * (1 - d2 / ((120*DPR)*(120*DPR)));
        ctx.strokeStyle = `rgba(110,231,183,${alpha})`;
        ctx.lineWidth = 0.8*DPR;
        ctx.beginPath(); ctx.moveTo(p.x,p.y); ctx.lineTo(qP.x,qP.y); ctx.stroke();
      }
    }
  }
  // draw particles
  particles.forEach(p=>{
    p.x += p.vx; p.y += p.vy;
    if(p.x < 0 || p.x > w) p.vx *= -1;
    if(p.y < 0 || p.y > h) p.vy *= -1;
    ctx.beginPath();
    ctx.fillStyle = 'rgba(110,231,183,0.95)';
    ctx.arc(p.x,p.y,p.r,0,Math.PI*2);
    ctx.fill();
  });
  requestAnimationFrame(frame);
}
resize();
frame();

/* ===== small nav active on scroll ===== */
const sections = qa('main section[id]');
const navLinks = qa('.nav-links a');
const navObs = new IntersectionObserver((entries)=>{
  entries.forEach(e=>{
    if(e.isIntersecting){
      const id = e.target.id;
      navLinks.forEach(a=> a.classList.toggle('active', a.getAttribute('href') === '#'+id));
    }
  });
},{threshold:0.5});
sections.forEach(s=>navObs.observe(s));

/* ===== accessibility improvements ===== */
q('a[href^="http"]').setAttribute('rel','noopener noreferrer');

/* ===== done ===== */
