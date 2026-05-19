/* ─── Star Canvas ────────────────────────────────── */
const canvas = document.getElementById('stars');
const ctx = canvas.getContext('2d');

let stars = [];

function resize() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}

function createStars(count) {
  stars = [];
  for (let i = 0; i < count; i++) {
    stars.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 1.5 + 0.3,
      alpha: Math.random(),
      speed: Math.random() * 0.015 + 0.005,
      phase: Math.random() * Math.PI * 2,
      gold: Math.random() < 0.2,
    });
  }
}

function drawStars(time) {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  for (const s of stars) {
    const a = (Math.sin(time * s.speed + s.phase) + 1) / 2;
    ctx.beginPath();
    ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);

    if (s.gold) {
      ctx.fillStyle = `rgba(240, 201, 110, ${a * 0.9 + 0.1})`;
      if (s.r > 1.2) {
        ctx.shadowBlur = 6;
        ctx.shadowColor = 'rgba(240, 201, 110, 0.6)';
      }
    } else {
      ctx.fillStyle = `rgba(220, 230, 255, ${a * 0.8 + 0.1})`;
      ctx.shadowBlur = 0;
    }

    ctx.fill();
    ctx.shadowBlur = 0;
  }
}

let animFrame;
function animate(time) {
  drawStars(time * 0.001);
  animFrame = requestAnimationFrame(animate);
}

window.addEventListener('resize', () => {
  resize();
  createStars(220);
});

resize();
createStars(220);
animate(0);


/* ─── Scroll Reveal ──────────────────────────────── */
const revealEls = document.querySelectorAll('.reveal');
const paraEls = document.querySelectorAll('.letter-para');

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.15 });

revealEls.forEach(el => observer.observe(el));

const paraObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      const index = [...paraEls].indexOf(entry.target);
      setTimeout(() => {
        entry.target.classList.add('visible');
      }, index * 180);
    }
  });
}, { threshold: 0.2 });

paraEls.forEach(el => paraObserver.observe(el));
