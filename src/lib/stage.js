// The page's one 3D scene: 240 sheets of paper that go from a storm to a stack, a file per service, a paper plane and a flight map.
// Every [data-fig] element is an empty box in the layout that its scene is drawn over; data-v is that scene's own progress.
// Between two scenes, scroll alone mixes one into the next, so it runs backwards too.
import * as THREE from 'three'
import gsap from 'gsap'
import { FORMS, N, PORTS, STRIDE, along, clamp, ease, mix, onGlobe, rand } from './forms.js'
import { KEEL, sheet } from './paper.js'
import { POINTS, LAND } from './land.js'
import { CITIES } from '../site.js'
import { reduceMotion } from './motion.js'

const FOV = 28, VIEW = 10, DIST = VIEW / 2 / Math.tan(FOV * Math.PI / 360)   // the view is always 10 units high
const PW = 640, PH = 905                                                     // one document in the texture

// Nine sketched documents: a loose invoice, one per service, and a plain ruled page (number 7). No real form is copied.
function documents() {
  const c = document.createElement('canvas'), g = c.getContext('2d')
  c.width = PW * 5; c.height = PH * 2
  const bar = (x, y, w, h = 9, tone = '#bcc7d0') => { g.fillStyle = tone; g.fillRect(x, y, w, h) }
  const lines = (x, y, w, n, seed) => { for (let i = 0; i < n; i++) bar(x, y + i * 24, w * (i === n - 1 ? .55 : .86 + rand(seed + i) * .14)) }
  const table = (y, rows, cols, seed) => {
    bar(56, y, 528, 34, '#1f3447')
    for (let r = 0; r < rows; r++) { bar(56, y + 58 + r * 40, 190 * (.6 + rand(seed + r) * .4)); for (let i = 1; i < cols; i++) { const w = 40 + rand(seed + r * 7 + i) * 44; bar(584 - (cols - 1 - i) * 118 - w, y + 58 + r * 40, w, 9, '#8496a4') } bar(56, y + 80 + r * 40, 528, 1, '#dce3e8') }
  }
  const art = [
    () => { table(300, 6, 3, 3); bar(400, 640, 184, 40, '#c77b4a') },
    () => { lines(56, 250, 528, 6, 1); lines(56, 430, 528, 5, 9); g.strokeStyle = '#13212d'; g.lineWidth = 5; g.lineJoin = 'round'; g.beginPath(); g.moveTo(60, 730); g.bezierCurveTo(120, 620, 130, 790, 176, 700); g.bezierCurveTo(200, 650, 210, 780, 250, 710); g.bezierCurveTo(280, 670, 300, 750, 370, 690); g.stroke(); bar(56, 770, 300, 2, '#13212d') },
    () => { table(250, 9, 2, 5); bar(400, 700, 184, 46, '#c77b4a') },
    () => { table(250, 5, 4, 8); table(530, 4, 4, 21) },
    () => { g.strokeStyle = '#1f3447'; g.lineWidth = 4; for (const k of [1, .55, .08]) { g.beginPath(); g.ellipse(320, 420, 170 * k, 170, 0, 0, 7); g.stroke() } for (const y of [-85, 0, 85]) { const w = Math.sqrt(170 ** 2 - y ** 2); bar(320 - w, 418 + y, w * 2, 4, '#1f3447') } lines(56, 670, 528, 4, 4) },
    () => { lines(56, 250, 528, 7, 6); g.strokeStyle = '#1f3447'; g.lineWidth = 12; g.beginPath(); g.arc(320, 640, 104, 0, 7); g.stroke(); g.lineWidth = 3; g.beginPath(); g.arc(320, 640, 80, 0, 7); g.stroke(); bar(270, 634, 100, 12, '#1f3447') },
    () => { [150, 210, 180, 270, 330].forEach((h, i) => bar(66 + i * 106, 620 - h, 76, h, i === 4 ? '#c77b4a' : '#a3b4c1')); bar(56, 622, 528, 4, '#13212d'); lines(56, 680, 528, 4, 2) },
    () => { for (let i = 0; i < 24; i++) bar(56, 110 + i * 31, 528, 2, '#d5dee5') },
    () => { g.strokeStyle = '#1f3447'; g.lineWidth = 4; g.strokeRect(58, 250, 524, 500); bar(56, 250, 528, 40, '#1f3447'); for (const x of [84, 110, 136]) { g.fillStyle = '#f2f5f7'; g.beginPath(); g.arc(x, 270, 7, 0, 7); g.fill() } bar(92, 330, 250, 26, '#13212d'); bar(92, 372, 190, 26, '#13212d'); lines(92, 424, 230, 3, 12); bar(92, 510, 140, 40, '#c77b4a'); bar(372, 330, 176, 220, '#a3b4c1'); for (const x of [92, 252, 412]) bar(x, 596, 136, 112, '#dce3e8') },
  ]
  const titles = ['Invoice', 'Audit report', 'Income tax', 'GST return', 'Cross-border', 'Incorporation', 'Accounts', '', 'Website']
  art.forEach((draw, i) => {
    g.save(); g.translate(i % 5 * PW, (1 - Math.floor(i / 5)) * PH); g.beginPath(); g.rect(0, 0, PW, PH); g.clip()
    bar(0, 0, PW, PH, '#fff')
    if (titles[i]) { g.fillStyle = '#13212d'; g.font = '700 76px "Funnel Display", sans-serif'; g.fillText(titles[i], 52, 132); bar(56, 172, 200) }
    draw(); g.restore()
  })
  const t = new THREE.CanvasTexture(c)
  t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8
  return t
}

// Between two flat states a fold is half a turn about its crease, so the path follows from the two ends alone.
const FOLD = `
vec3 halfTurn(vec3 a, vec3 b, float t){ vec3 m=(a+b)*.5, h=(a-b)*.5; float r=length(h.xy); return vec3(m.xy+h.xy*cos(t*PI), mix(a.z,b.z,t)+r*sin(t*PI)); }
vec3 quarter(vec3 a, vec3 b, float t){ return vec3(a.x*cos(t*PI*.5)+b.x*sin(t*PI*.5), mix(a.y,b.y,t), a.z*cos(t*PI*.5)+b.z*sin(t*PI*.5)); }
vec3 folded(float f){
  if(f<1.) return halfTurn(position,s1,f);
  if(f<2.) return halfTurn(s1,s2,f-1.);
  if(f<3.) return quarter(s2,s3,f-2.);
  vec3 k=vec3(0.,0.,${-KEEL});
  return distance(s3,s4)<1e-4 ? s3 : k+quarter(s3-k,s4-k,min(f-3.,1.));
}`

function paper(tex) {
  const states = sheet(), geo = new THREE.BufferGeometry(), f = a => new THREE.Float32BufferAttribute(a, 3)
  geo.setAttribute('position', f(states[0])); for (let i = 1; i < 5; i++) geo.setAttribute('s' + i, f(states[i]))
  const info = new THREE.InstancedBufferAttribute(new Float32Array(N * 4), 4)
  geo.setAttribute('info', info)
  const mat = new THREE.MeshStandardMaterial({ color: 0xf5f8fa, roughness: .82, side: THREE.DoubleSide })
  mat.onBeforeCompile = s => {
    s.uniforms.docs = { value: tex }
    s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>
attribute vec3 s1,s2,s3,s4; attribute vec4 info; varying vec3 vBend; varying vec2 vPage; varying vec4 vInfo; ${FOLD}`)
      .replace('#include <begin_vertex>', `vInfo=info; vPage=vec2(position.x+.5, position.y/1.41421+.5);
float flatness=1.-clamp(info.x*4.,0.,1.), c=info.y*flatness; vec2 p=position.xy;
vec3 transformed=folded(info.x); transformed.z+=c*(p.x*p.x*.9+p.x*p.y*.7-p.y*p.y*.35);
vBend=normalMatrix*mat3(instanceMatrix)*vec3(-c*(1.8*p.x+.7*p.y), -c*(.7*p.x-.7*p.y), 1.);`)
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform sampler2D docs; varying vec3 vBend; varying vec2 vPage; varying vec4 vInfo;')
      .replace('#include <map_fragment>', `float d=floor(vInfo.w+.5);
vec3 ink=texture2D(docs,(clamp(vPage,.002,.998)+vec2(mod(d,5.),floor(d/5.)))/vec2(5.,2.)).rgb; diffuseColor.rgb*=gl_FrontFacing?ink:vec3(.86);`)
      .replace('#include <normal_fragment_begin>', `float faceDirection=gl_FrontFacing?1.:-1.;
vec3 normal=vInfo.x<.01?normalize(vBend)*faceDirection:normalize(cross(dFdx(vViewPosition),dFdy(vViewPosition))); vec3 nonPerturbedNormal=normal;`)
      .replace('#include <opaque_fragment>', 'outgoingLight=mix(vec3(.0137,.0343,.063),outgoingLight,vInfo.z);  // dimmed sheets fade into --bg (#1f3447, linear)\n#include <opaque_fragment>')
  }
  const mesh = new THREE.InstancedMesh(geo, mat, N)
  mesh.frustumCulled = false
  return { mesh, info }
}

function earth() {
  const group = new THREE.Group(), dot = new THREE.Object3D(), land = [], step = 180 * (3 - Math.sqrt(5))
  for (let i = 0; i < POINTS; i++) if (parseInt(LAND[i >> 2], 16) >> (3 - i % 4) & 1) land.push(onGlobe(Math.asin(1 - 2 * (i + .5) / POINTS) * 180 / Math.PI, i * step % 360, .802))
  const scatter = (points, size, color) => {
    const m = new THREE.InstancedMesh(new THREE.CircleGeometry(size, 12), new THREE.MeshBasicMaterial({ color, toneMapped: false }), points.length)
    points.forEach((p, i) => { dot.position.copy(p); dot.lookAt(p.clone().multiplyScalar(2)); dot.updateMatrix(); m.setMatrixAt(i, dot.matrix) })
    m.frustumCulled = false; group.add(m)
  }
  group.add(new THREE.Mesh(new THREE.SphereGeometry(.795, 64, 40), new THREE.MeshStandardMaterial({ color: 0x35566f, roughness: .55 })))
  scatter(land, .0125, 0x9db4c5); scatter(CITIES.map(c => onGlobe(c[2], c[3], .806)), .026, 0xe08f5a)
  for (const to of PORTS.slice(1)) group.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(Array.from({ length: 49 }, (_, i) => along(to, i / 48, new THREE.Vector3()).multiplyScalar(.8))), new THREE.LineBasicMaterial({ color: 0xe08f5a, transparent: true, opacity: .55 })))
  return group
}

export function mount(canvas) {
  const root = document.documentElement
  let renderer
  try { renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'high-performance' }) }
  catch { root.classList.add('no-gl'); return () => {} }
  renderer.toneMapping = THREE.NeutralToneMapping

  const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(FOV, 1, 4, 80), figure = new THREE.Group()
  camera.position.z = DIST
  const key = new THREE.DirectionalLight(0xffffff, 2.7), rim = new THREE.DirectionalLight(0xffffff, 1.1)
  key.position.set(-5, 8, 9); rim.position.set(7, 2, -4)
  scene.add(key, rim, new THREE.HemisphereLight(0xffffff, 0x1f3447, .95), figure)
  const { mesh, info } = paper(documents()), globe = earth()
  figure.add(mesh, globe)

  const slots = [...document.querySelectorAll('[data-fig]')].map(el => ({
    el, from: el.dataset.from ? document.getElementById(el.dataset.from) : el.closest('section'), name: el.dataset.fig,
    v: +el.dataset.v || 0, sheets: new Float32Array(N * STRIDE), q: new THREE.Quaternion(), look: new THREE.Quaternion(), x: 0, y: 0, unit: 1,
  }))
  const mouse = { x: 0, y: 0, tx: 0, ty: 0 }
  const move = e => { if (e.pointerType === 'mouse') { mouse.tx = e.clientX / innerWidth * 2 - 1; mouse.ty = 1 - e.clientY / innerHeight * 2 } }
  const leave = () => { mouse.tx = mouse.ty = 0 }

  let W = 0, H = 0, ratio = Math.min(devicePixelRatio || 1, 2), lost = false, last = '', slow = 0, seen = 0, time = 0
  const fit = () => {
    W = canvas.clientWidth; H = canvas.clientHeight
    if (!W || !H) return
    renderer.setPixelRatio(ratio); renderer.setSize(W, H, false)
    camera.aspect = W / H; camera.updateProjectionMatrix(); last = ''
  }

  const e = new THREE.Euler(), qa = new THREE.Quaternion(), qb = new THREE.Quaternion(), m4 = new THREE.Matrix4(), pos = new THREE.Vector3(), scl = new THREE.Vector3()

  function settle(s, dt) {
    const { name, el } = s, follow = k => reduceMotion ? 1 : 1 - Math.exp(-dt * k)
    s.v += ((+el.dataset.v || 0) - s.v) * follow(name === 'desk' ? 1.1 : 4)
    FORMS[name](s.sheets, reduceMotion ? 9 : time, s.v, W / H)
    const box = el.getBoundingClientRect()
    s.x = box.left + box.width / 2; s.y = clamp(box.top + box.height / 2, -.6 * H, 1.6 * H)
    s.unit = name === 'storm' ? box.height / 2 : name === 'spiral' ? box.height / (W < 900 ? 4.1 : 2.8) : name === 'files' ? Math.min(box.height / 1.42, box.width / 1.5) : Math.min(box.width, box.height) / (name === 'globe' ? 1.9 : 1.75)
    // How each scene is held towards the viewer.
    const p = reduceMotion ? .5 : clamp((H - box.top) / (H + box.height)), sway = reduceMotion ? 0 : Math.sin(time * .4) * .04
    if (name === 'globe') {
      const [lat, lon] = el.dataset.at.split(',').map(v => v * Math.PI / 180)
      s.look.slerp(qa.setFromEuler(e.set(lat * .8, 0, 0)).multiply(qb.setFromEuler(e.set(0, -lon, 0))), follow(3))
      s.q.copy(s.look)
    } else if (name === 'stack' || name === 'desk') s.q.setFromEuler(e.set(.52, -.62 + (.5 - p) * .8 + sway, 0))
    else if (name === 'spiral') s.q.setFromEuler(e.set(.1, 0, -.1 + sway))
    else s.q.identity()
  }

  function draw(a, b, t) {
    const dim = 1 - .72 * Math.sin(t * Math.PI)                    // darker between scenes, so headings stay readable
    for (let k = 0; k < N; k++) {
      const o = k * STRIDE, A = a.sheets, B = b.sheets, u = t >= 1 ? 1 : ease(clamp((t - rand(k) * .4) / .6)), air = Math.sin(u * Math.PI)
      pos.set(mix(A[o], B[o], u) + air * (rand(k + 9) - .5) * 1.3, mix(A[o + 1], B[o + 1], u) + air * (rand(k + 5) - .4) * .9, mix(A[o + 2], B[o + 2], u) + air * (rand(k + 2) - .6) * 1.6)
      qa.fromArray(A, o + 4); qb.fromArray(B, o + 4); qa.slerp(qb, u)
      if (air > .01) qa.multiply(qb.setFromEuler(e.set(air * (rand(k + 1) - .5) * 4, air * (rand(k + 3) - .5) * 4, 0)))
      mesh.setMatrixAt(k, m4.compose(pos, qa, scl.setScalar(Math.max(mix(A[o + 3], B[o + 3], u), 1e-4))))
      info.setXYZW(k, mix(A[o + 8], B[o + 8], u), mix(A[o + 9], B[o + 9], u) + air * .8, mix(A[o + 10], B[o + 10], u) * dim * (1 - air * .6), u < .5 ? A[o + 11] : B[o + 11])
    }
    mesh.instanceMatrix.needsUpdate = info.needsUpdate = true
  }

  function tick(_, ms) {
    if (lost || document.hidden || !W) return
    const dt = Math.min(ms / 1000, .05)
    if (++seen > 60 && ms < 250) {                                 // softer picture rather than slow scrolling
      slow = ms > 22 ? slow + 1 : Math.max(0, slow - .5)
      if (slow > 30 && ratio > .8) { ratio = Math.max(.8, ratio * .8); slow = seen = 0; fit() }
    }
    let i = 0, t = 1
    for (let j = 1; j < slots.length; j++) {
      const v = clamp((H - slots[j].from.getBoundingClientRect().top) / (H * .66))
      if (v > 0) { i = j; t = reduceMotion ? +(v > .5) : v }
    }
    const b = slots[i], a = slots[Math.max(0, i - 1)]
    if (reduceMotion) {                                            // draw only when something changed
      const r = b.el.getBoundingClientRect(), now = [i, t, r.top, r.left, a.el.getBoundingClientRect().top, b.el.dataset.v, b.el.dataset.at].join()
      if (now === last) return
      last = now
    }
    time += dt
    const k = 1 - Math.exp(-dt * 4); mouse.x += (mouse.tx - mouse.x) * k; mouse.y += (mouse.ty - mouse.y) * k
    settle(b, dt); if (t < 1) settle(a, dt)

    const u = ease(t), px = VIEW / H
    figure.position.set((mix(a.x, b.x, u) - W / 2) * px, (H / 2 - mix(a.y, b.y, u)) * px, 0)
    figure.scale.setScalar(mix(a.unit, b.unit, u) * px)
    figure.quaternion.copy(a.q).slerp(b.q, u)
    if (!reduceMotion) figure.quaternion.premultiply(qa.setFromEuler(e.set(-mouse.y * .07, mouse.x * .12, 0)))
    draw(a, b, t)
    const g = ease(clamp(((b.name === 'globe' ? u : a.name === 'globe' ? 1 - u : 0) - .35) / .65))
    globe.visible = g > .01; globe.scale.setScalar(Math.max(g, .001))
    renderer.render(scene, camera)
  }

  const gone = ev => { ev.preventDefault(); lost = true; root.classList.remove('gl'); root.classList.add('no-gl') }
  const size = new ResizeObserver(fit)
  let dead = false
  size.observe(canvas); fit()
  canvas.addEventListener('webglcontextlost', gone)
  addEventListener('pointermove', move, { passive: true }); document.addEventListener('pointerleave', leave)
  renderer.compileAsync(scene, camera).catch(() => {}).then(() => { if (!dead && !lost) { root.classList.add('gl'); gsap.ticker.add(tick) } })
  return () => {
    dead = true; gsap.ticker.remove(tick); size.disconnect(); renderer.dispose()
    canvas.removeEventListener('webglcontextlost', gone); removeEventListener('pointermove', move); document.removeEventListener('pointerleave', leave)
  }
}
