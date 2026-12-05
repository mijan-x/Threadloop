/* Denim twill swatches drawn as SVG, shared by the landing page and the app. */
window.Fabric = (function () {
  function twill(w, h, seed) {
    let s = '';
    for (let y = -h; y < h * 2; y += 7) {
      s += `<line x1="0" y1="${y}" x2="${w}" y2="${y + w * 0.42}" stroke="#3B5B8C" stroke-width="2.6" opacity=".85"/>`;
    }
    for (let x = 0; x < w; x += 11) {
      s += `<line x1="${x}" y1="0" x2="${x}" y2="${h}" stroke="#1E3358" stroke-width="1" opacity=".5"/>`;
    }
    // slub texture: a few lighter flecks, deterministic
    let r = seed || 7;
    for (let i = 0; i < 26; i++) {
      r = (r * 9301 + 49297) % 233280;
      const fx = (r / 233280) * w;
      r = (r * 9301 + 49297) % 233280;
      const fy = (r / 233280) * h;
      s += `<rect x="${fx.toFixed(1)}" y="${fy.toFixed(1)}" width="9" height="1.6" fill="#7E9CC8" opacity=".35" transform="rotate(22 ${fx} ${fy})"/>`;
    }
    return s;
  }
  const FLAWS = {
    hole: (w, h) => `<ellipse cx="${w * 0.62}" cy="${h * 0.52}" rx="${w * 0.045}" ry="${h * 0.045}" fill="#0C1526"/><ellipse cx="${w * 0.62}" cy="${h * 0.52}" rx="${w * 0.06}" ry="${h * 0.062}" fill="none" stroke="#9DB6DA" stroke-width="2" opacity=".55"/>`,
    yarn: (w, h) => `<path d="M${w * 0.18} ${h * 0.3} C${w * 0.34} ${h * 0.26} ${w * 0.46} ${h * 0.34} ${w * 0.68} ${h * 0.27}" stroke="#C9D8EE" stroke-width="3.2" fill="none"/><path d="M${w * 0.43} ${h * 0.3} l${w * 0.03} -${h * 0.035}" stroke="#C9D8EE" stroke-width="2.4"/>`,
    stain: (w, h) => `<ellipse cx="${w * 0.36}" cy="${h * 0.66}" rx="${w * 0.08}" ry="${h * 0.06}" fill="#2B2A1F" opacity=".55"/><ellipse cx="${w * 0.39}" cy="${h * 0.64}" rx="${w * 0.04}" ry="${h * 0.03}" fill="#3A3726" opacity=".5"/>`,
    none: () => ''
  };
  const BOXES = { hole: [0.54, 0.43, 0.16, 0.18], yarn: [0.15, 0.2, 0.56, 0.15], stain: [0.26, 0.56, 0.2, 0.18] };
  function swatch(kind, w, h, label) {
    w = w || 560; h = h || 380;
    return `<svg viewBox="0 0 ${w} ${h}" preserveAspectRatio="xMidYMid slice" role="img" aria-label="${label || 'Denim fabric sample'}"><rect width="${w}" height="${h}" fill="#284673"/>${twill(w, h, kind.length * 13)}${(FLAWS[kind] || FLAWS.none)(w, h)}</svg>`;
  }
  return { swatch, BOXES };
})();
