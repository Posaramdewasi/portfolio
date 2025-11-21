
// Core interactivity: menu, theme, lightbox, contact form
console.log('Advanced Cyber Portfolio JS loaded');

const menuBtn = document.getElementById('menuBtn');
const mainNav = document.getElementById('mainNav');
const themeToggle = document.getElementById('themeToggle');

// Mobile menu
menuBtn && menuBtn.addEventListener('click', ()=>{
	mainNav.classList.toggle('show');
});

// Theme toggle with localStorage
function setTheme(dark){
	if(dark) document.documentElement.style.setProperty('--bg','#041021');
	else document.documentElement.style.setProperty('--bg','#f7fbff');
	localStorage.setItem('dark', dark? '1':'0');
}
const saved = localStorage.getItem('dark');
if(saved === null) setTheme(true); else setTheme(saved === '1');

themeToggle && themeToggle.addEventListener('click', ()=>{
	const dark = localStorage.getItem('dark') !== '1';
	setTheme(dark);
});

// Contact form: simple client-side validation and fake submit
const contactForm = document.getElementById('contactForm');
const formStatus = document.getElementById('formStatus');
if(contactForm) contactForm.addEventListener('submit', e=>{
	e.preventDefault();
	const fd = new FormData(contactForm);
	if(!fd.get('name') || !fd.get('email') || !fd.get('message')){
		formStatus.textContent = 'Please complete all fields.';
		return;
	}
	formStatus.textContent = 'Sending...';
	setTimeout(()=>{
		formStatus.textContent = 'Message simulated sent — thank you! (local demo)';
		contactForm.reset();
	},900);
});

// Copy email quick action
const copyEmail = document.getElementById('copyEmail');
if(copyEmail) copyEmail.addEventListener('click', ()=>{
	navigator.clipboard?.writeText('youremail@example.com').then(()=>{
		formStatus.textContent = 'Email copied to clipboard.';
	}).catch(()=> formStatus.textContent = 'Copy failed — please copy manually.');
});

// Reveal on scroll
const observer = new IntersectionObserver((entries)=>{
	entries.forEach(e=>{ if(e.isIntersecting) e.target.classList.add('reveal'); });
},{threshold:0.12});
document.querySelectorAll('.card, .glass-section, .hero').forEach(el=>observer.observe(el));

// Advanced interactions: hero parallax & card tilt with reduced-motion respect
const prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const hero = document.querySelector('.hero');
const heroIllustration = document.querySelector('.hero-illustration');
if(hero && heroIllustration){
	// floating class for subtle animation unless user prefers reduced motion
	if(!prefersReduced) heroIllustration.classList.add('floating');

	if(!prefersReduced){
		hero.addEventListener('mousemove', (e)=>{
			const r = hero.getBoundingClientRect();
			const cx = r.left + r.width/2;
			const cy = r.top + r.height/2;
			const dx = (e.clientX - cx) / r.width; // -0.5 .. 0.5
			const dy = (e.clientY - cy) / r.height;
			const tx = dx * 8; const ty = dy * 6; // reduced sensitivity
			heroIllustration.style.transform = `translate3d(${tx}px, ${ty}px, 0) scale(1.01)`;
		});
		hero.addEventListener('mouseleave', ()=>{
			heroIllustration.style.transform = '';
		});
	}
}

// Card tilt effect (disabled if reduced-motion)
if(!prefersReduced){
	document.querySelectorAll('.card').forEach(card=>{
		card.addEventListener('mousemove', (e)=>{
			const r = card.getBoundingClientRect();
			const px = (e.clientX - r.left) / r.width;
			const py = (e.clientY - r.top) / r.height;
			const rx = -(py - 0.5) * 6; // rotateX (slightly reduced)
			const ry = (px - 0.5) * 8;  // rotateY
			card.style.transform = `perspective(800px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-6px)`;
			card.classList.add('tilt');
		});
		card.addEventListener('mouseleave', ()=>{
			card.style.transform = '';
			card.classList.remove('tilt');
		});
	});
}

// initial page reveal sequencing
window.addEventListener('load', ()=>{
	document.body.classList.add('loaded');
	// stagger reveal for cards
	const cards = Array.from(document.querySelectorAll('.card'));
	cards.forEach((c,i)=>setTimeout(()=>c.classList.add('reveal'), 160 * i));
	// reveal glass sections too
	document.querySelectorAll('.glass-section').forEach((s,i)=>setTimeout(()=>s.classList.add('reveal'), 300 + 120*i));
});

console.log('Interactivity initialized (parallax & tilt enabled)');

/* ---------------------- Matrix Canvas ---------------------- */
const matrixCanvas = document.getElementById('matrix');
const matrixToggle = document.getElementById('matrixToggle');
let matrixCtx, matrixW, matrixH, matrixCols, matrixDrops;
let matrixRaf = null, lastMatrixTime = 0, matrixFPS = 18; // target ~18 fps for lower CPU
function initMatrix(){
	if(!matrixCanvas) return;
	matrixCanvas.width = window.innerWidth;
	matrixCanvas.height = window.innerHeight;
	matrixCtx = matrixCanvas.getContext('2d');
	matrixW = matrixCanvas.width; matrixH = matrixCanvas.height;
	const fontSize = 16;
	matrixCols = Math.floor(matrixW / fontSize);
	matrixDrops = new Array(matrixCols).fill(0).map(()=>Math.floor(Math.random()*matrixH/fontSize));
}
function drawMatrixFrame(ts){
	if(!matrixCtx) return;
	if(!lastMatrixTime) lastMatrixTime = ts;
	const elapsed = ts - lastMatrixTime;
	if(elapsed < 1000 / matrixFPS) { matrixRaf = requestAnimationFrame(drawMatrixFrame); return; }
	lastMatrixTime = ts;
	matrixCtx.fillStyle = 'rgba(2,6,12,0.12)';
	matrixCtx.fillRect(0,0,matrixW,matrixH);
	matrixCtx.fillStyle = '#00f0ff';
	matrixCtx.font = '14px monospace';
	for(let i=0;i<matrixCols;i++){
		const text = String.fromCharCode(0x30A0 + Math.random()*96);
		matrixCtx.fillText(text, i*16, matrixDrops[i]*16);
		if(matrixDrops[i]*16 > matrixH && Math.random()>0.975) matrixDrops[i]=0;
		matrixDrops[i]++;
	}
	matrixRaf = requestAnimationFrame(drawMatrixFrame);
}
function startMatrix(){
	stopMatrix();
	initMatrix();
	lastMatrixTime = 0;
	matrixRaf = requestAnimationFrame(drawMatrixFrame);
}
function stopMatrix(){
	if(matrixRaf) cancelAnimationFrame(matrixRaf);
	matrixRaf = null; lastMatrixTime = 0;
	if(matrixCtx) matrixCtx.clearRect(0,0,matrixW||0,matrixH||0);
}
matrixToggle && matrixToggle.addEventListener('click', ()=>{
	const active = matrixToggle.classList.toggle('active');
	if(prefersReduced) return; // ignore on reduced-motion preference
	if(active) startMatrix(); else stopMatrix();
});
window.addEventListener('resize', ()=>{ if(matrixCanvas && matrixToggle?.classList.contains('active')) initMatrix(); });

// Pause animations when user switches tabs to reduce CPU
document.addEventListener('visibilitychange', ()=>{
	const hidden = document.hidden;
	if(hidden){
		stopMatrix(); stopParticles();
	} else {
		if(matrixToggle?.classList.contains('active') && !prefersReduced) startMatrix();
		if(!prefersReduced) startParticles();
	}
});

/* ---------------------- Particles background ---------------------- */
const particlesCanvas = document.getElementById('particles');
let pCtx, pW, pH, particles = [], pRaf = null;
function initParticles(){
	if(!particlesCanvas) return;
	particlesCanvas.width = window.innerWidth;
	particlesCanvas.height = window.innerHeight;
	pW = particlesCanvas.width; pH = particlesCanvas.height;
	pCtx = particlesCanvas.getContext('2d');
	particles = [];
	// adaptive particle count based on width, lower on small screens
	const count = Math.max(8, Math.floor(pW * 0.01));
	for(let i=0;i<count;i++){
		particles.push({
			x: Math.random()*pW,
			y: Math.random()*pH,
			r: 0.6 + Math.random()*2.2,
			vx: (Math.random()-0.5)*0.25,
			vy: (Math.random()-0.5)*0.45
		});
	}
}
function drawParticlesFrame(){
	if(!pCtx) return;
	pCtx.clearRect(0,0,pW,pH);
	for(const p of particles){
		p.x += p.vx; p.y += p.vy;
		if(p.x < -10) p.x = pW + 10;
		if(p.x > pW + 10) p.x = -10;
		if(p.y < -10) p.y = pH + 10;
		if(p.y > pH + 10) p.y = -10;
		const g = pCtx.createRadialGradient(p.x,p.y,0,p.x,p.y,p.r*6);
		g.addColorStop(0,'rgba(0,240,255,0.12)');
		g.addColorStop(1,'rgba(0,240,255,0.01)');
		pCtx.fillStyle = g;
		pCtx.beginPath();
		pCtx.arc(p.x,p.y,p.r,0,Math.PI*2);
		pCtx.fill();
	}
	pRaf = requestAnimationFrame(drawParticlesFrame);
}
function startParticles(){ stopParticles(); initParticles(); if(!prefersReduced) pRaf = requestAnimationFrame(drawParticlesFrame); }
function stopParticles(){ if(pRaf) cancelAnimationFrame(pRaf); pRaf = null; if(pCtx) pCtx.clearRect(0,0,pW||0,pH||0); }
// auto-start particles for subtle motion
startParticles();
window.addEventListener('resize', ()=>{ if(particlesCanvas) initParticles(); });

/* ---------------------- Terminal typing demo ---------------------- */
const terminal = document.getElementById('terminal');
const demoLines = [
	'$ sudo run-scan --target 10.0.0.0/24',
	'Initializing scan modules...',
	'Payloads loaded: 12 modules',
	'Scanning 192.168.1.0/24 [####....] 64% ',
	'Open ports found: 22, 80, 443',
	'Checking headers and cookies...',
	'Report: 3 low-risk findings (demo)',
	'$ cat report.md',
	'Demo complete — no real systems were touched.'
];
function typeTerminal(lines, el, index=0){
	if(!el) return;
	if(index >= lines.length) return;
	const line = lines[index];
	let pos = 0;
	const node = document.createElement('div');
	el.appendChild(node);
	const interval = setInterval(()=>{
		node.textContent = line.slice(0,pos+1);
		pos++;
		el.scrollTop = el.scrollHeight;
		if(pos >= line.length){
			clearInterval(interval);
			setTimeout(()=>typeTerminal(lines, el, index+1), 420);
		}
	}, 30 + Math.random()*40);
}
if(terminal){
	terminal.textContent = '';
	setTimeout(()=>typeTerminal(demoLines, terminal), 800);
}

/* ---------------------- Hero dynamic role (typewriter) ---------------------- */
const dynamicRole = document.getElementById('dynamicRole');
const roles = ['Cybersecurity', 'Full‑Stack Developer', 'Red Team', 'Security Researcher'];
let roleIdx = 0;
function typeRole(role, el, speed=60, cb){
	if(!el) return cb && cb();
	el.textContent = '';
	let i = 0;
	const t = setInterval(()=>{
		el.textContent = role.slice(0, i+1);
		i++;
		if(i >= role.length){
			clearInterval(t);
			setTimeout(()=>cb && cb(), 900);
		}
	}, speed);
}
function cycleRoles(){
	if(!dynamicRole) return;
	if(prefersReduced) { dynamicRole.textContent = roles[0]; return; }
	const next = roles[roleIdx % roles.length];
	typeRole(next, dynamicRole, 48, ()=>{
		roleIdx++;
		setTimeout(cycleRoles, 800);
	});
}
cycleRoles();

/* ---------------------- Badge pulse ---------------------- */
const badges = document.querySelectorAll('.badge');
if(badges.length){
	setInterval(()=>{
		const i = Math.floor(Math.random()*badges.length);
		badges.forEach(b=>b.classList.remove('pulse'));
		badges[i].classList.add('pulse');
		setTimeout(()=>badges[i].classList.remove('pulse'), 900);
	}, 1400);
}

/* ---------------------- Animate skill bars on reveal ---------------------- */
function animateSkillBars(){
	document.querySelectorAll('.skill-bar').forEach(bar=>{
		const fill = bar.querySelector('.skill-fill');
		const label = bar.querySelector('.skill-label');
		const pct = Number(bar.getAttribute('data-progress') || 0);
		// animate width using rAF for smoothness
		let start = null; const duration = 900; const from = 0; const to = Math.min(100, pct);
		function step(ts){
			if(!start) start = ts;
			const t = Math.min(1, (ts - start)/duration);
			const value = Math.round(from + (to - from) * t);
			fill.style.width = value + '%';
			label.textContent = value + '%';
			if(t < 1) requestAnimationFrame(step);
		}
		requestAnimationFrame(step);
	});
}

// trigger animateSkillBars when skills section reveals
const skillsSection = document.getElementById('skills');
if(skillsSection){
	const sObs = new IntersectionObserver((entries)=>{
		entries.forEach(e=>{ if(e.isIntersecting){ animateSkillBars(); sObs.disconnect(); } });
	},{threshold:0.2});
	sObs.observe(skillsSection);
}

/* ---------------------- Button ripple effect ---------------------- */
document.addEventListener('click', (e)=>{
	const btn = e.target.closest('.btn');
	if(!btn) return;
	const rect = btn.getBoundingClientRect();
	const ripple = document.createElement('span');
	ripple.className = 'ripple';
	const size = Math.max(rect.width, rect.height) * 1.2;
	ripple.style.width = ripple.style.height = size + 'px';
	ripple.style.left = (e.clientX - rect.left - size/2) + 'px';
	ripple.style.top = (e.clientY - rect.top - size/2) + 'px';
	btn.appendChild(ripple);
	setTimeout(()=> ripple.remove(), 650);
});

/* ---------------------- Scroll progress indicator ---------------------- */
const scrollProgress = document.getElementById('scrollProgress');
function updateScrollProgress(){
	if(!scrollProgress) return;
	const h = document.documentElement.scrollHeight - window.innerHeight;
	const pct = h > 0 ? (window.scrollY / h) * 100 : 0;
	scrollProgress.style.width = pct + '%';
}
window.addEventListener('scroll', ()=>{
	// throttle with rAF
	if(typeof window._spRaf !== 'undefined') return;
	window._spRaf = requestAnimationFrame(()=>{ updateScrollProgress(); window._spRaf = undefined; });
});
updateScrollProgress();
