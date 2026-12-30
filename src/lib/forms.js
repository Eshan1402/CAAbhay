// Where every sheet is in each scene. All of them are plain functions of time and one value v, so scroll can mix any two.
import { Euler, Matrix4, Quaternion, Vector3 } from 'three'
import { CITIES, SERVICES } from '../site.js'

export const N = 240, STRIDE = 12                      // x y z, size, quaternion, folds done (0 to 4), curl, light, document
export const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), mix = (a, b, t) => a + (b - a) * t, ease = t => t * t * (3 - 2 * t)
export const rand = i => { const s = Math.sin(i * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s) }

const e = new Euler(), q = new Quaternion(), q2 = new Quaternion(), m = new Matrix4(), X = new Vector3(), Y = new Vector3(), Z = new Vector3()
const turn = (x, y, z) => q.setFromEuler(e.set(x, y, z, 'YXZ'))
const put = (o, i, x, y, z, s, fold, curl, light, doc) => { i *= STRIDE; o[i] = x; o[i + 1] = y; o[i + 2] = z; o[i + 3] = s; o[i + 4] = q.x; o[i + 5] = q.y; o[i + 6] = q.z; o[i + 7] = q.w; o[i + 8] = fold; o[i + 9] = curl; o[i + 10] = light; o[i + 11] = doc }
// Points a plane's nose along Y with its wings facing up along Z.
const aim = () => { Y.normalize(); X.crossVectors(Y, Z).normalize(); Z.crossVectors(X, Y); return q.setFromRotationMatrix(m.makeBasis(X, Y, Z)) }

const rad = Math.PI / 180
export const onGlobe = (lat, lon, r = 1) => new Vector3(Math.cos(lat * rad) * Math.sin(lon * rad) * r, Math.sin(lat * rad) * r, Math.cos(lat * rad) * Math.cos(lon * rad) * r)
export const PORTS = CITIES.map(([, , lat, lon]) => onGlobe(lat, lon))
const A = new Vector3(), B = new Vector3()
export function along(to, t, out) {
  const w = PORTS[0].angleTo(to), s = Math.sin(w)
  return out.copy(PORTS[0]).multiplyScalar(Math.sin((1 - t) * w) / s).addScaledVector(to, Math.sin(t * w) / s).multiplyScalar(1 + Math.sin(t * Math.PI) * .2 * w)
}

const strata = k => .3 + rand(k + 6) * .5               // uneven light, so the stack's sides read as sheets
const pile = (k, y) => { turn(-Math.PI / 2, 0, (rand(k) - .5) * .05 + (k > N - 4 ? (rand(k + 2) - .5) * .1 : 0)); return y + k * .0024 }

export const FORMS = {
  // Loose paper circling the headline, which sits in the calm middle.
  storm(o, time, v, wide) {
    const open = 1 + 2.6 * Math.exp(-time * 1.5)
    for (let k = 0; k < N; k++) {
      const a = rand(k) * 6.283 + time * (.05 + rand(k + 1) * .07), z = .55 - 5.2 * rand(k + 2) ** 1.4, far = ((4 - z) / 4) ** .86 * open
      turn(rand(k + 5) * 6 + time * (rand(k + 6) - .5) * .5, rand(k + 7) * 6 + time * .16, rand(k + 8) * 6)
      put(o, k, Math.cos(a) * (wide * .7 + .14 + rand(k + 3) * .55) * far, Math.sin(a) * (.76 + rand(k + 4) * .5) * far, z, .2 + rand(k + 9) * .12, 0, .55 + Math.sin(time * .9 + k) * .25, clamp(1.05 + z * .3, .02) ** 2.2, k % 7)
    }
  },
  // The same paper, squared up.
  stack(o) { for (let k = 0; k < N; k++) { const y = pile(k, -.36); put(o, k, (rand(k + 3) - .5) * .02, y, (rand(k + 4) - .5) * .02, .98, 0, 0, k === N - 1 ? 1 : strata(k), k === N - 1 ? 1 : 7) } },
  // A ribbon of filed sheets winding upwards.
  spiral(o, time, v) {
    for (let k = 0; k < N; k++) {
      const a = k * .105 + time * .12
      turn(-.15, Math.PI / 2 - a + .75, .12)
      put(o, k, Math.cos(a) * .44, (k / N - .5) * 3.3, Math.sin(a) * .44, .3, 0, .4, mix(.06, 1, clamp(Math.sin(a) * .6 + .5)), k % 7)
    }
  },
  // One file per service, side by side; v is the one in front.
  files(o, time, v) {
    for (let k = 0; k < N; k++) {
      const n = SERVICES.length, c = k % n, l = Math.floor(k / n), d = c - v, near = clamp(d, -1, 1), away = Math.abs(d)
      turn(0, -near * .75, (rand(k) - .5) * (l ? .035 : 0))
      put(o, k, d * .5 + near * .5, Math.sin(time * .8 + c) * .012, -Math.min(away, 1) * .55 - away * .16 - l * .0035, .92, 0, .05, (l ? .8 : 1) * mix(1, .1, clamp(away * .8)) / (1 + away * .5), l ? 7 : c < 6 ? c + 1 : c + 2)               // document 7 is the plain page
    }
  },
  // One sheet folded a crease at a time; it turns side-on for the fold down its middle, then flies.
  fold(o, time, v) {
    const late = ease(clamp((v - 3) / 1)), fly = ease(clamp(v - 4)), side = ease(clamp(v - 2)) * (1 - late)
    turn(mix(-.12, -1.02, late) + fly * .35, mix(.28, .1, late) - side * 1.35, mix(0, -.62, late) + Math.sin(time * .7) * .05)
    put(o, 0, fly * .16, Math.sin(time * .9) * .03 + fly * .22, .2 + fly * .2, .98, clamp(v, 0, 4), .12, 1, 1)
    for (let k = 1; k < N; k++) { turn(0, k, 0); put(o, k, (rand(k) - .5) * 2, (rand(k + 1) - .5) * 2, -1.5, 0, 0, 0, 0, 7) }
  },
  // Planes leaving Delhi for every other city.
  globe(o, time) {
    for (let k = 0; k < N; k++) {
      const to = PORTS[k % 9 + 1], t = (Math.floor(k / 9) / 3 + time * .035 + k % 9 * .013) % 1
      along(to, t, A); along(to, Math.min(1, t + .01), B); if (t > .98) along(to, t - .01, B).sub(A).negate(); else B.sub(A)
      Y.copy(B); Z.copy(A).normalize(); aim()
      put(o, k, A.x * .8, A.y * .8, A.z * .8, k < 27 ? .125 * clamp(Math.min(t, 1 - t) * 9) : 0, 4, 0, 1, 7)
    }
  },
  // The stack again; once the enquiry is sent (v = 1) the sheets fold and take off.
  desk(o, time, v) {
    for (let k = 0; k < N; k++) {
      const y = pile(k, -.3), u = clamp(v * 2.2 - (1 - k / N) * 1.2), up = u * u, side = rand(k + 1) - .5
      if (u) { q2.copy(q); Y.set(side * 1.6, 1, .4); Z.set(side, -.3, 1); aim(); q.copy(q2.slerp(q, clamp(u * 2))) }
      put(o, k, side * up * 3.4, y + up * 4.6, up * (rand(k + 2) - .2) * 1.6, mix(.9, .4, clamp(u * 2)), clamp(u * 2.4) * 4, 0, k === N - 1 ? 1 : mix(strata(k), .3, clamp(u * 2)), k === N - 1 ? 1 : 7)
    }
  },
}
