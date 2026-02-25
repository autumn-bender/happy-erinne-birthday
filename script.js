// ─── ENVELOPE ───
function openEnvelope() {
  document.getElementById('envelope-screen').classList.add('hide');
  const main = document.getElementById('main');
  main.style.display = 'block';
  setTimeout(() => main.classList.add('show'), 100);
  launchConfetti(60);
}

// ─── PHOTO LOADING ───
function loadPhoto(event, slotId) {
  const file = event.target.files[0];
  if (!file) return;
  const slot = document.getElementById(slotId);
  const reader = new FileReader();
  reader.onload = (e) => {
    slot.querySelectorAll('img.slot-img').forEach(el => el.remove());
    slot.querySelector('.photo-placeholder').style.display = 'none';
    const img = document.createElement('img');
    img.src = e.target.result;
    img.className = 'slot-img';
    slot.appendChild(img);
    setSlotZoom(slot, e.target.result);
  };
  reader.readAsDataURL(file);
}

// ─── ZOOM SETUP ───
function setSlotZoom(slot, src) {
  slot.classList.add('has-photo');
  slot.dataset.src = src;
  slot.addEventListener('click', handleSlotClick);
}

function handleSlotClick(e) {
  const slot = e.currentTarget;
  if (!slot.classList.contains('has-photo')) return;
  if (e.target.tagName === 'INPUT') return;
  e.preventDefault();
  openLightbox(slot.dataset.src);
}

// check hardcoded images on load
window.addEventListener('load', () => {
  document.querySelectorAll('.photo-slot').forEach(slot => {
    const img = slot.querySelector('img.slot-img');
    if (img) {
      img.onload = () => setSlotZoom(slot, img.src);
      if (img.complete && img.naturalWidth > 0) setSlotZoom(slot, img.src);
    }
  });
});

// ─── LIGHTBOX ───
function openLightbox(src) {
  const lb = document.getElementById('lightbox');
  document.getElementById('lightbox-img').src = src;
  lb.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  document.getElementById('lightbox').classList.remove('open');
  document.body.style.overflow = '';
}

function handleLightboxClick(e) {
  if (e.target === document.getElementById('lightbox')) closeLightbox();
}

document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeLightbox();
});

// ─── CAKE ───
let cakeActive = false;

function triggerCake() {
  cakeActive = !cakeActive;
  ['flame1', 'flame2', 'flame3'].forEach(id => {
    document.getElementById(id).classList.toggle('burning', cakeActive);
  });
  if (cakeActive) {
    launchConfetti(200);
    spawnHearts();
  }
}

// ─── CONFETTI ───
const canvas = document.getElementById('confetti-canvas');
const ctx = canvas.getContext('2d');
let pieces = [], animFrame;

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
window.addEventListener('resize', resizeCanvas);
resizeCanvas();

function launchConfetti(count) {
  for (let i = 0; i < count; i++) {
    pieces.push({
      x: Math.random() * canvas.width,
      y: -10 - Math.random() * 200,
      w: 6 + Math.random() * 8,
      h: 8 + Math.random() * 6,
      color: ['#e8637a','#f9d5dc','#d4a853','#f0a0b0','#fff','#ffd700','#c8e6c9','#bbdefb'][Math.floor(Math.random() * 8)],
      rot: Math.random() * 360,
      rotSpeed: (Math.random() - 0.5) * 6,
      vx: (Math.random() - 0.5) * 4,
      vy: 2 + Math.random() * 4,
      alpha: 1
    });
  }
  if (!animFrame) animate();
}

function animate() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  pieces = pieces.filter(p => p.alpha > 0.01);
  pieces.forEach(p => {
    p.x += p.vx;
    p.y += p.vy;
    p.rot += p.rotSpeed;
    if (p.y > canvas.height * 0.8) p.alpha -= 0.02;
    ctx.save();
    ctx.globalAlpha = p.alpha;
    ctx.translate(p.x, p.y);
    ctx.rotate(p.rot * Math.PI / 180);
    ctx.fillStyle = p.color;
    ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
    ctx.restore();
  });
  animFrame = pieces.length > 0 ? requestAnimationFrame(animate) : null;
}

// ─── HEARTS ───
function spawnHearts() {
  const emojis = ['♥', '🌹', '✨', '🎉', '💕', '💖'];
  for (let i = 0; i < 15; i++) {
    setTimeout(() => {
      const el = document.createElement('div');
      el.className = 'heart-float';
      el.textContent = emojis[Math.floor(Math.random() * emojis.length)];
      el.style.left = 20 + Math.random() * 60 + 'vw';
      el.style.top = 40 + Math.random() * 40 + 'vh';
      document.body.appendChild(el);
      setTimeout(() => el.remove(), 2600);
    }, i * 120);
  }
}
