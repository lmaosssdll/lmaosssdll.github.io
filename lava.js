// Lava-lamp bubbles: black blobs rising on a dark-grey background.
const canvas = document.getElementById('lava');
const ctx = canvas.getContext('2d');
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

let w = 0, h = 0, bubbles = [];

function makeBubble(startAnywhere) {
  const big = Math.random() < 0.35;
  return {
    x: Math.random() * w,
    y: startAnywhere ? Math.random() * h : h + 120,
    r: big ? 50 + Math.random() * 60 : 14 + Math.random() * 30,
    speed: big ? 0.25 + Math.random() * 0.4 : 0.5 + Math.random() * 0.8,
    wobble: 10 + Math.random() * 30,
    phase: Math.random() * Math.PI * 2,
    drift: (Math.random() - 0.5) * 0.3,
    squashSpeed: 0.0006 + Math.random() * 0.0012,
  };
}

function resize() {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  w = window.innerWidth;
  h = window.innerHeight;
  canvas.width = w * dpr;
  canvas.height = h * dpr;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  if (!bubbles.length) {
    bubbles = Array.from({ length: 20 }, () => makeBubble(true));
  }
}

function draw(t) {
  // Background is painted by CSS; canvas stays transparent.
  ctx.clearRect(0, 0, w, h);
  ctx.fillStyle = '#000';

  for (const b of bubbles) {
    if (!reduced) {
      b.y -= b.speed;
      b.x += b.drift + Math.sin(t * 0.001 + b.phase) * 0.15;
      if (b.y < -b.r * 2) Object.assign(b, makeBubble(false));
    }
    const squash = 1 + Math.sin(t * b.squashSpeed + b.phase) * 0.18;
    const x = b.x + Math.sin(t * 0.0008 + b.phase) * b.wobble * 0.3;

    ctx.save();
    ctx.globalAlpha = 0.92;
    ctx.beginPath();
    ctx.ellipse(x, b.y, b.r, b.r * squash, 0, 0, Math.PI * 2);
    ctx.fill();
    // smaller satellite circle makes the blob look gooey, not perfect
    ctx.beginPath();
    ctx.arc(x + b.r * 0.55, b.y + b.r * 0.45, b.r * 0.55, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
  if (!reduced) requestAnimationFrame(draw);
}

window.addEventListener('resize', resize);
resize();
requestAnimationFrame(draw);
