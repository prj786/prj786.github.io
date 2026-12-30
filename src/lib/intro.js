// The intro: an empty ewe desktop, Super+Enter five times, and the five windows
// gather into the logo; then the head and the earring. frame(t, palette) returns
// the SVG content of one moment (viewBox 0 0 1600 1000, t in seconds); it needs hex
// colors. Intro.svelte plays it.
const WINS = "M164 76L264 76A8 8 0 0 1 272 84L272 428A8 8 0 0 1 264 436L164 436A36 36 0 0 1 128 400L128 384.7A6 6 0 0 1 133.5 378.8A61 61 0 0 0 188.4 326.8L194.1 287.2A6 6 0 0 1 201.1 282.2A64.1 64.1 0 0 0 230.4 280.6A36 36 0 0 0 256.2 244.2A79.3 79.3 0 0 0 199.7 172.2A6 6 0 0 1 196.4 169.8A82 82 0 0 0 133.6 133.2A6 6 0 0 1 128 127.2L128 112A36 36 0 0 1 164 76ZM296 76H372A8 8 0 0 1 380 84V256A8 8 0 0 1 372 264H296A8 8 0 0 1 288 256V84A8 8 0 0 1 296 76ZM296 280H372A8 8 0 0 1 380 288V428A8 8 0 0 1 372 436H296A8 8 0 0 1 288 428V288A8 8 0 0 1 296 280ZM404 76H452A36 36 0 0 1 488 112V224A8 8 0 0 1 480 232H404A8 8 0 0 1 396 224V84A8 8 0 0 1 404 76ZM404 248H480A8 8 0 0 1 488 256V400A36 36 0 0 1 452 436H404A8 8 0 0 1 396 428V256A8 8 0 0 1 404 248Z";
const HEAD = "M79.6 183A58 58 0 0 1 176.4 183A30 30 0 0 0 192.8 195.2A55.3 55.3 0 0 1 232.2 245.4A12 12 0 0 1 223.6 257.5A40.1 40.1 0 0 1 187.4 250.4A8 8 0 0 0 174.5 255.5L164.6 323.3A37 37 0 0 1 91.4 323.3L81.5 255.5A8 8 0 0 0 68.6 250.4A40.1 40.1 0 0 1 32.4 257.5A12 12 0 0 1 23.8 245.4A55.3 55.3 0 0 1 63.2 195.2A30 30 0 0 0 79.6 183Z";
const PIERCED = "M79.6 183A58 58 0 0 1 176.4 183A30 30 0 0 0 192.8 195.2A55.3 55.3 0 0 1 232.2 245.4A12 12 0 0 1 223.6 257.5A40.1 40.1 0 0 1 187.4 250.4A8 8 0 0 0 174.5 255.5L164.6 323.3A37 37 0 0 1 91.4 323.3L81.5 255.5A8 8 0 0 0 68.6 250.4A40.1 40.1 0 0 1 65 252.9Q63.2 254 62.9 251.8A20 27 5 0 0 45.6 232A7 7 0 0 0 44.4 246A6 13 5 0 1 49.3 256.5Q49.3 258.7 47.1 259A40.1 40.1 0 0 1 32.4 257.5A12 12 0 0 1 23.8 245.4A55.3 55.3 0 0 1 63.2 195.2A30 30 0 0 0 79.6 183Z";   // the head with the slot the earring goes through
const EAR = {"hx":45,"hy":239,"R":20,"rx":13,"w":6,"g":4,"rot":5,"tip":162};
// a hoop seen at an angle: its front strand, its back strand, and the slot in the ear. rx < 0 = turned the other way
const hoop = function(o){
const m=o.rx<0?-1:1, rx=Math.max(0.6,Math.abs(o.rx)), R=o.R, h=o.w/2, k=(o.rot||0)*Math.PI/180, g=o.g, D=Math.PI/180;
const n=v=>+v.toFixed(1), at=(x,y)=>[o.hx+m*x*Math.cos(k)-y*Math.sin(k), o.hy+m*x*Math.sin(k)+y*Math.cos(k)];
const pt=(x,y)=>{const p=at(x,y);return n(p[0])+' '+n(p[1])};
const rad=d=>[Math.max(0.3,rx+d),R+d], E=(d,a)=>{const q=rad(d);return [q[0]*Math.cos(a*D),R+q[1]*Math.sin(a*D)]};
const S=s=>m<0?1-s:s, arc=(d,a,s)=>{const q=rad(d);return 'A'+n(q[0])+' '+n(q[1])+' '+n(o.rot||0)+' 0 '+S(s)+' '+pt(...E(d,a))}, cir=(r,s,x,y)=>'A'+n(r)+' '+n(r)+' 0 0 '+S(s)+' '+pt(x,y);
const c=h+g;
// edge-on: just a bar
const bar=(b,y0,y1)=>'M'+pt(-b,y0)+cir(b,1,b,y0)+'L'+pt(b,y1)+cir(b,1,-b,y1)+'Z';
if(rx<h*1.3) return {front:bar(rx+h,0,2*R-rx),back:'',cut:bar(rx+c,0,R),E:(d,a)=>at(...E(d,a)),rad,c,h};
const T=E(h,o.tip||142), B=E(-h,90), rc=(T[0]*T[0]+(T[1]-B[1])**2)/(2*Math.max(0.2,B[1]-T[1]));
const front='M'+pt(0,-h)+arc(h,90,1)+arc(h,o.tip||142,1)+cir(rc,0,B[0],B[1])+arc(-h,-90,0)+cir(h,1,0,-h)+'Z';
const e=Math.min(236,203+(m<0?15:0)+Math.max(0,rx/R-0.65)*94), back='M'+pt(...E(h,88))+arc(h,e,1)+'L'+pt(...E(-h,e))+arc(-h,88,0)+'Z';
const cut='M'+pt(0,-c)+arc(c,30,1)+'L'+pt(...E(-c,30))+arc(-c,-90,0)+cir(c,1,0,-c)+'Z';
return {front,back,cut,E:(d,a)=>at(...E(d,a)),rad,c,h};
};
const DARK = { bg: '#0b0a08', raised: '#151411', ink: '#faf9f6', muted: '#a8a49d', line: '#2c2a26', accent: '#eeb407' };
export const DUR = 7.6;
const PRESS = [0.8, 1.5, 2.1, 2.6, 3.05];      // each Super+Enter
const GATHER = 3.85, HEADIN = 4.5, RING = 5.4;
// the logo sits in the scene at this scale and place
export const K = 1.7, OX = 800 - 255.5 * K, OY = 500 - 256 * K;

const clamp = (v) => Math.max(0, Math.min(1, v));
const lerp = (a, b, k) => a + (b - a) * k;
const n = (v) => +v.toFixed(2);
const bez = (x1, y1, x2, y2) => (x) => {
  if (x <= 0) return 0; if (x >= 1) return 1;
  let lo = 0, hi = 1, u = x;
  for (let i = 0; i < 22; i++) { const c = 3 * u * (1 - u) * (1 - u) * x1 + 3 * u * u * (1 - u) * x2 + u * u * u; if (c < x) lo = u; else hi = u; u = (lo + hi) / 2; }
  return 3 * u * (1 - u) * (1 - u) * y1 + 3 * u * u * (1 - u) * y2 + u * u * u;
};
const snap = bez(0.16, 1, 0.3, 1);             // ewe's own window curve
const inOut = bez(0.65, 0.05, 0.36, 1);
const slide = bez(0.5, 0, 0.16, 1.1);           // slow start, a touch past the end
const spring = (s, f, d) => 1 - Math.exp(-d * s) * Math.cos(f * s);
const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const mix = (a, b, k) => { const p = hex(a), q = hex(b); return '#' + p.map((v, i) => Math.round(lerp(v, q[i], k)).toString(16).padStart(2, '0')).join(''); };
const box = (x, y, w, h, r) => {
  const [a, b, c, d] = r;
  return 'M' + n(x + a) + ' ' + n(y) + 'H' + n(x + w - b) + 'A' + n(b) + ' ' + n(b) + ' 0 0 1 ' + n(x + w) + ' ' + n(y + b) + 'V' + n(y + h - c) + 'A' + n(c) + ' ' + n(c) + ' 0 0 1 ' + n(x + w - c) + ' ' + n(y + h) + 'H' + n(x + d) + 'A' + n(d) + ' ' + n(d) + ' 0 0 1 ' + n(x) + ' ' + n(y + h - d) + 'V' + n(y + a) + 'A' + n(a) + ' ' + n(a) + ' 0 0 1 ' + n(x + a) + ' ' + n(y) + 'Z';
};

// the desktop after each key press: x, y, w, h of every open window
const X = 16, Y = 68, W = 1568, H = 916, G = 16;
const c1 = 690, c2 = (W - c1 - 2 * G) / 2, x2 = X + c1 + G, x3 = x2 + c2 + G, half = (W - G) / 2;
const up = 485, dn = H - G - up;
const STEP = [
  [],
  [[X, Y, W, H]],
  [[X, Y, half, H], [X + half + G, Y, half, H]],
  [[X, Y, c1, H], [x2, Y, c2, H], [x3, Y, c2, H]],
  [[X, Y, c1, H], [x2, Y, c2, up], [x3, Y, c2, H], [x2, Y + up + G, c2, dn]],
  [[X, Y, c1, H], [x2, Y, c2, up], [x3, Y, c2, dn], [x2, Y + up + G, c2, dn], [x3, Y + dn + G, c2, up]]
];
// the same five windows inside the logo (units), with their corners
const R = 36, r = 8;
const LOGO = [
  [128, 76, 144, 360, [R, r, r, R]], [288, 76, 92, 188, [r, r, r, r]], [396, 76, 92, 156, [r, R, r, r]],
  [288, 280, 92, 156, [r, r, r, r]], [396, 248, 92, 188, [r, r, R, r]]
];

export function frame(t, pal) {
  const p = Object.assign({}, DARK, pal || {});
  const g = inOut(clamp((t - GATHER) / 0.75));          // desktop -> logo
  const desk = 1 - clamp((t - GATHER) / 0.35);
  let s = '<rect width="1600" height="1000" fill="' + p.bg + '"/>';

  // the bar
  if (desk > 0) {
    s += '<g opacity="' + n(desk) + '"><rect width="1600" height="52" fill="' + p.raised + '"/><rect y="51" width="1600" height="1" fill="' + p.line + '"/>';
    s += '<rect x="24" y="20" width="36" height="12" rx="6" fill="' + p.accent + '"/>';
    for (let i = 0; i < 3; i++) s += '<circle cx="' + (80 + i * 24) + '" cy="26" r="6" fill="' + p.line + '"/>';
    s += '<text x="800" y="33" text-anchor="middle" font-family="Geist,sans-serif" font-weight="500" font-size="20" fill="' + p.ink + '">12:30</text>';
    s += '<path fill="none" stroke="' + p.muted + '" stroke-width="2.5" stroke-linecap="round" d="M1490 23a15 15 0 0 1 20 0M1495 29a8 8 0 0 1 10 0M1536 19h24a3 3 0 0 1 3 3v8a3 3 0 0 1-3 3h-24a3 3 0 0 1-3-3v-8a3 3 0 0 1 3-3zM1567 24v4"/><rect x="1537" y="23" width="16" height="6" rx="1" fill="' + p.muted + '"/></g>';
  }

  // the windows
  const open = PRESS.filter((x) => t >= x).length;
  const exact = t >= HEADIN + 0.75;
  if (!exact) for (let i = 0; i < open; i++) {
    let q = STEP[i + 1][i].slice();
    for (let k = i + 2; k <= open; k++) { const e = snap(clamp((t - PRESS[k - 1]) / 0.5)); q = q.map((v, j) => lerp(v, STEP[k][i][j], e)); }
    const a = snap(clamp((t - PRESS[i]) / 0.42)), z = lerp(0.92, 1, a), fade = clamp((t - PRESS[i]) / 0.16);
    q = [q[0] + q[2] * (1 - z) / 2, q[1] + q[3] * (1 - z) / 2, q[2] * z, q[3] * z];
    const l = LOGO[i], to = [OX + l[0] * K, OY + l[1] * K, l[2] * K, l[3] * K];
    const b = q.map((v, j) => lerp(v, to[j], g)), rad = l[4].map((v) => lerp(16, v * K, g));
    const focused = i === open - 1;
    s += '<g opacity="' + n(fade) + '"><path fill="' + mix(mix(p.raised, p.line, 0.45), p.ink, g) + '" d="' + box(b[0], b[1], b[2], b[3], rad) + '"/>';
    if (desk > 0) {
      s += '<g opacity="' + n(desk) + '"><path fill="none" stroke="' + (focused ? p.accent : p.line) + '" stroke-width="3" d="' + box(b[0] + 1.5, b[1] + 1.5, b[2] - 3, b[3] - 3, rad) + '"/>';
      s += '<path fill="none" stroke="' + p.accent + '" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" d="M' + n(b[0] + 32) + ' ' + n(b[1] + 34) + 'l9 9l-9 9"/>';
      if (!focused || (t - PRESS[i]) % 0.9 < 0.55) s += '<rect x="' + n(b[0] + 56) + '" y="' + n(b[1] + 31) + '" width="12" height="24" fill="' + (focused ? p.ink : 'none') + '" stroke="' + (focused ? p.ink : p.muted) + '" stroke-width="2"/>';
      s += '</g>';
    }
    s += '</g>';
  }

  // the head, then the earring through the ear
  if (t >= HEADIN) {
    const u = t - HEADIN, dx = (1 - slide(clamp(u / 0.75))) * -210, o = clamp(u / 0.14);
    const v = t - RING, nod = v > 0 ? 2.2 * Math.exp(-5 * v) * Math.sin(13 * v) : 0;
    s += '<g transform="translate(' + n(OX) + ' ' + n(OY) + ') scale(' + K + ')">';
    if (exact) s += '<path fill="' + p.ink + '" d="' + WINS + '"/>';
    s += '<g transform="translate(' + n(dx) + ' 0) rotate(' + n(-nod) + ' 128 330)" opacity="' + n(o) + '">';
    if (!exact) s += '<path fill="' + p.bg + '" stroke="' + p.bg + '" stroke-width="48" stroke-linejoin="round" d="' + HEAD + '"/>';
    if (v <= 0) s += '<path fill="' + p.accent + '" d="' + HEAD + '"/>';
    else {
      // the hoop closes through the ear, spins once and swings to rest
      const pop = Math.max(0.05, spring(v, 9, 8)), rest = Math.asin(EAR.rx / EAR.R), done = v > 1.9;
      const spin = Math.pow(1 - clamp(v / 1.5), 2.4) * Math.PI * 2, twist = 0.5 * Math.exp(-2.2 * v) * Math.sin(7 * v), hush = 1 - clamp((v - 1.3) / 0.6);
      const h = hoop(done ? EAR : Object.assign({}, EAR, {
        R: EAR.R * pop, w: EAR.w * Math.min(1, pop), g: EAR.g * Math.min(1, pop),
        rx: EAR.R * pop * Math.sin(rest + spin + twist * hush), rot: EAR.rot + 24 * Math.exp(-2.4 * v) * Math.sin(8.5 * v) * hush
      }));
      s += '<path fill="' + mix(p.bg, p.ink, 0.65) + '" d="' + h.back + '"/><path fill="' + p.accent + '" d="' + (done ? PIERCED : HEAD) + '"/>';
      if (!done) s += '<path fill="' + p.bg + '" d="' + h.cut + '"/>';
      s += '<path fill="' + p.ink + '" d="' + h.front + '"/>';
    }
    s += '</g></g>';
  }

  // the keys
  const kIn = clamp((t - 0.25) / 0.3) * (1 - clamp((t - PRESS[4] - 0.35) / 0.3));
  if (kIn > 0) {
    let d = 0; for (const x of PRESS) { const e = t - x; if (e > -0.09 && e < 0.2) d = Math.max(d, e < 0 ? (e + 0.09) / 0.09 : e < 0.08 ? 1 : 1 - (e - 0.08) / 0.12); }
    const key = (x, w, label) => '<g transform="translate(0 ' + n(5 * d) + ')"><rect x="' + x + '" y="848" width="' + w + '" height="72" rx="14" fill="' + mix(p.raised, p.accent, d) + '" stroke="' + mix(p.line, p.accent, d) + '" stroke-width="2"/><text x="' + (x + w / 2) + '" y="893" text-anchor="middle" font-family="Geist,sans-serif" font-weight="600" font-size="26" fill="' + (d > 0.35 ? '#020202' : p.ink) + '">' + label + '</text></g>';
    s += '<g opacity="' + n(kIn) + '" transform="translate(0 ' + n((1 - clamp((t - 0.25) / 0.3)) * 12) + ')"><rect x="622" y="828" width="356" height="118" rx="26" fill="' + p.bg + '" stroke="' + p.line + '" stroke-width="2"/>' + key(644, 140, 'Super') + '<path stroke="' + p.muted + '" stroke-width="3" stroke-linecap="round" d="M792 884h16M800 876v16"/>' + key(816, 140, 'Enter') + '</g>';
  }
  return s;
}
