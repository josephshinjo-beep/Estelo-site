// Footer year
document.addEventListener('DOMContentLoaded', () => {
  const y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();
});

// Mix & Match (only runs on that page)
document.addEventListener('DOMContentLoaded', () => {
  const patternLayer = document.getElementById('patternLayer');
  const overlay = document.getElementById('colorOverlay');
  if (!patternLayer || !overlay) return;

  // Design thumbs
  document.querySelectorAll('.thumb').forEach(btn => {
    btn.addEventListener('click', () => {
      const src = btn.getAttribute('data-src');
      if (src) {
        patternLayer.src = src;
        // visual selection
        document.querySelectorAll('.thumb').forEach(b => b.style.borderColor = 'transparent');
        btn.style.borderColor = '#2fb5b3';
      }
    });
  });

  // Color + opacity
  const color = document.getElementById('overlayColor');
  const alpha = document.getElementById('overlayAlpha');
  function applyOverlay() {
    const a = parseFloat(alpha.value || 0);
    overlay.style.backgroundColor = hexToRgba(color.value || '#ff7a59', a);
  }
  color && color.addEventListener('input', applyOverlay);
  alpha && alpha.addEventListener('input', applyOverlay);
  applyOverlay();

  // Reset
  const resetBtn = document.getElementById('resetBtn');
  resetBtn && resetBtn.addEventListener('click', () => {
    patternLayer.src = 'd1.jpeg';
    if (color) color.value = '#ff7a59';
    if (alpha) alpha.value = 0.25;
    applyOverlay();
    document.querySelectorAll('.thumb').forEach(b => b.style.borderColor = 'transparent');
    const first = document.querySelector('.thumb[data-src="d1.jpeg"]');
    if (first) first.style.borderColor = '#2fb5b3';
  });

  // Download preview (draws both layers to a canvas)
  const downloadBtn = document.getElementById('downloadBtn');
  downloadBtn && downloadBtn.addEventListener('click', () => {
    const frame = document.querySelector('.shirt-frame');
    const w = frame.clientWidth, h = frame.clientHeight;
    const canvas = document.createElement('canvas');
    canvas.width = w * 2; canvas.height = h * 2;
    const ctx = canvas.getContext('2d');

    // Draw pattern
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      // Draw color overlay
      const rgba = hexToRgba(color.value || '#ff7a59', parseFloat(alpha.value || 0));
      ctx.fillStyle = rgba;
      ctx.globalCompositeOperation = 'multiply';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.globalCompositeOperation = 'source-over';
      // Download
      const a = document.createElement('a');
      a.download = 'estelo-mix.png';
      a.href = canvas.toDataURL('image/png');
      a.click();
    };
    img.src = patternLayer.src;
  });
});

// Helpers
function hexToRgba(hex, a = 1) {
  hex = hex.replace('#','');
  if (hex.length === 3) hex = hex.split('').map(h=>h+h).join('');
  const num = parseInt(hex, 16);
  const r = (num >> 16) & 255;
  const g = (num >> 8) & 255;
  const b = num & 255;
  return `rgba(${r}, ${g}, ${b}, ${a})`;
}
