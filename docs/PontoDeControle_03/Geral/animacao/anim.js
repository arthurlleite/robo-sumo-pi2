// Animação 3D do projeto do Grupo 03 (PI2 2026.2).
// A cena inteira é função do tempo t (segundos): update(t) posiciona tudo,
// o que permite tocar em tempo real no navegador e gravar quadro a quadro em vídeo.
import * as THREE from 'three';

const CAPTURE = new URLSearchParams(location.search).has('capture');
if (CAPTURE) document.body.classList.add('capture');
const T_TOTAL = 111;

// ---------- utilidades ----------
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const lerp = (a, b, k) => a + (b - a) * k;
const sstep = (a, b, x) => { const k = clamp((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const eOut = k => 1 - Math.pow(1 - clamp(k), 3);
const eInOut = k => { k = clamp(k); return k < .5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2; };
const eBack = k => { k = clamp(k); const c1 = 1.4, c3 = c1 + 1; return 1 + c3 * Math.pow(k - 1, 3) + c1 * Math.pow(k - 1, 2); };
const V = (x, y, z) => new THREE.Vector3(x, y, z);
function rng(seed) { return () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const R = rng(42);

// ---------- renderizador ----------
const canvas = document.getElementById('c');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, preserveDrawingBuffer: CAPTURE });
renderer.setPixelRatio(CAPTURE ? 1 : Math.min(devicePixelRatio, 2));
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.05;
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
const scene = new THREE.Scene();
scene.background = new THREE.Color('#070b14');
scene.fog = new THREE.Fog('#070b14', 30, 75);
const camera = new THREE.PerspectiveCamera(40, 16 / 9, 0.05, 200);

scene.add(new THREE.HemisphereLight('#bfe9ff', '#1a1020', 0.9));
const sun = new THREE.DirectionalLight('#ffffff', 2.2);
sun.position.set(8, 16, 10); sun.castShadow = true;
sun.shadow.mapSize.set(2048, 2048);
Object.assign(sun.shadow.camera, { left: -16, right: 16, top: 16, bottom: -16, near: 1, far: 60 });
sun.shadow.bias = -0.0005;
scene.add(sun);
const rim = new THREE.DirectionalLight('#22d3ee', 1.2); rim.position.set(-10, 6, -12); scene.add(rim);
const warm = new THREE.PointLight('#f59e0b', 0, 30); warm.position.set(0, 6, 4); scene.add(warm);

function resize() {
  const w = CAPTURE ? 1280 : canvas.parentElement.clientWidth, h = CAPTURE ? 720 : canvas.parentElement.clientHeight;
  renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix();
}
addEventListener('resize', resize); resize();

// ---------- materiais ----------
const M = {
  acm: new THREE.MeshStandardMaterial({ color: '#1c2129', metalness: .35, roughness: .55 }),
  acmEdge: new THREE.MeshStandardMaterial({ color: '#2b313b', metalness: .4, roughness: .5 }),
  alu: new THREE.MeshStandardMaterial({ color: '#c9d1dc', metalness: .95, roughness: .28 }),
  tire: new THREE.MeshStandardMaterial({ color: '#eef2f6', metalness: 0, roughness: .65 }),
  hub: new THREE.MeshStandardMaterial({ color: '#111418', metalness: .2, roughness: .6 }),
  motor: new THREE.MeshStandardMaterial({ color: '#9aa3ad', metalness: .9, roughness: .3 }),
  pcb: new THREE.MeshStandardMaterial({ color: '#0f6b3a', metalness: .1, roughness: .55 }),
  chip: new THREE.MeshStandardMaterial({ color: '#0b0d10', metalness: .3, roughness: .4 }),
  esp: new THREE.MeshStandardMaterial({ color: '#1d3f8f', metalness: .2, roughness: .5 }),
  can: new THREE.MeshStandardMaterial({ color: '#d8dde3', metalness: .95, roughness: .2 }),
  drv: new THREE.MeshStandardMaterial({ color: '#b91c1c', metalness: .2, roughness: .5 }),
  sink: new THREE.MeshStandardMaterial({ color: '#15181d', metalness: .7, roughness: .35 }),
  bat: new THREE.MeshStandardMaterial({ color: '#2563eb', metalness: .3, roughness: .35 }),
  sensor: new THREE.MeshStandardMaterial({ color: '#6d28d9', metalness: .2, roughness: .5 }),
  tcrt: new THREE.MeshStandardMaterial({ color: '#1e40af', metalness: .2, roughness: .5 }),
  white: new THREE.MeshStandardMaterial({ color: '#f8fafc', metalness: 0, roughness: .5 }),
  red: new THREE.MeshStandardMaterial({ color: '#dc2626', emissive: '#ff1a1a', emissiveIntensity: 0, roughness: .3 }),
  green: new THREE.MeshStandardMaterial({ color: '#16a34a', emissive: '#22ff66', emissiveIntensity: 0, roughness: .3 }),
  loop: new THREE.MeshStandardMaterial({ color: '#dc2626', metalness: .1, roughness: .4 }),
  wireR: new THREE.MeshStandardMaterial({ color: '#ef4444', roughness: .5 }),
  wireB: new THREE.MeshStandardMaterial({ color: '#111827', roughness: .5 }),
  copper: new THREE.MeshStandardMaterial({ color: '#d97706', metalness: .9, roughness: .3, emissive: '#f59e0b', emissiveIntensity: .3 }),
  opp: new THREE.MeshStandardMaterial({ color: '#c2410c', metalness: .4, roughness: .45 }),
  oppDark: new THREE.MeshStandardMaterial({ color: '#27272a', metalness: .3, roughness: .5 }),
};
const TEAM = { est: '#f59e0b', ene: '#22c55e', ele: '#6366f1', sw: '#ec4899', ger: '#06b6d4' };

function box(w, h, d, mat, x = 0, y = 0, z = 0) { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat); m.position.set(x, y, z); m.castShadow = m.receiveShadow = true; return m; }
function cyl(r, h, mat, seg = 32) { const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, h, seg), mat); m.castShadow = m.receiveShadow = true; return m; }

// ---------- texto em textura ----------
function roundRect(g, x, y, w, h, r) { g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); }
function fitFont(g, text, max, size, weight = 700) { let s = size; do { g.font = `${weight} ${s}px Inter, "Segoe UI", Roboto, Arial, sans-serif`; s -= 1; } while (g.measureText(text).width > max && s > 10); }
function cardTexture(name, role, color, header = false) {
  const c = document.createElement('canvas'); c.width = 640; c.height = 220; const g = c.getContext('2d');
  roundRect(g, 4, 4, 632, 212, 26);
  const grd = g.createLinearGradient(0, 0, 640, 220); grd.addColorStop(0, header ? color : '#111827'); grd.addColorStop(1, header ? '#0b1220' : '#0b1220');
  g.fillStyle = grd; g.fill(); g.lineWidth = 5; g.strokeStyle = color; g.stroke();
  if (!header) { g.fillStyle = color; roundRect(g, 22, 34, 12, 152, 6); g.fill(); }
  g.fillStyle = '#ffffff'; fitFont(g, name, header ? 580 : 560, header ? 64 : 46, 800);
  g.fillText(name, header ? 34 : 56, header ? 112 : 100);
  g.fillStyle = header ? '#e0f2fe' : '#cbd5e1'; fitFont(g, role, header ? 580 : 560, header ? 32 : 31, 500);
  g.fillText(role, header ? 34 : 56, header ? 170 : 160);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
}
function plane(w, h, tex, transparent = true) {
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: tex, transparent, side: THREE.DoubleSide, toneMapped: false }));
  return m;
}
function labelSprite(text, color = '#e2e8f0', sub = '') {
  const c = document.createElement('canvas'); c.width = 512; c.height = sub ? 150 : 100; const g = c.getContext('2d');
  roundRect(g, 3, 3, 506, c.height - 6, 22); g.fillStyle = 'rgba(8,13,25,.85)'; g.fill(); g.lineWidth = 4; g.strokeStyle = color; g.stroke();
  g.fillStyle = '#fff'; fitFont(g, text, 470, 44, 800); g.fillText(text, 22, 62);
  if (sub) { g.fillStyle = '#94a3b8'; fitFont(g, sub, 470, 28, 500); g.fillText(sub, 22, 112); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, transparent: true, depthTest: false, toneMapped: false }));
  s.scale.set(2.6, 2.6 * c.height / 512, 1); s.renderOrder = 10; return s;
}

// ---------- robô ----------
// Unidade = 1 dm. Frente do robô em +z. Robô de 2,0 × 2,0 dm na largada.
function makeRobot() {
  const root = new THREE.Group(); const parts = [];
  const add = (obj, team, ex, label) => { obj.userData.home = obj.position.clone(); obj.userData.homeRot = obj.rotation.clone(); obj.userData.ex = ex; obj.userData.team = team; obj.userData.label = label; root.add(obj); parts.push(obj); return obj; };
  // estrutura
  add(box(1.66, .04, 1.62, M.acm, 0, .09, -.18), 'est', V(0, -1.6, 0), 'Assoalho em ACM 3 mm');
  add(box(1.66, .04, 1.3, M.acm, 0, .5, -.3), 'est', V(0, .2, -1.4), 'Plataforma intermediária');
  add(box(1.66, .04, 1.62, M.acm, 0, .88, -.18), 'est', V(0, 2.2, 0), 'Painel superior');
  for (const s of [-1, 1]) {
    const side = new THREE.Group(); side.position.set(s * .85, .48, -.18);
    side.add(box(.04, .8, 1.62, M.acm));
    for (let i = 0; i < 6; i++) { const b = cyl(.025, .06, M.alu, 10); b.rotation.z = Math.PI / 2; b.position.set(s * .03, -.3 + (i % 2) * .6, -.7 + Math.floor(i / 2) * .7); side.add(b); }
    add(side, 'est', V(s * 1.9, 0, 0), s < 0 ? 'Painel lateral' : null);
  }
  add(box(1.66, .8, .04, M.acm, 0, .48, -1.0), 'est', V(0, 0, -1.8), 'Painel traseiro');
  const rampU = box(1.72, .03, .92, M.alu); rampU.position.set(0, .47, .84); rampU.rotation.x = 1.097; add(rampU, 'est', V(0, .6, 2.0), 'Rampa em Al 5052-H32');
  const rampL = box(1.72, .025, .34, M.alu, 0, .07, 1.12); rampL.rotation.x = .18; add(rampL, 'est', V(0, -.6, 2.2), null);
  // rodas (2 motrizes atrás, 2 livres na frente)
  const wheels = [];
  for (const [x, z, drive] of [[-1, -.68, 1], [1, -.68, 1], [-1, -.06, 0], [1, -.06, 0]]) {
    const w = new THREE.Group(); w.position.set(x * .97, .275, z);
    const spin = new THREE.Group(); w.add(spin);
    const tire = cyl(.275, .14, M.tire, 40); tire.rotation.z = Math.PI / 2; spin.add(tire);
    const hub = cyl(.2, .15, M.hub, 24); hub.rotation.z = Math.PI / 2; spin.add(hub);
    for (let k = 0; k < 6; k++) { const sp = box(.16, .03, .36, M.tire); sp.position.x = x * .02; sp.rotation.x = k * Math.PI / 6; spin.add(sp); }
    const cap = cyl(.05, .17, M.alu, 16); cap.rotation.z = Math.PI / 2; spin.add(cap);
    w.userData.spin = spin; wheels.push(w);
    add(w, 'est', V(x * 1.5, -.2, 0), drive && x < 0 ? 'Rodas de silicone moldadas' : null);
  }
  // motores
  for (const s of [-1, 1]) { const m = cyl(.18, .62, M.motor); m.rotation.z = Math.PI / 2; m.position.set(s * .45, .28, -.68); add(m, 'ele', V(s * .9, .4, -.6), s < 0 ? 'Motores 36GP-3530 · 120 rpm' : null); }
  // bateria
  const bat = new THREE.Group(); bat.position.set(0, .28, .12);
  bat.add(box(1.0, .3, .56, M.bat));
  const lab = box(.5, .005, .3, M.white, 0, .155, 0); bat.add(lab);
  add(bat, 'ene', V(0, -.5, 2.6), 'Pack Li-ion 3S3P · 12,6 V · 5,4 Ah');
  // placa do circuito, ESP32, drivers
  const pcb = new THREE.Group(); pcb.position.set(0, .6, -.2);
  pcb.add(box(1.4, .03, .9, M.pcb));
  const esp = box(.5, .03, .26, M.esp, -.3, .03, .15); pcb.add(esp); pcb.add(box(.2, .03, .18, M.can, -.4, .06, .15));
  for (let i = 0; i < 8; i++) pcb.add(box(.08, .06, .05, M.white, .1 + (i % 4) * .14, .04, -.3 + Math.floor(i / 4) * .14));
  add(pcb, 'ele', V(0, 1.4, 0), 'Circuito final + ESP32-S3');
  for (const s of [-1, 1]) {
    const d = new THREE.Group(); d.position.set(s * .42, .93, -.5);
    d.add(box(.5, .03, .5, M.drv));
    for (let k = 0; k < 7; k++) d.add(box(.035, .16, .42, M.sink, -.2 + k * .066, .1, 0));
    add(d, 'ele', V(s * .6, 2.6, -.2), s < 0 ? 'Drivers BTS7960' : null);
  }
  // sensores de inimigo (3 VL53) e de borda (4 TCRT)
  const vl = [];
  for (const [x, ry] of [[-.55, .35], [0, 0], [.55, -.35]]) { const s = box(.22, .14, .04, M.sensor, x, .2, .74); s.rotation.y = ry; vl.push(s); add(s, 'ele', V(x * 1.5, .3, 2.6), x === 0 ? '3 sensores VL53 (tempo de voo)' : null); }
  for (const [x, z] of [[-.7, .62], [.7, .62], [-.7, -.92], [.7, -.92]]) add(box(.16, .03, .2, M.tcrt, x, .05, z), 'ele', V(x * .8, -1.2, z * .5), x < 0 && z > 0 ? '4 sensores de borda TCRT5000' : null);
  // LEDs, chave e botão
  const ledR = new THREE.Mesh(new THREE.SphereGeometry(.07, 20, 14), M.red); ledR.position.set(-.25, .94, .35);
  const ledG = new THREE.Mesh(new THREE.SphereGeometry(.07, 20, 14), M.green); ledG.position.set(.05, .94, .35);
  add(ledR, 'sw', V(-.3, 3.0, .3), 'LEDs de estado'); add(ledG, 'sw', V(.3, 3.0, .3), null);
  const loop = new THREE.Mesh(new THREE.TorusGeometry(.14, .03, 12, 32), M.loop); loop.position.set(.5, 1.02, .3); loop.castShadow = true;
  add(loop, 'ene', V(.6, 2.4, .6), 'Chave geral');
  // roda boba (rodízio esférico) com altura ajustável, usada só na cena dos ensaios
  const caster = new THREE.Group(); caster.position.set(-.4, .06, .62); caster.scale.setScalar(1.4); caster.visible = false;
  const housing = cyl(.16, .1, new THREE.MeshStandardMaterial({ color: '#c9d1dc', metalness: .9, roughness: .3, emissive: '#16a34a', emissiveIntensity: .35 }), 24); housing.position.y = .05; caster.add(housing);
  const ball = new THREE.Mesh(new THREE.SphereGeometry(.1, 20, 14), new THREE.MeshStandardMaterial({ color: '#e5e7eb', metalness: .8, roughness: .2, emissive: '#22c55e', emissiveIntensity: .5 })); ball.position.y = -.05; ball.castShadow = true; caster.add(ball);
  const screw = cyl(.03, .3, M.can, 10); screw.position.y = .2; caster.add(screw);
  root.add(caster);
  // feixes dos VL53 (visualização do campo de visão)
  const beams = new THREE.Group(); beams.position.set(0, .2, .76); beams.visible = false;
  const beamMat = new THREE.MeshBasicMaterial({ color: '#22d3ee', transparent: true, opacity: .16, depthWrite: false, side: THREE.DoubleSide });
  for (const ry of [.35, 0, -.35]) {
    const g = new THREE.ConeGeometry(.55, 5, 24, 1, true); g.translate(0, -2.5, 0); g.rotateX(-Math.PI / 2);
    const m = new THREE.Mesh(g, beamMat); m.rotation.y = ry; beams.add(m);
  }
  root.add(beams);
  root.userData = { parts, wheels, ledR, ledG, vl, caster, beams };
  return root;
}
function setExplode(robot, k, team = null) {
  for (const p of robot.userData.parts) {
    const kk = team && p.userData.team !== team ? 0 : k;
    p.position.copy(p.userData.home).addScaledVector(p.userData.ex, kk);
  }
}
function makeOpponent() {
  const g = new THREE.Group();
  g.add(box(1.8, .7, 1.5, M.opp, 0, .45, -.2));
  const w = box(1.9, .04, .8, M.oppDark, 0, .32, .78); w.rotation.x = .55; g.add(w);
  for (const s of [-1, 1]) for (const z of [-.6, .3]) { const t = cyl(.26, .16, M.oppDark, 24); t.rotation.z = Math.PI / 2; t.position.set(s * .98, .26, z); g.add(t); }
  g.add(box(.9, .06, .6, M.oppDark, 0, .83, -.3));
  g.traverse(o => { if (o.isMesh) o.castShadow = true; });
  return g;
}

// ---------- mundos ----------
const worlds = {};
function world(name) { const g = new THREE.Group(); g.visible = false; scene.add(g); worlds[name] = g; return g; }

// chão de "laboratório"
const lab = world('lab');
{
  const fl = new THREE.Mesh(new THREE.CircleGeometry(40, 64), new THREE.MeshStandardMaterial({ color: '#0c111c', roughness: .9 }));
  fl.rotation.x = -Math.PI / 2; fl.receiveShadow = true; lab.add(fl);
  const grid = new THREE.GridHelper(80, 80, '#164e63', '#0f1b2b'); grid.position.y = .005; lab.add(grid);
  const turn = new THREE.Mesh(new THREE.CylinderGeometry(3.4, 3.5, .14, 64), new THREE.MeshStandardMaterial({ color: '#111a2a', metalness: .6, roughness: .35 }));
  turn.position.y = .07; turn.receiveShadow = true; lab.add(turn); lab.userData.turn = turn;
  const ring = new THREE.Mesh(new THREE.TorusGeometry(3.45, .02, 8, 128), new THREE.MeshBasicMaterial({ color: '#22d3ee' }));
  ring.rotation.x = Math.PI / 2; ring.position.y = .15; lab.add(ring); lab.userData.ring = ring;
}

// ===== Cena: equipe =====
const teamW = world('team');
const TEAMS = [
  { k: 'ger', name: 'Gerência', sub: 'condução e qualidade', m: [['Paulo Henrique Rossi de Borba', 'Líder Geral · Eletrônica'], ['Arthur Carvalho Leite', 'Gerente de Qualidade · Eletrônica']] },
  { k: 'est', name: 'Estruturas', sub: 'Aeroespacial e Automotiva', m: [['Giovana do Carmo Damasceno', 'Coordenadora · rodas e suportes'], ['Matheus Marques Araujo', 'Simulação estrutural · desenhos'], ['Diego Baracho Rodovalho Varela', 'CAD e desenhos técnicos'], ['Fernanda Queiroz Sotero Caio', 'Corte e montagem do chassi']] },
  { k: 'ene', name: 'Energia', sub: 'alimentação e proteção', m: [['Pamela Pitombeira de Castro', 'Coordenadora · ensaios da bateria'], ['Guilherme Almeida Quirino', 'Dimensionamento · alimentação']] },
  { k: 'ele', name: 'Eletrônica', sub: 'circuitos e sensores', m: [['Rodrigo H. Klein de Borba Oliveira', 'Coordenador · circuito final'], ['Raphaela G. de Araújo dos Santos', 'Sensores de borda · indicadores'], ['Ana Luiza Komatsu Aroeira', 'Motores e drivers'], ['João Artur Leles F. Pinheiro', 'Sensores de oponente']] },
  { k: 'sw', name: 'Software', sub: 'firmware embarcado', m: [['Diego Sousa Leite', 'Coordenador · firmware e simulador'], ['Pedro H. Fernandino da Silva', 'Sensor inimigo'], ['Danilo Carvalho Antunes', 'Sensor inimigo'], ['Letícia Resende da Silva', 'Sensor inimigo'], ['Gustavo Gontijo Lima', 'Sensor inimigo'], ['Gabriel Lima da Silva', 'Controle do motor'], ['Gabriel Soares dos Anjos', 'Controle do motor'], ['Letícia Torres Soares Martins', 'Controle do motor'], ['Marco Tulio Soares de Deus', 'Sensor de borda'], ['João Vitor Lopes Ribeiro', 'Sensor de borda'], ['João Pedro Ferreira Moraes', 'Sensor de borda'], ['Douglas Marinho Martins', 'Integração'], ['Rodrigo M. de F. Ayres Bezerra', 'Integração'], ['Enrico M. Mantoan Zoratto', 'Integração']] },
];
const cards = [];
{
  const colX = { ger: -8.2, est: -5.45, ene: -2.7, ele: .05, sw: 2.8 };
  let idx = 0;
  for (const tm of TEAMS) {
    const color = TEAM[tm.k];
    const h = plane(2.55, .88, cardTexture(tm.name, tm.sub, color, true));
    const hx = tm.k === 'sw' ? colX.sw + 1.37 : colX[tm.k];
    h.userData = { target: V(hx, 4.3, 0), i: idx++, header: true }; teamW.add(h); cards.push(h);
    tm.m.forEach(([n, r], j) => {
      const c = plane(2.55, .88, cardTexture(n, r, color));
      const col = tm.k === 'sw' ? colX.sw + (j >= 7 ? 2.75 : 0) : colX[tm.k];
      const row = tm.k === 'sw' ? j % 7 : j;
      c.userData = { target: V(col, 3.2 - row * 1.0, 0), i: idx++ }; teamW.add(c); cards.push(c);
    });
  }
  for (const c of cards) { c.userData.from = V((R() - .5) * 40, (R() - .5) * 26, -18 - R() * 20); c.userData.rot = V((R() - .5) * 6, (R() - .5) * 6, (R() - .5) * 3); c.userData.ph = R() * 6; }
}

// ===== Cena: integração =====
const integW = world('integ');
const hubs = {};
{
  const P = { est: V(-6.2, 3.1, 0), ene: V(6.2, 3.1, 0), ele: V(6.2, -3.1, 0), sw: V(-6.2, -3.1, 0) };
  const info = { est: ['Estruturas', 'chassi · rampas · rodas'], ene: ['Energia', 'bateria · proteção · reguladores'], ele: ['Eletrônica', 'drivers · sensores · placa'], sw: ['Software', 'estados · busca · ataque · fuga'] };
  for (const k in P) {
    const g = new THREE.Group(); g.position.copy(P[k]);
    const card = plane(3.4, 1.17, cardTexture(info[k][0], info[k][1], TEAM[k], true)); g.add(card);
    const ring = new THREE.Mesh(new THREE.TorusGeometry(2.1, .035, 8, 96), new THREE.MeshBasicMaterial({ color: TEAM[k], transparent: true, opacity: .8 })); g.add(ring);
    g.userData.ring = ring; integW.add(g); hubs[k] = g;
  }
  const core = new THREE.Mesh(new THREE.IcosahedronGeometry(1.25, 1), new THREE.MeshStandardMaterial({ color: '#0e7490', emissive: '#22d3ee', emissiveIntensity: .7, flatShading: true, metalness: .5, roughness: .3 }));
  integW.add(core); integW.userData.core = core;
  const coreLabel = labelSprite('Robô integrado', '#22d3ee', '≤ 3 kg · autônomo'); coreLabel.position.set(0, -2.0, .5); integW.add(coreLabel);
  const pairs = [['est', 'ene', 'bateria · massa · espaço interno'], ['ene', 'ele', 'barramentos 12 V · 5 V · 3,3 V'], ['ele', 'sw', 'GPIO · PWM · I²C · XSHUT'], ['sw', 'est', 'altura dos sensores · 4 rodas'], ['est', 'ele', 'suportes · roteamento de cabos'], ['ene', 'sw', 'tensão · autonomia']];
  const links = [];
  const mkLink = (a, b, color, label, i) => {
    const dir = b.clone().sub(a); const len = dir.length();
    const g = new THREE.Group(); g.position.copy(a); g.quaternion.setFromUnitVectors(V(0, 1, 0), dir.clone().normalize());
    const line = new THREE.Mesh(new THREE.CylinderGeometry(.035, .035, 1, 8), new THREE.MeshBasicMaterial({ color, transparent: true, opacity: .75 }));
    g.add(line);
    const head = new THREE.Mesh(new THREE.ConeGeometry(.16, .4, 16), new THREE.MeshBasicMaterial({ color })); g.add(head);
    const dots = []; for (let d = 0; d < 7; d++) { const s = new THREE.Mesh(new THREE.SphereGeometry(.09, 12, 8), new THREE.MeshBasicMaterial({ color: '#ffffff' })); g.add(s); dots.push(s); }
    integW.add(g);
    let lab = null; if (label) { lab = labelSprite(label, color); lab.scale.multiplyScalar(.85); lab.position.copy(a.clone().lerp(b, (i === 4 || i === 5) ? .28 : .5)).add(V(0, .45, .6)); integW.add(lab); }
    links.push({ g, line, head, dots, len, i, lab });
  };
  pairs.forEach(([a, b, l], i) => { const pa = P[a].clone(), pb = P[b].clone(); const d = pb.clone().sub(pa).normalize(); mkLink(pa.addScaledVector(d, 2.2), pb.addScaledVector(d, -2.2), TEAM[a], l, i); });
  Object.keys(P).forEach((k, i) => { const pa = P[k].clone(); const d = pa.clone().negate().normalize(); mkLink(pa.addScaledVector(d, 2.2), d.clone().multiplyScalar(-1.5), TEAM[k], null, 6 + i); });
  integW.userData.links = links;
}

// ===== Cena: software =====
const swW = world('sw');
const CODE = [
`// maquina_estados.cpp  (trecho ilustrativo)
void Robo::passo(uint32_t agora) {
  bordas.ler();  inimigo.ler();
  switch (estado) {
    case ESPERA:
      if (botao.pressionado()) iniciarAtraso(agora);
      break;
    case ATRASO_PARTIDA:          // 5 s, LED vermelho
      led.vermelho(piscando(agora));
      if (agora - t0 >= 5000) entrar(BUSCA);
      break;
    case BUSCA:
      if (bordas.algum())   entrar(FUGA_BORDA);
      else if (inimigo.confirmado(60)) entrar(ATAQUE);
      else motores.andaEVarre(60, 70);
      break;`,
`// fuga_borda.cpp
void Fuga::planejar(Bordas b) {
  // prioridade maxima: nunca sair da tabua
  if (b.frente()) { re(350); girar(180); }
  else if (b.esquerda()) girar(+110);
  else if (b.direita())  girar(-110);
  memoriaLado = b.primeiroLado();
}

// ataque.cpp
void Ataque::passo(Alvo a) {
  int erro = a.angulo();
  motores.tanque(100 - k*erro,
                 100 + k*erro);
}`,
`// sensores_vl53.cpp
bool Vl53::recuperar() {
  // INT-12: sensor que cai e
  // religado sem parar o laco
  xshut.baixo(); espera(10);
  xshut.alto();  espera(10);
  return iniciar(enderecoI2C);
}
// testes em host: 461 casos
TEST(Fuga, CantoNaoCai) {
  Simulador s(arena, robo);
  s.largarNoCanto();
  EXPECT_FALSE(s.caiu());
}`];
const panels = [];
{
  const pos = [[-6.4, 1.2, -1, .42], [0, 1.6, -2.2, 0], [6.4, 1.2, -1, -.42]];
  CODE.forEach((code, i) => {
    const c = document.createElement('canvas'); c.width = 1024; c.height = 760;
    const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8;
    const m = plane(5.6, 4.16, tex); m.position.set(pos[i][0], pos[i][1], pos[i][2]); m.rotation.y = pos[i][3];
    m.userData = { c, tex, code, last: -1, i }; swW.add(m); panels.push(m);
  });
}
const KW = /\b(void|bool|int|if|else|switch|case|break|return|uint32_t|TEST|EXPECT_FALSE)\b/g;
function drawCode(p, n) {
  if (p.userData.last === n) return; p.userData.last = n;
  const g = p.userData.c.getContext('2d'); const W = 1024, H = 760;
  g.clearRect(0, 0, W, H); roundRect(g, 4, 4, W - 8, H - 8, 26); g.fillStyle = 'rgba(10,15,28,.94)'; g.fill(); g.lineWidth = 4; g.strokeStyle = TEAM.sw; g.stroke();
  ['#ef4444', '#f59e0b', '#22c55e'].forEach((col, i) => { g.fillStyle = col; g.beginPath(); g.arc(40 + i * 30, 36, 9, 0, 7); g.fill(); });
  g.font = '600 25px "JetBrains Mono", "DejaVu Sans Mono", Consolas, monospace';
  const lines = p.userData.code.slice(0, n).split('\n');
  lines.forEach((ln, i) => {
    const y = 96 + i * 37; if (y > H - 20) return;
    g.fillStyle = '#475569'; g.fillText(String(i + 1).padStart(2, ' '), 22, y);
    if (ln.trim().startsWith('//')) { g.fillStyle = '#64748b'; g.fillText(ln, 72, y); return; }
    let x = 72; const parts = ln.split(/(\b(?:void|bool|int|if|else|switch|case|break|return|uint32_t|TEST|EXPECT_FALSE)\b|\/\/.*$|\b[A-Z_]{3,}\b|\d+)/);
    for (const s of parts) { if (!s) continue; g.fillStyle = KW.test(s) ? '#f472b6' : s.startsWith('//') ? '#64748b' : /^[A-Z_]{3,}$/.test(s) ? '#67e8f9' : /^\d+$/.test(s) ? '#fbbf24' : '#e2e8f0'; KW.lastIndex = 0; g.fillText(s, x, y); x += g.measureText(s).width; }
  });
  if (n < p.userData.code.length) { const last = lines[lines.length - 1]; const y = 96 + (lines.length - 1) * 37; g.font = '600 25px "DejaVu Sans Mono", monospace'; const w = g.measureText(last).width; g.fillStyle = '#22d3ee'; g.fillRect(72 + w + 2, y - 22, 13, 28); }
  p.userData.tex.needsUpdate = true;
}
const testCard = (() => { const c = document.createElement('canvas'); c.width = 640; c.height = 220; const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace; const m = plane(3.2, 1.1, tex); m.position.set(0, -2.1, 0); m.userData = { c, tex, last: -1 }; swW.add(m); return m; })();
function drawTests(n) {
  if (testCard.userData.last === n) return; testCard.userData.last = n;
  const g = testCard.userData.c.getContext('2d'); g.clearRect(0, 0, 640, 220); roundRect(g, 4, 4, 632, 212, 26); g.fillStyle = '#052e16'; g.fill(); g.lineWidth = 5; g.strokeStyle = '#22c55e'; g.stroke();
  g.fillStyle = '#4ade80'; g.font = '900 84px Inter, Arial'; g.fillText(`${n}`, 40, 118); g.font = '600 32px Inter, Arial'; g.fillStyle = '#dcfce7'; g.fillText('testes em host ✓', 250, 100); g.fillStyle = '#86efac'; g.font = '500 26px Inter, Arial'; g.fillText('51 suítes · firmware ce483ec', 40, 180);
  testCard.userData.tex.needsUpdate = true;
}

// ===== Cena: eletrônica =====
const elW = world('ele');
const board = new THREE.Group(); elW.add(board);
const traceCanvas = document.createElement('canvas'); traceCanvas.width = 1024; traceCanvas.height = 680;
const traceTex = new THREE.CanvasTexture(traceCanvas); traceTex.colorSpace = THREE.SRGBColorSpace;
{
  const b = new THREE.Mesh(new THREE.BoxGeometry(7.2, .12, 4.8), [M.pcb, M.pcb, new THREE.MeshStandardMaterial({ map: traceTex, roughness: .5, metalness: .2 }), M.pcb, M.pcb, M.pcb]);
  b.receiveShadow = b.castShadow = true; b.position.y = .4; board.add(b);
}
const TR = []; { const r = rng(7); for (let i = 0; i < 70; i++) { const x0 = 60 + r() * 900, y0 = 60 + r() * 560; const pts = [[x0, y0]]; let x = x0, y = y0; for (let k = 0; k < 3; k++) { if (k % 2 === 0) x = clamp(x + (r() - .5) * 500, 40, 984); else y = clamp(y + (r() - .5) * 360, 40, 640); pts.push([x, y]); } TR.push(pts); } }
function drawTraces(k, glow) {
  const g = traceCanvas.getContext('2d'); g.fillStyle = '#0f6b3a'; g.fillRect(0, 0, 1024, 680);
  g.strokeStyle = 'rgba(255,255,255,.06)'; for (let x = 0; x < 1024; x += 16) for (let y = 0; y < 680; y += 16) { g.fillStyle = 'rgba(0,0,0,.25)'; g.fillRect(x + 6, y + 6, 4, 4); }
  const n = TR.length * k;
  TR.forEach((pts, i) => {
    if (i > n) return; const part = clamp(n - i);
    g.lineCap = 'round'; g.lineJoin = 'round';
    g.strokeStyle = glow ? `rgba(255,200,90,${.5 + .5 * part})` : '#c58a2b'; g.lineWidth = 6; g.shadowColor = '#fbbf24'; g.shadowBlur = glow ? 14 : 0;
    g.beginPath(); g.moveTo(pts[0][0], pts[0][1]);
    let total = 0; for (let j = 1; j < pts.length; j++) total += Math.hypot(pts[j][0] - pts[j - 1][0], pts[j][1] - pts[j - 1][1]);
    let left = total * part;
    for (let j = 1; j < pts.length && left > 0; j++) { const L = Math.hypot(pts[j][0] - pts[j - 1][0], pts[j][1] - pts[j - 1][1]); const f = Math.min(1, left / L); g.lineTo(lerp(pts[j - 1][0], pts[j][0], f), lerp(pts[j - 1][1], pts[j][1], f)); left -= L; }
    g.stroke(); g.shadowBlur = 0; g.fillStyle = '#e5b25a'; g.beginPath(); g.arc(pts[0][0], pts[0][1], 8, 0, 7); g.fill();
  });
  traceTex.needsUpdate = true;
}
const comps = [];
{
  const add = (obj, x, z, d) => { obj.position.set(x, .46, z); obj.userData = { home: obj.position.clone(), d }; board.add(obj); comps.push(obj); };
  const esp = new THREE.Group(); esp.add(box(2.0, .1, 1.1, M.esp, 0, .05, 0)); esp.add(box(.9, .14, .8, M.can, -.4, .14, 0)); esp.add(box(.5, .12, .5, M.chip, .5, .12, 0)); add(esp, -1.8, -.9, 0);
  for (const s of [-1, 1]) { const d = new THREE.Group(); d.add(box(1.5, .08, 1.5, M.drv, 0, .04, 0)); for (let k = 0; k < 8; k++) d.add(box(.1, .55, 1.25, M.sink, -.6 + k * .17, .35, 0)); add(d, 1.4 + s * .95 + .5, -.9, .25 + (s + 1) * .1); }
  for (let i = 0; i < 6; i++) { const j = box(.45, .3, .25, M.white); add(j, -3 + i * 1.1, 1.8, .45 + i * .05); }
  for (let i = 0; i < 10; i++) { const r = cyl(.07, .4, new THREE.MeshStandardMaterial({ color: ['#d6c7a1', '#a3b6c9'][i % 2], roughness: .5 })); r.rotation.z = Math.PI / 2; add(r, -2.6 + (i % 5) * .55, .7 + Math.floor(i / 5) * .45, .8 + i * .03); }
  const reg = box(.5, .25, .4, M.chip); add(reg, 1.2, .9, 1.05);
  const buck = new THREE.Group(); buck.add(box(1.2, .08, .7, M.esp)); buck.add(cyl(.22, .35, M.chip)); buck.children[1].position.set(-.3, .2, 0); add(buck, 2.6, .9, 1.1);
}
// sensores fora da placa e fios
const offBoard = [];
{
  const S = [[-4.6, 3.2, M.sensor, 'VL53L1X'], [0, 4.2, M.sensor, 'VL53L1X'], [4.6, 3.2, M.sensor, 'VL53L0X'], [-5.2, -2.6, M.tcrt, 'TCRT5000'], [5.2, -2.6, M.tcrt, 'TCRT5000']];
  S.forEach(([x, z, mat, name], i) => {
    const s = box(.7, .12, .55, mat, x, .25, z); elW.add(s);
    const start = V(lerp(-2.6, 2.6, i / 4), .55, i < 3 ? 2.3 : -2.3); const end = V(x, .35, z);
    const mid = start.clone().lerp(end, .5).add(V(0, 1.2, 0));
    const tube = new THREE.Mesh(new THREE.TubeGeometry(new THREE.QuadraticBezierCurve3(start, mid, end), 60, .05, 8, false), [M.wireR, M.wireB][i % 2]);
    tube.castShadow = true; elW.add(tube);
    const lab = labelSprite(name, TEAM.ele); lab.scale.multiplyScalar(.7); lab.position.set(x, 1.1, z); elW.add(lab);
    offBoard.push({ s, tube, lab, i });
  });
}
const sparks = new THREE.Points(new THREE.BufferGeometry(), new THREE.PointsMaterial({ color: '#fde68a', size: .12, transparent: true, depthWrite: false }));
{ const arr = new Float32Array(240 * 3); sparks.geometry.setAttribute('position', new THREE.BufferAttribute(arr, 3)); elW.add(sparks); }

// ===== Cena: energia =====
const enW = world('ene');
const cells = [];
{
  for (let i = 0; i < 9; i++) {
    const g = new THREE.Group();
    const body = cyl(.36, 1.3, new THREE.MeshStandardMaterial({ color: ['#16a34a', '#15803d', '#22c55e'][Math.floor(i / 3)], metalness: .3, roughness: .35 })); g.add(body);
    const cap = cyl(.3, .06, M.can); cap.position.y = .68; g.add(cap);
    const x = (i % 3 - 1) * .78, z = (Math.floor(i / 3) - 1) * .78;
    g.userData = { home: V(x, .8, z), d: i * .18 }; enW.add(g); cells.push(g);
  }
  const strips = new THREE.Group(); for (let r = 0; r < 3; r++) strips.add(box(2.2, .04, .3, M.can, 0, 1.48, (r - 1) * .78)); enW.add(strips); enW.userData.strips = strips;
  const wrap = new THREE.Mesh(new THREE.BoxGeometry(2.6, 1.45, 2.6), new THREE.MeshPhysicalMaterial({ color: '#2563eb', transparent: true, opacity: .55, roughness: .2, transmission: .2, metalness: .1 }));
  wrap.position.y = .8; enW.add(wrap); enW.userData.wrap = wrap;
  const bms = new THREE.Group(); bms.add(box(1.6, .06, .9, M.pcb)); bms.add(box(.4, .1, .3, M.chip, .3, .06, 0)); bms.add(box(.3, .1, .3, M.chip, -.3, .06, 0)); enW.add(bms); enW.userData.bms = bms;
  const eqs = [['3S3P → 12,6 V · 5,4 Ah', 'Li-ion 18650 · BMS 40 A'], ['t = 0,8 · C / I', '0,8 × 5,4 Ah / 18 A = 14,4 min'], ['Buck 12 → 5 V · linear 5 → 3,3 V', 'medido: 3,286 V'], ['Fusível · chave geral', 'proteção da potência']];
  enW.userData.eqs = eqs.map(([a, b], i) => { const p = plane(4.2, 1.45, cardTexture(a, b, TEAM.ene, false)); p.position.set(i % 2 ? 5.2 : -5.2, 3.6 - Math.floor(i / 2) * 1.8, -.5); p.rotation.y = i % 2 ? -.35 : .35; enW.add(p); return p; });
  const volt = (() => { const c = document.createElement('canvas'); c.width = 640; c.height = 220; const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace; const m = plane(3.0, 1.03, tex); m.position.set(0, 3.6, -.6); m.userData = { c, tex, last: -1 }; enW.add(m); return m; })();
  enW.userData.volt = volt;
}
function drawVolt(v) {
  const m = enW.userData.volt; const key = Math.round(v * 100); if (m.userData.last === key) return; m.userData.last = key;
  const g = m.userData.c.getContext('2d'); g.clearRect(0, 0, 640, 220); roundRect(g, 4, 4, 632, 212, 26); g.fillStyle = '#052e16'; g.fill(); g.lineWidth = 5; g.strokeStyle = '#22c55e'; g.stroke();
  g.fillStyle = '#4ade80'; g.font = '900 96px Inter, Arial'; g.fillText(v.toFixed(2).replace('.', ',') + ' V', 40, 140); g.fillStyle = '#bbf7d0'; g.font = '500 28px Inter, Arial'; g.fillText('tensão do pack (carga plena)', 40, 192);
  m.userData.tex.needsUpdate = true;
}

// ===== robô principal, arena e adversário =====
const robot = makeRobot(); scene.add(robot);
const arena = world('arena');
const ARENA_Y = .6;
{
  const base = box(18, ARENA_Y, 22, new THREE.MeshStandardMaterial({ color: '#7c5a3a', roughness: .8 }), 0, ARENA_Y / 2, 0); arena.add(base);
  const white = new THREE.Mesh(new THREE.PlaneGeometry(18, 22), new THREE.MeshStandardMaterial({ color: '#f1f5f9', roughness: .6 })); white.rotation.x = -Math.PI / 2; white.position.y = ARENA_Y + .002; white.receiveShadow = true; arena.add(white);
  const black = new THREE.Mesh(new THREE.PlaneGeometry(14, 18), new THREE.MeshStandardMaterial({ color: '#0b0c0e', roughness: .75, metalness: .1 })); black.rotation.x = -Math.PI / 2; black.position.y = ARENA_Y + .004; black.receiveShadow = true; arena.add(black);
  const fl = new THREE.Mesh(new THREE.CircleGeometry(60, 64), new THREE.MeshStandardMaterial({ color: '#0d1320', roughness: .95 })); fl.rotation.x = -Math.PI / 2; fl.receiveShadow = true; arena.add(fl);
  for (const [x, z] of [[-12, -14], [12, -14], [-12, 14], [12, 14]]) { const p = new THREE.SpotLight('#e0f2fe', 0, 50, .5, .6); p.position.set(x, 14, z); p.target.position.set(0, 0, 0); arena.add(p); arena.add(p.target); }
}
const opp = makeOpponent(); scene.add(opp); opp.visible = false;

// ===== Cena: ensaio das rodas (2 ou 4 rodas) =====
const whW = world('wheels');
const crate = (size, label) => {
  const g = new THREE.Group();
  const b = box(size, size, size, new THREE.MeshStandardMaterial({ color: '#a16207', roughness: .85 })); b.position.y = size / 2; g.add(b);
  for (const y of [.15, size - .15]) g.add(box(size + .04, .12, size + .04, new THREE.MeshStandardMaterial({ color: '#713f12', roughness: .9 }), 0, y, 0));
  const l = labelSprite(label, '#fbbf24'); l.scale.multiplyScalar(1.2); l.position.y = size + .9; g.add(l);
  whW.add(g); return g;
};
const crate5 = crate(2.2, '5 kg'), crate10 = crate(2.9, '10 kg');
const whLabels = [
  labelSprite('4 rodas: empurra 5 kg', TEAM.ele, 'sensores olham longe · menos força'),
  labelSprite('2 rodas: empurra 10 kg', TEAM.est, 'mais força · borda mais exata · enxerga perto'),
  labelSprite('Roda boba ajustável', TEAM.ene, 'meio-termo entre força e visão'),
];
whLabels.forEach(l => { l.position.set(0, 6.2, 0); whW.add(l); });
whLabels[2].scale.multiplyScalar(.75);

// ---------- overlay ----------
const $ = id => document.getElementById(id);
const fade = document.createElement('div'); fade.className = 'ov'; Object.assign(fade.style, { inset: 0, background: '#000', opacity: 0 }); $('stage').appendChild(fade);
function overlay(tag, title, caption, k) {
  for (const [id, txt] of [['tag', tag], ['title', title], ['caption', caption]]) { const el = $(id); if (el.textContent !== txt) el.textContent = txt; el.style.opacity = k; el.style.transform = `translateY(${(1 - k) * 12}px)`; }
  $('bar').style.opacity = k;
}

// ---------- linha do tempo ----------
const SC = [
  { id: 'intro', a: 0, b: 5 },
  { id: 'team', a: 5, b: 17, tag: '01 · Equipe', title: '26 integrantes, cinco engenharias', cap: 'Gerência, Estruturas, Energia, Eletrônica e Software: cada cartão é um integrante e sua função no projeto.' },
  { id: 'integ', a: 17, b: 25, tag: '02 · Integração', title: 'Quatro áreas, um só robô', cap: 'Cada seta é uma interface: massa e espaço, barramentos de tensão, pinos e protocolos, posição dos sensores.' },
  { id: 'sw', a: 25, b: 32, tag: '03 · Software', title: 'O firmware ganha forma', cap: 'Máquina de estados, busca, ataque e fuga de borda, com 461 testes rodando no computador antes de ir para a placa.' },
  { id: 'est', a: 32, b: 39, tag: '04 · Estruturas', title: 'Chassi em ACM, rampas em alumínio', cap: 'Painéis de ACM de 3 mm em dois andares, rampa em Al 5052-H32 e rodas de silicone moldadas pela equipe.' },
  { id: 'ele', a: 39, b: 46, tag: '05 · Eletrônica', title: 'Do esquemático à placa soldada', cap: 'ESP32-S3, drivers BTS7960, sensores de tempo de voo e de borda, tudo em placa perfurada com conectores.' },
  { id: 'ene', a: 46, b: 53, tag: '06 · Energia', title: 'Cálculo, bateria e proteção', cap: 'Pack Li-ion 3S3P de 12,6 V e 5,4 Ah, autonomia de 14,4 min a 18 A, buck seguido de regulador linear.' },
  { id: 'asm', a: 53, b: 60, tag: '07 · Montagem', title: 'Os subsistemas se encontram', cap: 'Estrutura, energia, eletrônica e software montados em 200 × 200 mm e 2,3 kg.' },
  { id: 'start', a: 60, b: 68, tag: '08 · Largada', title: 'Cinco segundos de espera', cap: 'LED vermelho durante os 5 s obrigatórios; no verde, o combate começa.' },
  { id: 'fight', a: 68, b: 79, tag: '09 · Combate', title: 'Achar, empurrar, não cair', cap: 'Os VL53 localizam o adversário; os TCRT5000 veem a faixa branca e disparam a fuga de borda.' },
  { id: 'wheels', a: 79, b: 92, tag: '10 · Ensaio das rodas', title: 'Força ou visão?', cap: 'Sem as rodas da frente o robô empurra 10 kg em vez de 5 kg, mas os sensores olham para o chão. A roda boba com altura ajustável fica no meio-termo.' },
  { id: 'close', a: 92, b: 97, tag: '11 · O robô', title: 'Grupo 03', cap: 'Robô de sumô autônomo de 3 kg · PI2 · FCTE/UnB.' },
  { id: 'expl', a: 97, b: 105, tag: '12 · Vista explodida', title: 'Por dentro do robô', cap: 'Cada peça vem de uma área e depende das outras.' },
  { id: 'outro', a: 105, b: T_TOTAL },
];
const sceneAt = t => SC.find(s => t >= s.a && t < s.b) || SC[SC.length - 1];

function showWorlds(list) { for (const k in worlds) worlds[k].visible = list.includes(k); }
function setCam(p, look, fov = 40) { camera.position.copy(p); camera.lookAt(look); if (camera.fov !== fov) { camera.fov = fov; camera.updateProjectionMatrix(); } }
function orbit(center, r, h, ang) { return V(center.x + Math.sin(ang) * r, center.y + h, center.z + Math.cos(ang) * r); }
function resetRobot() {
  robot.visible = true; robot.position.set(0, .14, 0); robot.rotation.set(0, 0, 0); robot.scale.setScalar(1.6);
  for (const p of robot.userData.parts) { p.visible = true; p.position.copy(p.userData.home); p.rotation.copy(p.userData.homeRot); p.scale.setScalar(1); }
  for (const w of robot.userData.wheels) w.userData.spin.rotation.x = 0;
  setLeds(0, 0);
}
function setLeds(r, g) { M.red.emissiveIntensity = r * 3; M.green.emissiveIntensity = g * 3; }
let explLabels = null;

function update(t) {
  const s = sceneAt(t); const lt = t - s.a, dur = s.b - s.a, k = lt / dur;
  // fade preto nas trocas de cena
  const edge = Math.min(lt, dur - lt); fade.style.opacity = s.id === 'intro' ? clamp(1 - lt / 1.2) : clamp(1 - edge / .35) * .9;
  if (s.id === 'outro') fade.style.opacity = clamp((lt - 4.6) / 1.2);
  const ok = sstep(.3, 1.0, lt) * (1 - sstep(dur - .8, dur - .2, lt));
  overlay(s.tag || '', s.title || '', s.cap || '', s.tag ? ok : 0);
  const center = $('center'); center.style.opacity = 0; $('count').style.opacity = 0;
  resetRobot(); opp.visible = false; robot.userData.caster.visible = false; robot.userData.beams.visible = false; lab.userData.turn.visible = true; lab.userData.ring.visible = true; warm.intensity = 0; scene.fog.near = 30; scene.fog.far = 75;
  if (explLabels) explLabels.forEach(l => l.visible = false);

  if (s.id === 'intro') {
    showWorlds(['lab']); robot.position.y = .14;
    setExplode(robot, 2.2 * (1 - eInOut(k)));
    robot.rotation.y = t * .5;
    setCam(orbit(V(0, 1, 0), 14 - k * 2.5, 4.2, .6 + t * .12), V(0, 2.2, 0));
    center.style.opacity = sstep(.6, 1.6, lt) * (1 - sstep(4.2, 4.9, lt));
    center.querySelector('.big').textContent = 'Robô de Sumô Autônomo';
    center.querySelector('.small').textContent = 'Grupo 03 · Projeto Integrador 2 · FCTE/UnB';
  }
  else if (s.id === 'team') {
    showWorlds(['team']); robot.visible = false;
    for (const c of cards) {
      const d = c.userData; const kk = eBack((lt - .2 - d.i * .1) / 1.3);
      c.position.lerpVectors(d.from, d.target, clamp(kk, 0, 1.2));
      c.position.y += Math.sin(t * 1.3 + d.ph) * .05 * clamp(kk);
      c.rotation.set(d.rot.x * (1 - clamp(kk)), d.rot.y * (1 - clamp(kk)) + Math.sin(t * .8 + d.ph) * .05, d.rot.z * (1 - clamp(kk)));
      const out = sstep(dur - 1.4, dur - .3, lt); c.position.z += out * (6 + d.i % 5); c.material.opacity = 1 - out;
    }
    setCam(V(-1.3 + Math.sin(lt * .25) * 1.0, 1.9, 17.5 - lt * .3), V(-1.3, 1.9, 0), 40);
  }
  else if (s.id === 'integ') {
    showWorlds(['integ']); robot.visible = false;
    for (const key in hubs) { const h = hubs[key]; const kk = eBack(lt / .9); h.scale.setScalar(clamp(kk, 0, 1.1)); h.userData.ring.rotation.z = t * .6; h.userData.ring.rotation.x = Math.sin(t) * .3; }
    const core = integW.userData.core; core.rotation.y = t * .7; core.rotation.x = t * .3; core.scale.setScalar(.8 + .1 * Math.sin(t * 4) + .2 * sstep(4, 5, lt));
    for (const L of integW.userData.links) {
      const g = clamp((lt - .8 - L.i * .22) / .9); const len = L.len * eOut(g);
      L.line.scale.set(1, Math.max(.001, len), 1); L.line.position.y = len / 2; L.head.position.y = len; L.head.visible = g > .05;
      L.dots.forEach((d, j) => { const f = (t * .45 + j / L.dots.length + L.i * .13) % 1; d.position.y = f * len; d.visible = g >= 1; d.scale.setScalar(.6 + .6 * Math.sin(f * Math.PI)); });
      if (L.lab) L.lab.material.opacity = clamp((lt - 2.2 - L.i * .25) / .6);
    }
    setCam(V(Math.sin(lt * .18) * 3, Math.cos(lt * .2) * 1.2, 17 - lt * .2), V(0, 0, 0), 42);
  }
  else if (s.id === 'sw') {
    showWorlds(['sw', 'lab']); robot.visible = false;
    panels.forEach((p, i) => { const n = Math.floor(clamp((lt - .3 - i * .5) / 5.2) * p.userData.code.length); drawCode(p, n); p.position.y = [1.2, 1.6, 1.2][i] + Math.sin(t + i) * .08 + 1.6; });
    drawTests(Math.round(461 * eOut((lt - 1.2) / 4.8)));
    testCard.position.y = .9 + Math.sin(t * 1.5) * .05;
    setCam(V(Math.sin(lt * .14) * 1.5, 3.4, 10.8 - lt * .3), V(0, 2.6, -1.2), 44);
  }
  else if (s.id === 'est') {
    showWorlds(['lab']);
    lab.userData.turn.rotation.y = t * .3;
    for (const p of robot.userData.parts) {
      if (p.userData.team !== 'est') { p.visible = false; continue; }
      const idx = robot.userData.parts.indexOf(p); const kk = eOut((lt - .3 - idx * .35) / 1.1);
      p.position.copy(p.userData.home).addScaledVector(p.userData.ex, 2.8 * (1 - kk));
      p.rotation.set(p.userData.homeRot.x + (1 - kk) * 1.6, p.userData.homeRot.y + (1 - kk) * 2, p.userData.homeRot.z);
      p.visible = kk > .001;
    }
    robot.rotation.y = t * .3;
    setCam(orbit(V(0, 1, 0), 10.5, 4.2, -.4 + lt * .16), V(0, 1.3, 0), 40);
  }
  else if (s.id === 'ele') {
    showWorlds(['ele', 'lab']); robot.visible = false;
    board.position.y = .2;
    comps.forEach(c => { const kk = eOut((lt - .3 - c.userData.d * 2.2) / .7); c.position.copy(c.userData.home); c.position.y += (1 - kk) * 5; c.visible = kk > 0; });
    drawTraces(clamp((lt - 2.2) / 2.6), true);
    offBoard.forEach(o => { const g = clamp((lt - 3.8 - o.i * .3) / 1.0); o.tube.geometry.setDrawRange(0, Math.floor(o.tube.geometry.index.count * eOut(g) / 6) * 6); o.lab.material.opacity = clamp((lt - 4 - o.i * .3) / .5); });
    const pos = sparks.geometry.attributes.position; const sr = rng(Math.floor(t * 20));
    for (let i = 0; i < 240; i++) { const live = lt > 1 && lt < 5.6; const c = comps[i % comps.length]; const a = sr() * 6.28, r = sr() * .5; pos.setXYZ(i, live ? c.position.x + Math.cos(a) * r : 0, live ? .7 + sr() * .5 : -10, live ? c.position.z + Math.sin(a) * r : 0); }
    pos.needsUpdate = true; sparks.material.opacity = .9;
    setCam(orbit(V(0, .5, 0), 9.5 - lt * .35, 6.2 - lt * .25, .35 + lt * .07), V(0, .3, .3), 42);
  }
  else if (s.id === 'ene') {
    showWorlds(['ene', 'lab']); robot.visible = false;
    cells.forEach(c => { const kk = eBack((lt - .2 - c.userData.d) / .8); c.position.copy(c.userData.home); c.position.y += (1 - clamp(kk)) * 6; c.scale.setScalar(clamp(kk, 0, 1.15)); c.visible = kk > 0; });
    enW.userData.strips.visible = lt > 2.2; enW.userData.strips.scale.x = eOut((lt - 2.2) / .5) || .001;
    const w = enW.userData.wrap; const wk = eOut((lt - 2.8) / .9); w.visible = wk > 0; w.scale.set(wk || .001, wk || .001, wk || .001);
    const b = enW.userData.bms; const bk = eOut((lt - 3.5) / .7); b.position.set(0, 1.6 + (1 - bk) * 4, 0); b.visible = bk > 0;
    enW.userData.eqs.forEach((p, i) => { const e = clamp((lt - .8 - i * .9) / .6); p.material.opacity = e; p.position.y = 3.6 - Math.floor(i / 2) * 1.8 + (1 - e) * -.6 + Math.sin(t + i) * .05; });
    drawVolt(12.6 * eOut((lt - 1.0) / 4.5));
    warm.intensity = 6 * sstep(3, 4, lt);
    setCam(orbit(V(0, 1.6, 0), 13 - lt * .3, 3.0, -.2 + lt * .05), V(0, 2.0, 0), 46);
  }
  else if (s.id === 'asm') {
    showWorlds(['lab']);
    lab.userData.turn.rotation.y = t * .25; robot.rotation.y = t * .25 + .6;
    const order = { est: 0, ene: 1, ele: 2, sw: 3 };
    for (const p of robot.userData.parts) { const kk = eInOut((lt - .3 - order[p.userData.team] * .9) / 2.0); p.position.copy(p.userData.home).addScaledVector(p.userData.ex, 2.6 * (1 - kk)); }
    setLeds(.5 + .5 * Math.sin(t * 6), 0);
    setCam(orbit(V(0, 1, 0), 10.5 - lt * .35, 3.4, lt * .1), V(0, 1.2, 0), 40);
  }
  else if (s.id === 'wheels') {
    showWorlds(['lab', 'wheels']); lab.userData.turn.visible = false; lab.userData.ring.visible = false;
    const B = robot.userData.beams; B.visible = true;
    const front = [robot.userData.wheels[2], robot.userData.wheels[3]];
    const S = 1.6, half = 1.15 * S;
    let rz, tilt = 0, lift = 0, beamDown = 0, beamLen = 1, crateObj, crateSize;
    whLabels.forEach(l => l.material.opacity = 0);
    if (lt < 4.2) { // 4 rodas empurrando 5 kg
      const k = eInOut((lt - .6) / 3.4); rz = lerp(-4, -1, k); crateObj = crate5; crateSize = 2.2;
      whLabels[0].material.opacity = sstep(.4, .9, lt) * (1 - sstep(3.8, 4.2, lt));
    } else if (lt < 9) { // rodas saem e 2 rodas empurram 10 kg
      const off = eOut((lt - 4.2) / .8);
      front.forEach((w, i) => { w.position.x = w.userData.home.x + (i ? 1 : -1) * off * 2.2; w.position.y = w.userData.home.y + off * .6; w.visible = off < .98; });
      tilt = .12 * eOut((lt - 4.6) / .6); lift = .05 * eOut((lt - 4.6) / .6); beamDown = .3 * eOut((lt - 4.6) / .6); beamLen = lerp(1, .42, eOut((lt - 4.6) / .6));
      const k = eInOut((lt - 5.4) / 3.4); rz = lerp(-4, -.4, k); crateObj = crate10; crateSize = 2.9;
      whLabels[1].material.opacity = sstep(5.2, 5.7, lt) * (1 - sstep(8.6, 9, lt));
    } else { // roda boba no meio-termo
      front.forEach(w => w.visible = false);
      const c = robot.userData.caster; c.visible = true;
      const k = eOut((lt - 9.1) / .9); c.position.y = .06 - (1 - k) * -1.2;
      tilt = lerp(.12, .05, k); lift = lerp(.05, .02, k); beamDown = lerp(.3, .1, k); beamLen = lerp(.42, .75, k);
      rz = -1.2; crateObj = null;
      whLabels[2].material.opacity = sstep(9.4, 9.9, lt);
    }
    robot.position.set(0, .14 + lift * S, rz); robot.rotation.set(tilt, 0, 0); spinWheels(rz);
    B.rotation.x = beamDown; B.scale.set(1, 1, beamLen);
    crate5.visible = crateObj === crate5; crate10.visible = crateObj === crate10;
    if (crateObj) crateObj.position.set(0, 0, rz + half + crateSize / 2 + .05);
    const capEl = $('caption');
    const caps = ['4 rodas: os sensores olham para a frente e enxergam longe, mas o robô empurra só 5 kg.',
      'Sem as rodas da frente: mais peso nas rodas motrizes, 10 kg empurrados e borda mais exata, mas os sensores olham para o chão.',
      'Roda boba com altura ajustável: regulada entre as duas condições, equilibra força e visão.'];
    capEl.textContent = caps[lt < 4.2 ? 0 : lt < 9 ? 1 : 2];
    whLabels[0].material.opacity = 0; whLabels[1].material.opacity = 0;
    if (lt >= 9) { robot.updateMatrixWorld(true); robot.userData.caster.getWorldPosition(whLabels[2].position); whLabels[2].position.y += 1.1; }
    setLeds(0, 1);
    if (lt < 9) setCam(V(-11.5 + lt * .12, 4.2, rz + 1.2), V(0, 1.6, rz + 1.6), 40);
    else {
      const side = robot.userData.parts.find(p => p.userData.label === 'Painel lateral'); if (side) side.visible = false;
      const k = eInOut((lt - 9) / 1.6); setCam(V(lerp(-10.4, -6.8, k), lerp(4.2, 1.7, k), lerp(0, -.2, k)), V(0, lerp(1.6, .8, k), lerp(.4, -.6, k)), 40);
    }
  }
  else if (s.id === 'start' || s.id === 'fight' || s.id === 'close' || s.id === 'expl') {
    showWorlds(['arena']); scene.fog.near = 40; scene.fog.far = 110;
    arena.children.forEach(o => { if (o.isSpotLight) o.intensity = 120; });
    robot.scale.setScalar(1);
    const Y = ARENA_Y + .02;
    if (s.id === 'start') {
      robot.position.set(0, Y, -6); robot.rotation.y = 0;
      opp.visible = true; opp.position.set(0, Y, 6); opp.rotation.set(0, Math.PI, 0);
      const cd = lt - .5; // 5 s de espera
      const red = cd > 0 && cd < 5 ? (Math.floor(cd * 4) % 2 ? .35 : 1) : 0; setLeds(red, cd >= 5 ? 1 : 0);
      if (cd > 0 && cd < 5) { $('count').style.opacity = 1; $('count').style.color = '#ef4444'; $('count').textContent = String(5 - Math.floor(cd)); }
      else if (cd >= 5) { $('count').style.opacity = clamp(1 - (cd - 5) * .8); $('count').style.color = '#22c55e'; $('count').textContent = 'COMBATE'; }
      const drive = Math.max(0, cd - 5); robot.position.z = -6 + drive * drive * .592; opp.position.z = 6 - drive * drive * .64; spinWheels(drive * drive * .592);
      setCam(lt < 4 ? orbit(V(0, Y + .6, -6), 3.2, 1.2, 2.5 + lt * .12) : V(-7 - (lt - 4) * .8, 7, -13), lt < 4 ? V(0, Y + .5, -6) : V(0, Y, -1), 40);
    }
    else if (s.id === 'fight') {
      setLeds(0, 1); opp.visible = true;
      // aproximação, choque, empurrão e queda do adversário; depois, fuga de borda
      let rz = -2.3, oz = 2.0, oy = Y, orx = 0, ory = Math.PI, ryaw = 0;
      if (lt < 1.4) { const a = eInOut(lt / 1.4); rz = lerp(-2.3, -1.3, a); oz = lerp(2.0, 1.3, a); }
      else if (lt < 3.4) { const j = Math.sin(lt * 30) * .05; rz = -1.3 + j; oz = 1.3 + j; ryaw = Math.sin(lt * 9) * .03; }
      else if (lt < 7.2) { const a = eInOut((lt - 3.4) / 3.8); rz = lerp(-1.3, 7.4, a); oz = rz + 2.6; ryaw = Math.sin(lt * 4) * .04; }
      else { rz = 7.4; oz = 10.0; }
      if (lt > 6.0) { const f = clamp((lt - 6.0) / 2.2); oz = lerp(oz, 12.6, eOut(f)); oy = Y - Math.max(0, (lt - 7.0)) ** 2 * 3.2; orx = -Math.max(0, lt - 6.8) * 2.2; }
      if (lt > 7.4) { const b = eInOut((lt - 7.4) / 1.4); rz = lerp(7.4, 5.4, b); ryaw = Math.PI * .85 * eInOut((lt - 8.8) / 1.2); }
      robot.position.set(0, Y, rz); robot.rotation.y = ryaw; spinWheels(rz * 1.0);
      opp.position.set(0, oy, oz); opp.rotation.set(orx, ory, 0); opp.visible = oy > -6;
      const camA = lt < 3.4 ? V(-7.5, 3.0, -4) : lt < 7.4 ? V(-8 + lt * .3, 4.5, rz - 4) : V(-6, 6, 2);
      setCam(camA, lt < 7.4 ? V(0, Y + .5, (rz + oz) / 2) : V(0, Y, 8), 38);
      if (lt > 7.0 && lt < 10.6) { $('count').style.opacity = sstep(7, 7.4, lt) * (1 - sstep(10, 10.6, lt)); $('count').style.color = '#22d3ee'; $('count').textContent = 'VITÓRIA DO ROUND'; $('count').style.fontSize = 'clamp(28px,5vw,64px)'; }
      if (lt > 7.4 && lt < 9.6) setLeds(0, 1);
    }
    else if (s.id === 'close') {
      robot.position.set(0, Y, 0); robot.rotation.y = 0; setLeds(0, 1);
      setCam(orbit(V(0, Y + .4, 0), 5.2 - lt * .15, 1.5 + Math.sin(lt * .5) * .3, .9 + lt * .38), V(0, Y + .45, 0), 36);
    }
    else if (s.id === 'expl') {
      robot.position.set(0, Y + .3, 0); robot.rotation.y = lt * .18; robot.scale.setScalar(1.25);
      const ek = eInOut((lt - .4) / 2.2) * (1 - eInOut((lt - 6.8) / 1.1));
      setExplode(robot, ek * 1.15); setLeds(0, 1);
      if (!explLabels) { explLabels = robot.userData.parts.filter(p => p.userData.label).map(p => { const l = labelSprite(p.userData.label, TEAM[p.userData.team]); l.scale.multiplyScalar(.55); l.userData.part = p; scene.add(l); return l; }); }
      explLabels.forEach((l, i) => { const p = l.userData.part; p.getWorldPosition(l.position); l.position.y += .45; l.visible = true; l.material.opacity = clamp((lt - 2.0 - i * .12) / .4) * (1 - sstep(6.4, 6.9, lt)); });
      setCam(orbit(V(0, Y + 1.2, 0), 11, 3.6, .7 + lt * .08), V(0, Y + 1.4, 0), 40);
    }
  }
  else if (s.id === 'outro') {
    showWorlds(['lab']); robot.position.y = .14; robot.rotation.y = t * .3; setLeds(0, 1);
    setCam(orbit(V(0, 1, 0), 13, 3.4, t * .1), V(0, 3.0, 0), 40);
    center.style.opacity = sstep(.3, 1.2, lt);
    center.querySelector('.big').textContent = 'Grupo 03 · Robô de Sumô';
    center.querySelector('.small').textContent = '26 integrantes · 4 áreas · R$ 1.767,03 · PI2 FCTE/UnB 2026.2';
  }
  if (!(s.id === 'start' || s.id === 'fight' || s.id === 'close' || s.id === 'expl')) arena.children.forEach(o => { if (o.isSpotLight) o.intensity = 0; });
  if (s.id !== 'fight') $('count').style.fontSize = '';
  $('prog').style.width = (t / T_TOTAL * 100) + '%';
}
function spinWheels(dist) { for (const w of robot.userData.wheels) w.userData.spin.rotation.x = dist / .275; }

// ---------- execução ----------
function frame(t) { update(t); renderer.render(scene, camera); }
if (CAPTURE) {
  window.renderAt = t => { frame(t); return true; };
  window.T_TOTAL = T_TOTAL; window.ready = true;
} else {
  let t0 = performance.now(), paused = false, tp = 0;
  $('bp').onclick = () => { paused = !paused; $('bp').textContent = paused ? 'Continuar' : 'Pausar'; if (!paused) t0 = performance.now() - tp * 1000; };
  $('br').onclick = () => { t0 = performance.now(); tp = 0; };
  const loop = () => { if (!paused) tp = ((performance.now() - t0) / 1000) % T_TOTAL; frame(tp); requestAnimationFrame(loop); };
  loop();
}
