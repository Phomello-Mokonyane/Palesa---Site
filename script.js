// days since 25 nov 2026
const start = new Date('2026-11-25');
const today = new Date();
const days = Math.floor((today - start) / (1000 * 60 * 60 * 24));
document.getElementById('daysCount').textContent = days;

// sparkles
const wrap = document.getElementById('sparkles');
for (let i = 0; i < 18; i++) {
  const s = document.createElement('span');
  s.style.left = Math.random() * 100 + 'vw';
  s.style.top = Math.random() * 100 + 'vh';
  s.style.animationDelay = (Math.random() * 4) + 's';
  s.style.background = Math.random() > 0.5 ? '#A855F7' : '#fff';
  wrap.appendChild(s);
}

// always button -> confetti
const btn = document.getElementById('alwaysBtn');
const text = document.getElementById('alwaysText');

btn.addEventListener('click', () => {
  text.classList.remove('hidden');
  btn.textContent = 'Always ♡';
  for (let i = 0; i < 40; i++) {
    const c = document.createElement('span');
    c.style.position = 'fixed';
    c.style.left = '50%';
    c.style.top = '70%';
    c.style.width = '8px';
    c.style.height = '8px';
    c.style.background = ['#A855F7', '#fff', '#C4B5FD'][i % 3];
    c.style.borderRadius = '50%';
    c.style.pointerEvents = 'none';
    c.style.zIndex = '99';
    document.body.appendChild(c);
    const angle = Math.random() * Math.PI * 2;
    const dist = 80 + Math.random() * 180;
    c.animate([
      { transform: 'translate(0,0)', opacity: 1 },
      { transform: `translate(${Math.cos(angle)*dist}px, ${Math.sin(angle)*dist + 80}px)`, opacity: 0 }
    ], { duration: 1200, easing: 'ease-out' }).onfinish = () => c.remove();
  }
});