(() => {
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  if (/Firefox/i.test(navigator.userAgent)) return;

  const size = 64;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  // Remove competing static icon links so Chromium uses the animated icon
  // (static HTML still serves favicon.ico/svg/png to crawlers and Firefox).
  document.querySelectorAll('link[rel~="icon"]').forEach((el) => {
    if (el.id !== 'animated-favicon') el.remove();
  });

  let link = document.getElementById('animated-favicon');
  if (!link) {
    link = document.createElement('link');
    link.id = 'animated-favicon';
    link.rel = 'icon';
    link.type = 'image/png';
    link.sizes = `${size}x${size}`;
    document.head.appendChild(link);
  }

  function roundedRect(x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  function polygon(pts, fill) {
    ctx.beginPath();
    ctx.moveTo(pts[0][0], pts[0][1]);
    for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]);
    ctx.closePath();
    ctx.fillStyle = fill;
    ctx.fill();
  }

  const start = performance.now();
  const period = 2400;

  function draw(now) {
    const t = ((now - start) % period) / period;
    const wave = (1 - Math.cos(t * Math.PI * 2)) / 2; // smooth 0 -> 1 -> 0
    const bobY = -3.2 * wave;
    const angle = ((-6 + 12 * wave) * Math.PI) / 180;
    const swayX = -1.6 + 3.2 * wave;
    const swayY = 0.6 - 1.2 * wave;

    ctx.clearRect(0, 0, size, size);

    // White rounded background
    roundedRect(0, 0, size, size, 14);
    ctx.fillStyle = '#ffffff';
    ctx.fill();

    // Bobbing paper boat
    ctx.save();
    ctx.translate(32, 31.5 + bobY);
    ctx.rotate(angle);
    ctx.translate(-32, -34);
    polygon([[32, 13], [20, 36], [32, 36]], '#20231f');
    polygon([[32, 13], [32, 36], [44, 36]], '#4f564d');
    polygon([[10, 29.5], [32, 34.5], [32, 44], [18.5, 44]], '#20231f');
    polygon([[54, 29.5], [32, 34.5], [32, 44], [45.5, 44]], '#3c423a');
    ctx.restore();

    // Swaying sage-green wave
    ctx.save();
    ctx.translate(swayX, swayY);
    ctx.beginPath();
    ctx.moveTo(11, 47);
    ctx.quadraticCurveTo(18, 42, 25, 47);
    ctx.quadraticCurveTo(32, 52, 39, 47);
    ctx.quadraticCurveTo(46, 42, 53, 47);
    ctx.strokeStyle = '#64796b';
    ctx.lineWidth = 4.6;
    ctx.lineCap = 'round';
    ctx.stroke();
    ctx.restore();

    link.href = canvas.toDataURL('image/png');
  }

  draw(start);
  setInterval(() => draw(performance.now()), 100);
})();
