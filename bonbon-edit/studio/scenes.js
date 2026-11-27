// Studio photo 3D : génère des images de bonbons photoréalistes (rendu Three.js).
// URL : render.html?scene=oursons&w=1600&h=1600&t=0   (t = angle de rotation de la caméra, 0..1)
import * as THREE from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import { MarchingCubes } from "three/addons/objects/MarchingCubes.js";

const q = new URLSearchParams(location.search);
const SCENE = q.get("scene") ?? "oursons";
const W = +(q.get("w") ?? 1200);
const H = +(q.get("h") ?? 1200);
const T = +(q.get("t") ?? 0);

// Générateur pseudo-aléatoire déterministe (même image à chaque rendu)
let seed = 1234;
const rnd = () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
const pick = (a) => a[Math.floor(rnd() * a.length)];

const renderer = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true });
renderer.setPixelRatio(1);
renderer.setSize(W, H);
renderer.toneMapping = THREE.NeutralToneMapping;
renderer.toneMappingExposure = 1.0;
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
document.body.appendChild(renderer.domElement);

const scene = new THREE.Scene();
const pmrem = new THREE.PMREMGenerator(renderer);
scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;

const camera = new THREE.PerspectiveCamera(32, W / H, 0.1, 200);

function studio(bg, { light = 1.0 } = {}) {
  const c = new THREE.Color(bg);
  scene.background = c;
  scene.fog = new THREE.Fog(c, 26, 60);
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(200, 200), new THREE.MeshStandardMaterial({ color: c, roughness: 0.92 }));
  ground.rotation.x = -Math.PI / 2;
  ground.receiveShadow = true;
  scene.add(ground);
  const key = new THREE.DirectionalLight(0xfff4e8, 2.6 * light);
  key.position.set(-6, 12, 7);
  key.castShadow = true;
  key.shadow.mapSize.set(2048, 2048);
  key.shadow.radius = 8;
  key.shadow.blurSamples = 16;
  key.shadow.bias = -0.0004;
  Object.assign(key.shadow.camera, { left: -12, right: 12, top: 12, bottom: -12, near: 1, far: 40 });
  scene.add(key);
  const rim = new THREE.DirectionalLight(0xffffff, 1.4 * light);
  rim.position.set(8, 6, -8);
  scene.add(rim);
  scene.add(new THREE.HemisphereLight(0xffffff, c, 0.6 * light));
}

function orbit(radius, height, target = new THREE.Vector3(), base = 0.6) {
  const a = base + T * Math.PI * 2;
  camera.position.set(Math.sin(a) * radius, height, Math.cos(a) * radius);
  camera.lookAt(target);
}

// ---------- Matériaux ----------
const gummy = (color) =>
  new THREE.MeshPhysicalMaterial({
    color, roughness: 0.28, transmission: 0.55, thickness: 1.2, ior: 1.42,
    attenuationColor: new THREE.Color(color), attenuationDistance: 0.6,
    clearcoat: 0.6, clearcoatRoughness: 0.25, sheen: 0.2,
  });
const glossy = (color) => new THREE.MeshPhysicalMaterial({ color, roughness: 0.18, clearcoat: 1, clearcoatRoughness: 0.06 });

function stripeTexture(colors, { w = 512, h = 512, angle = 0, band = 48 } = {}) {
  const cv = document.createElement("canvas");
  cv.width = w; cv.height = h;
  const g = cv.getContext("2d");
  g.translate(w / 2, h / 2); g.rotate(angle); g.translate(-w, -h);
  for (let i = 0; i * band < w * 3; i++) { g.fillStyle = colors[i % colors.length]; g.fillRect(i * band, 0, band, h * 3); }
  const t = new THREE.CanvasTexture(cv);
  t.colorSpace = THREE.SRGBColorSpace;
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.anisotropy = 8;
  return t;
}

function noiseTexture(size = 256, strength = 60) {
  const cv = document.createElement("canvas");
  cv.width = cv.height = size;
  const g = cv.getContext("2d");
  const img = g.createImageData(size, size);
  for (let i = 0; i < size * size; i++) {
    const v = 128 + (rnd() - 0.5) * strength * 2;
    img.data[i * 4] = v; img.data[i * 4 + 1] = v; img.data[i * 4 + 2] = 255; img.data[i * 4 + 3] = 255;
  }
  g.putImageData(img, 0, 0);
  const t = new THREE.CanvasTexture(cv);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  return t;
}

// ---------- Bonbons ----------
// Un ourson est modélisé une fois (MarchingCubes), puis réutilisé pour tous les oursons.
let BEAR_GEO = null;
function bearGeometry() {
  if (BEAR_GEO) return BEAR_GEO;
  const mc = new MarchingCubes(60, new THREE.MeshBasicMaterial(), false, false, 40000);
  mc.isolation = 70;
  // [x, y, z, rayon] dans le cube [0,1] ; force = isolation × rayon² pour un rayon visible
  const balls = [
    [0.5, 0.37, 0.5, 0.15], // ventre
    [0.5, 0.5, 0.5, 0.11], // poitrine
    [0.5, 0.69, 0.5, 0.135], // tête
    [0.385, 0.8, 0.5, 0.058], [0.615, 0.8, 0.5, 0.058], // oreilles
    [0.5, 0.655, 0.585, 0.06], // museau
    [0.33, 0.5, 0.5, 0.062], [0.67, 0.5, 0.5, 0.062], [0.3, 0.44, 0.5, 0.05], [0.7, 0.44, 0.5, 0.05], // bras
    [0.39, 0.2, 0.5, 0.08], [0.61, 0.2, 0.5, 0.08], [0.38, 0.14, 0.5, 0.06], [0.62, 0.14, 0.5, 0.06], // jambes
  ];
  mc.reset();
  for (const [x, y, z, r] of balls) mc.addBall(x, y, z, 64 * r * r, 12);
  mc.update();
  const n = mc.count;
  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.BufferAttribute(mc.positionArray.slice(0, n * 3), 3));
  geo.setAttribute("normal", new THREE.BufferAttribute(mc.normalArray.slice(0, n * 3), 3));
  // un ourson est plat : on écrase l'axe z et on corrige les normales lisses de MarchingCubes
  geo.scale(1, 1, 0.62);
  const nrm = geo.attributes.normal;
  for (let i = 0; i < nrm.count; i++) {
    const v = new THREE.Vector3(nrm.getX(i), nrm.getY(i), nrm.getZ(i) / 0.62).normalize();
    nrm.setXYZ(i, v.x, v.y, v.z);
  }
  geo.computeBoundingSphere();
  BEAR_GEO = geo;
  return geo;
}

function gummyBear(color, scale = 1) {
  const mesh = new THREE.Mesh(bearGeometry(), gummy(color));
  mesh.scale.setScalar(1.15 * scale);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  return mesh;
}

function lollipop(colors, r = 1.6) {
  const g = new THREE.Group();
  const pts = [];
  const th = 0.42;
  const flat = r - th / 2;
  for (let i = 0; i < 40; i++) pts.push(new THREE.Vector2(0.001 + (flat * i) / 40, -th / 2)); // dessous
  for (let i = 0; i <= 24; i++) {
    const a = (i / 24) * Math.PI;
    pts.push(new THREE.Vector2(flat + Math.sin(a) * th / 2, -Math.cos(a) * th / 2));
  }
  for (let i = 39; i >= 0; i--) pts.push(new THREE.Vector2(0.001 + (flat * i) / 40, th / 2)); // dessus
  const disc = new THREE.LatheGeometry(pts, 96);
  // texture spirale
  const cv = document.createElement("canvas");
  cv.width = cv.height = 1024;
  const c = cv.getContext("2d");
  const turns = 5;
  for (let k = 0; k < 720; k++) {
    c.save();
    c.translate(512, 512);
    c.rotate((k / 720) * Math.PI * 2);
    c.fillStyle = colors[Math.floor((k / 720) * colors.length * turns) % colors.length];
    c.beginPath(); c.moveTo(0, 0); c.arc(0, 0, 520, 0, (Math.PI * 2) / 700); c.fill();
    c.restore();
  }
  const tex = new THREE.CanvasTexture(cv);
  tex.colorSpace = THREE.SRGBColorSpace;
  // projection planaire pour la spirale + torsion
  const pos = disc.attributes.position;
  const uv = disc.attributes.uv;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i), z = pos.getZ(i);
    const rr = Math.hypot(x, z) / r;
    const a = Math.atan2(z, x) + rr * 5.5;
    uv.setXY(i, 0.5 + Math.cos(a) * rr * 0.5, 0.5 + Math.sin(a) * rr * 0.5);
  }
  const m = new THREE.Mesh(disc, new THREE.MeshPhysicalMaterial({ map: tex, roughness: 0.15, clearcoat: 1, clearcoatRoughness: 0.05, transmission: 0.15, thickness: 0.5 }));
  m.rotation.x = Math.PI / 2;
  m.castShadow = true;
  g.add(m);
  const stick = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 4.2, 24), new THREE.MeshStandardMaterial({ color: 0xfbf7ef, roughness: 0.6 }));
  stick.position.y = -r - 2.0;
  stick.castShadow = true;
  g.add(stick);
  return g;
}

function wrapped(color, foil) {
  const g = new THREE.Group();
  const body = new THREE.Mesh(new THREE.SphereGeometry(0.8, 64, 32), new THREE.MeshPhysicalMaterial({ color, metalness: foil ? 0.85 : 0.1, roughness: foil ? 0.25 : 0.12, clearcoat: 1 }));
  body.scale.set(1.25, 0.85, 0.85);
  body.castShadow = true;
  g.add(body);
  for (const side of [-1, 1]) {
    const geo = new THREE.ConeGeometry(0.75, 0.9, 48, 6, true);
    const p = geo.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const a = Math.atan2(p.getZ(i), p.getX(i));
      const k = 1 + Math.sin(a * 9) * 0.12 * (0.5 - p.getY(i) / 0.9);
      p.setX(i, p.getX(i) * k); p.setZ(i, p.getZ(i) * k);
    }
    geo.computeVertexNormals();
    const fan = new THREE.Mesh(geo, new THREE.MeshPhysicalMaterial({ color, metalness: foil ? 0.9 : 0.05, roughness: 0.22, side: THREE.DoubleSide, clearcoat: 1 }));
    fan.rotation.z = side * Math.PI / 2;
    fan.position.x = side * 1.35;
    fan.castShadow = true;
    g.add(fan);
  }
  return g;
}

function marshmallow(c1, c2) {
  const geo = new THREE.CylinderGeometry(0.55, 0.55, 2.2, 64, 32);
  const p = geo.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const y = p.getY(i);
    const ends = 1 - Math.pow(Math.abs(y) / 1.1, 8) * 0.12;
    p.setX(i, p.getX(i) * ends); p.setZ(i, p.getZ(i) * ends);
  }
  geo.computeVertexNormals();
  const tex = stripeTexture([c1, c2], { band: 64, angle: 0.5 });
  tex.repeat.set(1.5, 1);
  const soft = { roughness: 0.85, sheen: 1, sheenRoughness: 0.6, sheenColor: new THREE.Color(0xffffff) };
  const cap = new THREE.MeshPhysicalMaterial({ color: c2 === "#ffffff" ? c1 : c2, ...soft });
  const m = new THREE.Mesh(geo, [new THREE.MeshPhysicalMaterial({ map: tex, ...soft }), cap, cap]);
  m.castShadow = true;
  m.receiveShadow = true;
  return m;
}

function sourStrip(colors) {
  const g = new THREE.Group();
  const seg = 2.4 / colors.length;
  const bump = noiseTexture(256, 110);
  colors.forEach((col, i) => {
    const b = new THREE.Mesh(
      new THREE.BoxGeometry(seg, 0.16, 0.7, 4, 1, 4),
      new THREE.MeshPhysicalMaterial({ color: col, roughness: 0.75, bumpMap: bump, bumpScale: 2.5, sheen: 1, sheenColor: new THREE.Color(0xffffff), sheenRoughness: 0.4 }),
    );
    b.position.x = -1.2 + seg / 2 + i * seg;
    b.castShadow = true;
    b.receiveShadow = true;
    g.add(b);
  });
  return g;
}

function gumball(color, r = 0.55) {
  const m = new THREE.Mesh(new THREE.SphereGeometry(r, 64, 32), glossy(color));
  m.castShadow = true;
  m.receiveShadow = true;
  return m;
}

// ---------- Mises en scène ----------
const PALETTE = { red: 0xe8202a, orange: 0xff7a1a, yellow: 0xffc81a, green: 0x45c13a, white: 0xf6efe0, pink: 0xff4f8b, purple: 0x8e4bd6, blue: 0x2e9bff };

function scatter(n, radius, minDist, place) {
  const pts = [];
  let tries = 0;
  while (pts.length < n && tries++ < 5000) {
    const a = rnd() * Math.PI * 2, d = Math.sqrt(rnd()) * radius;
    const x = Math.cos(a) * d, z = Math.sin(a) * d;
    if (pts.every((p) => Math.hypot(p[0] - x, p[1] - z) > minDist)) { pts.push([x, z]); place(x, z, pts.length - 1); }
  }
}

const SCENES = {
  oursons() {
    studio(0xff9fbf);
    const cols = [PALETTE.red, PALETTE.orange, PALETTE.yellow, PALETTE.green, PALETTE.white, 0xff3d6e];
    scatter(13, 5.2, 2.0, (x, z) => {
      const b = gummyBear(pick(cols), 1.25);
      b.rotation.set(-Math.PI / 2 + (rnd() - 0.5) * 0.3, 0, rnd() * Math.PI * 2);
      b.position.set(x, 0.4, z);
      scene.add(b);
    });
    const hero = gummyBear(PALETTE.red, 2.2);
    hero.position.set(0.3, 2.05, 2.2);
    hero.rotation.set(-0.12, 0.55, 0.04);
    scene.add(hero);
    orbit(11, 7.5, new THREE.Vector3(0, 0.6, 0.6));
  },
  sucettes() {
    studio(0x86ccff);
    const a = lollipop(["#ff3d6e", "#ffffff", "#ffc81a", "#45c13a", "#2e9bff", "#8e4bd6"]);
    a.position.set(0, 3.6, 0); a.rotation.set(0.05, 0, -0.05);
    const b = lollipop(["#ff2a2a", "#ffffff"], 1.2);
    b.position.set(-2.9, 2.6, -1.4); b.rotation.set(0.1, 0.5, 0.25);
    const c = lollipop(["#ff7ac0", "#ffffff", "#b38cff"], 1.1);
    c.position.set(2.8, 2.4, -1.0); c.rotation.set(0.05, -0.5, -0.28);
    scene.add(a, b, c);
    scatter(10, 4.5, 0.9, (x, z) => { const s = gumball(pick([0xff3d6e, 0xffffff, 0xffc81a, 0x2e9bff]), 0.32); s.position.set(x, 0.32, z + 1.5); scene.add(s); });
    orbit(12, 4.2, new THREE.Vector3(0, 2.6, 0), 0.25);
  },
  boules() {
    studio(0xffd84d);
    const cols = Object.values(PALETTE);
    // tas : couches successives
    let layer = 0;
    for (const [n, rad, y] of [[28, 3.4, 0.55], [16, 2.4, 1.45], [8, 1.4, 2.3], [3, 0.6, 3.1]]) {
      scatter(n, rad, 1.06, (x, z) => { const s = gumball(pick(cols)); s.position.set(x, y + rnd() * 0.08, z); scene.add(s); });
      layer++;
    }
    orbit(10.5, 6.2, new THREE.Vector3(0, 1.2, 0));
  },
  guimauves() {
    studio(0x6fd8b6);
    const pairs = [["#ff8fb8", "#ffffff"], ["#ffffff", "#ffd1e3"], ["#a8e6ff", "#ffffff"], ["#ffffff", "#ffe08a"]];
    scatter(11, 4.6, 1.5, (x, z, i) => {
      const [c1, c2] = pairs[i % pairs.length];
      const m = marshmallow(c1, c2);
      if (rnd() > 0.35) { m.rotation.set(Math.PI / 2, 0, rnd() * Math.PI); m.position.set(x, 0.55, z); m.rotation.order = "YXZ"; m.rotation.y = rnd() * Math.PI; }
      else m.position.set(x, 1.1, z);
      scene.add(m);
    });
    orbit(11, 7, new THREE.Vector3(0, 0.6, 0));
  },
  papillotes() {
    studio(0xb99bff);
    const cols = [0xff2f6d, 0xffb81a, 0x2fb6ff, 0x9b4dff, 0x2fd27a, 0xff6a2f];
    scatter(12, 4.8, 2.0, (x, z) => {
      const w = wrapped(pick(cols), rnd() > 0.35);
      w.position.set(x, 0.72, z);
      w.rotation.y = rnd() * Math.PI;
      scene.add(w);
    });
    orbit(14, 8.5, new THREE.Vector3(0, 0.4, 0));
  },
  acidules() {
    studio(0xffa877);
    const rainbow = ["#ff3b3b", "#ff9a1f", "#ffe11f", "#3fd14a", "#2e9bff", "#9b4dff"];
    for (let i = 0; i < 9; i++) {
      const s = sourStrip(rainbow);
      s.position.set((rnd() - 0.5) * 6, 0.1 + i * 0.17, (rnd() - 0.5) * 5);
      s.rotation.y = rnd() * Math.PI;
      s.scale.setScalar(1.5);
      scene.add(s);
    }
    orbit(10, 7.5, new THREE.Vector3(0, 0.4, 0));
  },
  melange() {
    studio(0xff9fc8);
    const cols = Object.values(PALETTE);
    scatter(40, 7.5, 1.25, (x, z, i) => {
      const kind = i % 5;
      let o;
      if (kind === 0) { o = gummyBear(pick([PALETTE.red, PALETTE.orange, PALETTE.yellow, PALETTE.green])); o.rotation.set(-Math.PI / 2, 0, rnd() * 6); o.position.set(x, 0.45, z); }
      else if (kind === 1) { o = gumball(pick(cols)); o.position.set(x, 0.55, z); }
      else if (kind === 2) { o = wrapped(pick(cols), true); o.scale.setScalar(0.7); o.rotation.y = rnd() * 6; o.position.set(x, 0.5, z); }
      else if (kind === 3) { o = marshmallow(pick(["#ff8fb8", "#a8e6ff", "#ffe08a"]), "#ffffff"); o.scale.setScalar(0.7); o.rotation.set(Math.PI / 2, 0, 0); o.rotation.order = "YXZ"; o.rotation.y = rnd() * 6; o.position.set(x, 0.38, z); }
      else { o = sourStrip(["#ff3b3b", "#ff9a1f", "#ffe11f", "#3fd14a", "#2e9bff"]); o.rotation.y = rnd() * 6; o.position.set(x, 0.1, z); }
      scene.add(o);
    });
    const l = lollipop(["#ff3d6e", "#ffffff", "#ffc81a", "#45c13a", "#2e9bff", "#8e4bd6"], 1.5);
    l.position.set(0, 3.3, 0.5);
    scene.add(l);
    orbit(14, 7.5, new THREE.Vector3(0, 1.2, 0));
  },
};

SCENES[SCENE]();
renderer.render(scene, camera);
// second rendu : la transmission a besoin d'une passe déjà rendue
renderer.render(scene, camera);
window.__done = true;
