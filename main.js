import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { FontLoader } from 'three/addons/loaders/FontLoader.js';
import { TextGeometry } from 'three/addons/geometries/TextGeometry.js';
import { sections } from './content.js';

const $ = id => document.getElementById(id);
const ui = {
  header: $('top-center-div'), tip: $('overview-tip'), infoBox: $('infoBox'),
  title: $('planetName'), stats: $('planetStats'), dots: $('paginationDots'),
  planetLabel: $('planetLabel'), dotTooltip: $('dotTooltip'),
  exit: $('exitChaseBtn'), prev: $('prevBtn'), next: $('nextBtn'), chasePage: $('chasePageBtn'),
  page: $('page'), pageSections: $('pageSections'),
};
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const isMobile = () => innerWidth < 1000;
const N = sections.length;
const state = { mode: 'overview', index: 0 }; // mode: overview | chase | page

// ---------- Text version (also the fallback without WebGL) ----------
ui.pageSections.innerHTML = sections
  .map(s => `<section class="page-section" id="page-${s.id}" aria-labelledby="page-${s.id}-title"><h2 id="page-${s.id}-title">${s.title}</h2>${s.html}</section>`)
  .join('');

// ---------- Renderer ----------
let renderer = null;
try {
  renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
} catch (err) {
  console.warn('WebGL is not available, showing the text version.', err);
}

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(75, innerWidth / innerHeight, 0.1, 3000);
const camLook = new THREE.Vector3(0, -1.5, 0);
const planets = []; // { mesh, data, orbitLine, activeOrbit, phase }
let sun, controls;

if (renderer) {
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.setSize(innerWidth, innerHeight);
  renderer.domElement.id = 'space';
  renderer.domElement.setAttribute('role', 'img');
  renderer.domElement.setAttribute('aria-label', 'Interactive solar system. Each planet is a section of my CV; all content is also available as a text page.');
  document.body.prepend(renderer.domElement);
  buildScene();
} else {
  document.body.classList.add('no-webgl');
}

// Seeded random so textures and stars look the same on every visit.
function rng(seed) {
  return () => {
    seed |= 0; seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function canvasTexture(w, h, draw) {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  draw(c.getContext('2d'), w, h);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function planetTexture({ colors, banded }, seed) {
  const rand = rng(seed);
  return canvasTexture(256, 128, (g, w, h) => {
    g.fillStyle = colors[0];
    g.fillRect(0, 0, w, h);
    if (banded) {
      for (let y = 0; y < h; y += 2 + Math.floor(rand() * 6)) {
        g.globalAlpha = 0.35 + rand() * 0.5;
        g.fillStyle = colors[Math.floor(rand() * colors.length)];
        g.fillRect(0, y, w, 2 + rand() * 7);
      }
    } else {
      for (let i = 0; i < 90; i++) {
        g.globalAlpha = 0.12 + rand() * 0.35;
        g.fillStyle = colors[1 + Math.floor(rand() * (colors.length - 1))];
        g.beginPath();
        g.ellipse(rand() * w, rand() * h, 4 + rand() * 22, 3 + rand() * 12, rand() * Math.PI, 0, Math.PI * 2);
        g.fill();
      }
    }
  });
}

function glowTexture() {
  return canvasTexture(256, 256, (g, w) => {
    const grad = g.createRadialGradient(w / 2, w / 2, 0, w / 2, w / 2, w / 2);
    grad.addColorStop(0, 'rgba(255,240,200,1)');
    grad.addColorStop(0.25, 'rgba(255,200,110,0.55)');
    grad.addColorStop(0.6, 'rgba(255,150,60,0.12)');
    grad.addColorStop(1, 'rgba(255,140,40,0)');
    g.fillStyle = grad;
    g.fillRect(0, 0, w, w);
  });
}

function buildScene() {
  // Sun: unlit textured sphere + two additive glow sprites.
  sun = new THREE.Mesh(
    new THREE.SphereGeometry(2, 64, 64),
    new THREE.MeshBasicMaterial({ map: planetTexture({ colors: ['#ffc94d', '#ffe27a', '#ff9f2e', '#fff1a8'] }, 7) }),
  );
  sun.userData.isSun = true;
  scene.add(sun);
  const glow = glowTexture();
  for (const [scale, opacity] of [[9, 0.85], [22, 0.22]]) {
    const sprite = new THREE.Sprite(new THREE.SpriteMaterial({ map: glow, blending: THREE.AdditiveBlending, transparent: true, depthWrite: false, opacity }));
    sprite.scale.set(scale, scale, 1);
    sun.add(sprite);
  }
  scene.add(new THREE.PointLight(0xfff1d6, 3.2, 0, 0)); // no decay: outer planets stay visible
  scene.add(new THREE.AmbientLight(0xffffff, 0.16));

  // Starfield
  const rand = rng(42);
  const starCount = 2500, pos = new Float32Array(starCount * 3), col = new Float32Array(starCount * 3);
  const tint = [new THREE.Color('#ffffff'), new THREE.Color('#cfe3ff'), new THREE.Color('#fff1d0')];
  for (let i = 0; i < starCount; i++) {
    const v = new THREE.Vector3(rand() * 2 - 1, rand() * 2 - 1, rand() * 2 - 1).normalize().multiplyScalar(400 + rand() * 600);
    pos.set([v.x, v.y, v.z], i * 3);
    const c = tint[Math.floor(rand() * tint.length)].clone().multiplyScalar(0.5 + rand() * 0.5);
    col.set([c.r, c.g, c.b], i * 3);
  }
  const starGeo = new THREE.BufferGeometry();
  starGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  starGeo.setAttribute('color', new THREE.BufferAttribute(col, 3));
  const stars = new THREE.Points(starGeo, new THREE.PointsMaterial({ size: 1.6, sizeAttenuation: false, vertexColors: true, transparent: true, opacity: 0.9, depthWrite: false }));
  stars.name = 'stars';
  scene.add(stars);

  // Planets, their orbits and invisible, larger hit spheres for easier clicking.
  const hitMaterial = new THREE.MeshBasicMaterial({ visible: false });
  sections.forEach((s, i) => {
    const p = s.planet;
    const mesh = new THREE.Mesh(
      new THREE.SphereGeometry(p.radius, 48, 48),
      new THREE.MeshStandardMaterial({ map: planetTexture(p, 100 + i), roughness: 0.95, metalness: 0 }),
    );
    mesh.rotation.z = 0.2;
    if (p.rings) {
      const ring = new THREE.Mesh(
        new THREE.RingGeometry(p.radius * 1.25, p.radius * 2.1, 128),
        new THREE.MeshStandardMaterial({ color: 0xe8dcc0, side: THREE.DoubleSide, transparent: true, opacity: 0.6, roughness: 1 }),
      );
      ring.rotation.x = Math.PI / 2.5;
      mesh.add(ring);
    }
    const hit = new THREE.Mesh(new THREE.SphereGeometry(Math.max(p.radius * 2.2, 0.7), 12, 12), hitMaterial);
    hit.userData.index = i;
    mesh.add(hit);
    scene.add(mesh);

    const orbitLine = new THREE.LineLoop(circleGeometry(p.orbit, 256), new THREE.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.3 }));
    const activeOrbit = new THREE.Line(circleGeometry(p.orbit, 128), new THREE.LineDashedMaterial({ color: 0x6ac7f5, dashSize: 0.22, gapSize: 0.12, transparent: true, opacity: 0.9 }));
    activeOrbit.computeLineDistances();
    activeOrbit.visible = false;
    scene.add(orbitLine, activeOrbit);
    planets.push({ mesh, hit, data: s, orbitLine, activeOrbit, phase: i * 2.39996 });
  });

  controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;
  controls.enablePan = false;
  controls.minDistance = 6;
  controls.maxDistance = 90;
  controls.target.copy(camLook);
  camera.position.copy(overviewHome());
  camera.lookAt(camLook);

  addClickMeText();
}

function circleGeometry(r, segments) {
  const pts = [];
  for (let i = 0; i <= segments; i++) {
    const a = (i / segments) * Math.PI * 2;
    pts.push(new THREE.Vector3(Math.cos(a) * r, 0, Math.sin(a) * r));
  }
  return new THREE.BufferGeometry().setFromPoints(pts);
}

// "click me" text orbiting the sun (overview only).
// The npm package no longer ships the example fonts, so the font comes from the matching GitHub tag.
const clickMe = [];
function addClickMeText() {
  new FontLoader().load('https://cdn.jsdelivr.net/gh/mrdoob/three.js@r187/examples/fonts/helvetiker_regular.typeface.json', font => {
    const geo = new TextGeometry('click me', { font, size: 0.32, depth: 0.06, curveSegments: 8 });
    geo.center();
    const mat = new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0x6a4a1a, roughness: 0.4 });
    for (let k = 0; k < 2; k++) {
      const m = new THREE.Mesh(geo, mat);
      m.userData.offset = k * Math.PI;
      clickMe.push(m);
      scene.add(m);
    }
  }, undefined, err => console.warn('Could not load the "click me" font', err));
}

// ---------- Camera targets & transitions ----------
function overviewHome() {
  // Same viewing angle as before; step back on portrait screens so the system fits.
  const dir = new THREE.Vector3(6.5, 7.2, 6.5).normalize();
  const dist = 11.7 * Math.max(1, 0.85 / camera.aspect);
  return controls.target.clone().addScaledVector(dir, dist);
}

const _radial = new THREE.Vector3(), _forward = new THREE.Vector3(), _dir = new THREE.Vector3();
function chaseTarget(i, outPos, outLook) {
  const { mesh, data } = planets[i];
  const r = data.planet.radius;
  _radial.copy(mesh.position).normalize();
  _forward.set(-_radial.z, 0, _radial.x).multiplyScalar(Math.sign(data.planet.speed));
  // Behind the planet, a bit towards the sun and above: we see its lit side with the orbit ahead.
  _dir.copy(_radial).multiplyScalar(-0.55).addScaledVector(_forward, -1).add(new THREE.Vector3(0, 0.45, 0)).normalize();
  outPos.copy(mesh.position).addScaledVector(_dir, r * 5 + 1.2);
  outLook.copy(mesh.position);
}

let transition = null; // { t0, dur, fromPos, fromLook }
function startTransition() {
  if (!renderer) return;
  transition = { t0: performance.now(), dur: reducedMotion.matches ? 0 : 1500, fromPos: camera.position.clone(), fromLook: camLook.clone() };
  controls.enabled = false;
}
const ease = u => (u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2);

// ---------- UI rendering ----------
function renderDots() {
  ui.dots.innerHTML = '';
  sections.forEach((s, i) => {
    const dot = document.createElement('button');
    dot.type = 'button';
    dot.className = 'pagination-dot';
    dot.setAttribute('aria-label', `${i + 1}. ${s.title}`);
    const show = () => {
      const r = dot.getBoundingClientRect();
      ui.dotTooltip.textContent = s.title;
      ui.dotTooltip.style.left = `${r.left + r.width / 2}px`;
      ui.dotTooltip.style.top = `${r.top - 12}px`;
      ui.dotTooltip.classList.add('visible');
    };
    const hide = () => ui.dotTooltip.classList.remove('visible');
    dot.addEventListener('mouseenter', show);
    dot.addEventListener('focus', () => dot.matches(':focus-visible') && show());
    dot.addEventListener('mouseleave', hide);
    dot.addEventListener('blur', hide);
    dot.addEventListener('click', () => {
      hide();
      if (state.mode === 'chase') goTo(i); else enterChase(i);
    });
    ui.dots.appendChild(dot);
  });
}

function syncUI() {
  const chase = state.mode === 'chase';
  const s = sections[state.index];
  document.body.dataset.mode = state.mode;
  ui.infoBox.hidden = !chase;
  ui.infoBox.classList.toggle('wide', chase && !!s.wide);
  for (const b of [ui.exit, ui.prev, ui.next, ui.chasePage]) b.hidden = !chase;
  [...ui.dots.children].forEach((d, i) => {
    d.classList.toggle('active', i === state.index && chase);
    if (i === state.index && chase) d.setAttribute('aria-current', 'step'); else d.removeAttribute('aria-current');
  });
  planets.forEach((p, i) => {
    const active = chase && i === state.index;
    p.activeOrbit.visible = active;
    p.orbitLine.visible = !active;
  });
  clickMe.forEach(m => (m.visible = state.mode === 'overview'));
  if (!chase) ui.planetLabel.classList.remove('visible');
}

function renderPanel() {
  const s = sections[state.index];
  ui.title.textContent = s.title;
  ui.stats.innerHTML = s.html;
  // Reset scroll position of the (SimpleBar) scroller for the new section.
  const scroller = ui.infoBox.querySelector('.simplebar-content-wrapper') || ui.infoBox.querySelector('.right-div-inner');
  if (scroller) scroller.scrollTop = 0;
}

function setHash(hash) {
  history.replaceState(null, '', hash ? `#${hash}` : location.pathname + location.search);
}

// ---------- Navigation ----------
function enterChase(i = state.index) {
  if (!renderer) return openPage(sections[i]?.id);
  state.index = (i + N) % N;
  state.mode = 'chase';
  renderPanel();
  syncUI();
  startTransition();
  setHash(sections[state.index].id);
}

function goTo(i) {
  state.index = (i + N) % N;
  renderPanel();
  syncUI();
  startTransition();
  setHash(sections[state.index].id);
}

function exitChase() {
  state.mode = 'overview';
  syncUI();
  startTransition();
  setHash('');
  ui.header.querySelector('#exploreBtn')?.focus({ preventScroll: true });
}

let modeBeforePage = 'overview';
function openPage(sectionId) {
  if (state.mode !== 'page') modeBeforePage = state.mode;
  state.mode = 'page';
  ui.page.hidden = false;
  syncUI();
  renderer?.setAnimationLoop(null); // save battery while reading
  const target = sectionId && document.getElementById(`page-${sectionId}`);
  if (target) target.scrollIntoView();
  else ui.page.scrollTop = 0;
  ui.page.focus({ preventScroll: true });
  setHash(sectionId || 'page');
}

function closePage() {
  if (!renderer) return;
  ui.page.hidden = true;
  state.mode = modeBeforePage;
  syncUI();
  renderer.setAnimationLoop(frame);
  setHash(state.mode === 'chase' ? sections[state.index].id : '');
}

function route() {
  const hash = decodeURIComponent(location.hash.slice(1));
  const i = sections.findIndex(s => s.id === hash);
  if (hash === 'page') return openPage();
  if (i >= 0) {
    if (state.mode === 'page' || !renderer) return openPage(hash);
    return state.mode === 'chase' ? goTo(i) : enterChase(i);
  }
}

$('exploreBtn').addEventListener('click', () => enterChase(state.index));
$('pageViewBtn').addEventListener('click', () => openPage());
ui.chasePage.addEventListener('click', () => openPage(sections[state.index].id));
$('backToSpaceBtn').addEventListener('click', closePage);
$('printBtn').addEventListener('click', () => window.print());
ui.exit.addEventListener('click', exitChase);
ui.prev.addEventListener('click', () => goTo(state.index - 1));
ui.next.addEventListener('click', () => goTo(state.index + 1));
addEventListener('hashchange', route);

addEventListener('keydown', e => {
  if (e.altKey || e.ctrlKey || e.metaKey) return;
  if (state.mode === 'page') {
    if (e.key === 'Escape' && renderer) closePage();
    return;
  }
  const overview = state.mode === 'overview', chase = state.mode === 'chase';
  const inPanel = ui.infoBox.contains(document.activeElement);
  const k = e.key;
  if (overview && (k === 'ArrowDown' || (k === 'Enter' && document.activeElement === document.body))) enterChase();
  else if (chase && (k === 'Escape' || (k === 'ArrowUp' && !inPanel))) exitChase();
  else if (chase && k === 'ArrowRight') goTo(state.index + 1);
  else if (chase && k === 'ArrowLeft') goTo(state.index - 1);
  else return;
  e.preventDefault();
});

// Click (not drag) on the sun or a planet. Hover shows the section title.
if (renderer) {
  const raycaster = new THREE.Raycaster();
  const ndc = new THREE.Vector2();
  const pick = e => {
    ndc.set((e.clientX / innerWidth) * 2 - 1, -(e.clientY / innerHeight) * 2 + 1);
    raycaster.setFromCamera(ndc, camera);
    const hit = raycaster.intersectObjects([sun, ...planets.map(p => p.hit)], false)[0];
    if (!hit) return null;
    return hit.object === sun ? { sun: true } : { index: hit.object.userData.index };
  };
  let down = null;
  renderer.domElement.addEventListener('pointerdown', e => (down = { x: e.clientX, y: e.clientY }));
  renderer.domElement.addEventListener('pointerup', e => {
    if (!down || Math.hypot(e.clientX - down.x, e.clientY - down.y) > 6) return;
    const target = pick(e);
    if (!target) return;
    if (target.sun) { if (state.mode === 'overview') enterChase(); }
    else if (state.mode === 'chase') goTo(target.index);
    else enterChase(target.index);
  });
  renderer.domElement.addEventListener('pointermove', e => {
    if (e.pointerType !== 'mouse') return;
    const target = pick(e);
    renderer.domElement.style.cursor = target ? 'pointer' : '';
    if (target && !target.sun && state.mode === 'overview') {
      ui.dotTooltip.textContent = sections[target.index].title;
      ui.dotTooltip.style.left = `${e.clientX}px`;
      ui.dotTooltip.style.top = `${e.clientY - 14}px`;
      ui.dotTooltip.classList.add('visible');
    } else if (!ui.dots.contains(document.activeElement)) {
      ui.dotTooltip.classList.remove('visible');
    }
  });
}

// ---------- Animation ----------
let simTime = 0, last = performance.now(), viewShift = 0;
const _toPos = new THREE.Vector3(), _toLook = new THREE.Vector3(), _v = new THREE.Vector3();

function frame(now) {
  const dt = Math.min((now - last) / 1000, 0.1);
  last = now;
  simTime += dt * (reducedMotion.matches ? 0.1 : 1);

  planets.forEach(p => {
    const a = simTime * p.data.planet.speed * 1000 + p.phase;
    p.mesh.position.set(p.data.planet.orbit * Math.cos(a), 0, p.data.planet.orbit * Math.sin(a));
    p.mesh.rotation.y += dt * 0.3;
  });
  sun.rotation.y += dt * 0.03;
  scene.getObjectByName('stars').rotation.y += dt * 0.002;

  const textR = 2.4, tilt = Math.PI / 7;
  clickMe.forEach(m => {
    const t = simTime * 0.6 + m.userData.offset;
    m.position.set(textR * Math.cos(t), textR * Math.sin(tilt) * Math.sin(t), textR * Math.cos(tilt) * Math.sin(t));
    m.lookAt(_v.copy(m.position).multiplyScalar(2));
  });

  // Camera
  if (state.mode === 'chase') chaseTarget(state.index, _toPos, _toLook);
  else { _toPos.copy(overviewHome()); _toLook.copy(controls.target); }
  if (transition) {
    const u = transition.dur ? Math.min(1, (now - transition.t0) / transition.dur) : 1;
    const e = ease(u);
    camera.position.lerpVectors(transition.fromPos, _toPos, e);
    camera.position.y += Math.sin(Math.PI * e) * transition.fromPos.distanceTo(_toPos) * 0.25; // arc over the sun
    camLook.lerpVectors(transition.fromLook, _toLook, e);
    camera.lookAt(camLook);
    if (u >= 1) {
      transition = null;
      if (state.mode === 'overview') controls.enabled = true;
    }
  } else if (state.mode === 'chase') {
    camera.position.copy(_toPos);
    camLook.copy(_toLook);
    camera.lookAt(camLook);
  } else {
    controls.update();
    camLook.copy(controls.target);
  }

  // Keep the followed planet centred in the free space left of the panel.
  let targetShift = 0;
  if (state.mode === 'chase' && !isMobile()) targetShift = (innerWidth - ui.infoBox.getBoundingClientRect().left) / 2;
  viewShift += (targetShift - viewShift) * (reducedMotion.matches ? 1 : Math.min(1, dt * 6));
  if (Math.abs(viewShift) > 0.5) camera.setViewOffset(innerWidth, innerHeight, viewShift, 0, innerWidth, innerHeight);
  else camera.clearViewOffset();

  // Planet name above the followed planet (desktop).
  if (state.mode === 'chase' && !isMobile() && !transition) {
    const p = planets[state.index];
    _v.copy(p.mesh.position).add(new THREE.Vector3(0, p.data.planet.radius * 1.6, 0)).project(camera);
    ui.planetLabel.textContent = p.data.planet.name;
    ui.planetLabel.style.left = `${(_v.x * 0.5 + 0.5) * innerWidth}px`;
    ui.planetLabel.style.top = `${(-_v.y * 0.5 + 0.5) * innerHeight}px`;
    ui.planetLabel.classList.add('visible');
  } else ui.planetLabel.classList.remove('visible');

  renderer.render(scene, camera);
}

function onResize() {
  document.documentElement.style.setProperty('--app-height', `${innerHeight}px`);
  if (!renderer) return;
  renderer.setSize(innerWidth, innerHeight);
  camera.aspect = innerWidth / innerHeight;
  camera.updateProjectionMatrix();
}
addEventListener('resize', onResize);
onResize();

// ---------- Start ----------
renderDots();
renderPanel();
syncUI();
if (renderer) renderer.setAnimationLoop(frame);
if (location.hash) route();
else if (!renderer) openPage();
