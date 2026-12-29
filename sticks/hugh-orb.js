// HUGH Living Glyph Orb — adapted from Richard Cross's HUGH_LIVING_GLYPH_STUDIO (orb.js + flow-core.js)
// Preserves the 291-seed 3D shell (13 latitude bands + 66 Fibonacci inner shell) + volume seeds,
// ORB_VOICE attack/release envelope, glyph-structure speech ripples radiating from the central
// circular eye, ephemeral faint contact-to-contact lightning inside the circular eye,
// and 291-glyph coalesce morph to/from the existing Sticks portrait & Stage Wall sprite.

const TAU = Math.PI * 2
const clamp = (n, lo, hi) => Math.max(lo, Math.min(hi, n))
const smooth = u => u * u * u * (10 + u * (-15 + 6 * u))

const ORB_VOICE = Object.freeze({
  attackSeconds: 0.04,
  releaseSeconds: 0.16,
  maxStepSeconds: 0.05,
  rippleRadiusFactor: 0.115,
  swellFactor: 0.065,
  coreGlowFactor: 0.55,
  haloAlphaFactor: 0.34,
})

// HUGH mint-ice-emerald palette tuned slightly toward Sticks' aqua-cyan glow
const PALETTE = Object.freeze({
  ice: '230,255,244',
  cyan: '128,244,226',
  mint: '156,242,198',
  green: '72,204,162',
  deep: '34,124,104',
})

const CODE = Array.from('012345678901101001アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホ<>:{}[]')
const SPEAK_CODE = Array.from('アイウエオ0101<>[]' + CODE.join(''))
const FONT = '"Cascadia Code",Consolas,"Yu Gothic",monospace'

const hash = n => {
  let x = (n + 0x9e3779b9) >>> 0
  x = Math.imul(x ^ (x >>> 16), 0x21f0aaad)
  x = Math.imul(x ^ (x >>> 15), 0x735a2d97)
  return ((x ^ (x >>> 15)) >>> 0) / 4294967296
}

function mulberry32(seed) {
  let a = seed >>> 0
  return () => {
    a = (a + 0x6d2b79f5) >>> 0
    let t = a
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

function rgba(rgb, alpha) {
  return `rgba(${rgb},${clamp(alpha, 0, 1).toFixed(4)})`
}

// Exact 291 HUGH sphere seeds: 13 latitude bands (225 outer) + 66 inner Fibonacci shell
const SEEDS = (() => {
  const pts = []
  for (let band = 0; band < 13; band++) {
    const lat = -1.34 + (band * 2.68) / 12
    const count = Math.max(5, Math.round(25 * Math.cos(lat)))
    for (let j = 0; j < count; j++) {
      const index = pts.length
      const lon = (j / count) * TAU + band * 0.19
      const shell = 0.95 + 0.045 * hash(index + 16)
      pts.push({
        x: Math.cos(lat) * Math.cos(lon) * shell,
        y: Math.sin(lat) * shell,
        z: Math.cos(lat) * Math.sin(lon) * shell,
        phase: hash(index + 97) * TAU,
        shell: 0,
        index,
      })
    }
  }
  for (let j = 0; j < 66; j++) {
    const index = pts.length
    const v = 1 - (2 * (j + 0.5)) / 66
    const lon = j * 2.399963229728653
    const r = Math.sqrt(Math.max(0, 1 - v * v))
    const shell = 0.36 + 0.22 * hash(j + 402)
    pts.push({
      x: r * Math.cos(lon) * shell,
      y: v * shell,
      z: r * Math.sin(lon) * shell,
      phase: hash(index + 97) * TAU,
      shell: 1,
      index,
    })
  }
  return Object.freeze(pts)
})()

// 12 subtle contact nodes placed strictly on the inner rim & interior of the main circular eye
const EYE_CONTACTS = Object.freeze(
  Array.from({ length: 12 }, (_, i) => {
    const inner = i >= 8
    const k = inner ? i - 8 : i
    const count = inner ? 4 : 8
    const ang = (k / count) * TAU + (inner ? 0.42 : 0.15)
    const dist = inner ? 0.065 + 0.03 * hash(i + 613) : 0.178 + 0.018 * hash(i + 511)
    return { ang, dist, phase: hash(i + 719) * TAU }
  })
)

function rotate(p, spin, tilt) {
  const a = Math.cos(spin), b = Math.sin(spin)
  const c = Math.cos(tilt), d = Math.sin(tilt)
  const x = p.x * a + p.z * b
  const z = p.z * a - p.x * b
  return { x, y: p.y * c - z * d, z: p.y * d + z * c }
}

// From HUGH flow-core.js: jagged lightning polyline with delicate forks
function lightningPath(a, b, seed, frame, amplitude, segs = 7) {
  const rng = mulberry32((seed ^ Math.imul((frame | 0) + 1, 0x9e3779b1)) >>> 0)
  const dx = b.x - a.x, dy = b.y - a.y
  const len = Math.hypot(dx, dy) || 1
  const nx = -dy / len, ny = dx / len
  const points = []
  const forks = []
  for (let i = 0; i <= segs; i++) {
    const u = i / segs
    const env = Math.sin(u * Math.PI)
    const off = i === 0 || i === segs ? 0 : (rng() - 0.5) * 2 * amplitude * env
    const p = { x: a.x + dx * u + nx * off, y: a.y + dy * u + ny * off }
    points.push(p)
    if (i > 1 && i < segs - 1 && rng() < 0.24) {
      const fl = len * (0.12 + rng() * 0.16)
      const fa = Math.atan2(dy, dx) + (rng() - 0.5) * 1.45
      forks.push([p, { x: p.x + Math.cos(fa) * fl, y: p.y + Math.sin(fa) * fl }])
    }
  }
  return { points, forks }
}

// Radial + spherical glyph-structure ripple (HUGH orb-voice.ts + radial wave from central circular eye)
function sampleRipple(p, voice, t, radialDist) {
  const len = Math.hypot(p.x, p.y, p.z)
  if (!(voice > 0.002) || !(len > 0)) return { pos: p, crest: 0 }
  const lat = Math.asin(clamp(p.y / len, -1, 1))
  const lon = Math.atan2(p.z, p.x)
  // Travelling concentric wave emanating outward from the circular eye through the glyph shell
  const radialWave = Math.sin(radialDist * 13.5 - t * 11.5)
  const bandWave = 0.55 * Math.sin(6 * lat - 7.5 * t) + 0.45 * Math.sin(4 * lon + 3.2 * t)
  const combined = 0.62 * radialWave + 0.38 * bandWave
  const swell = 1 + ORB_VOICE.swellFactor * voice
  const k = (ORB_VOICE.rippleRadiusFactor * voice * combined) / (len * swell)
  const crest = clamp((radialWave * 0.5 + 0.5) * voice, 0, 1)
  return {
    pos: { x: p.x * (1 + k), y: p.y * (1 + k), z: p.z * (1 + k) },
    crest,
  }
}

export class HughLivingOrb {
  constructor({ compact = false } = {}) {
    this.compact = compact
    this.time = 0
    this.voice = 0
    this.extraSpin = 0
    this.morphTimer = 0
    this.morphDuration = 0.62
    this.morphDirection = 'to_orb'
    this.arcs = []
    this.nextArcAt = 0.18
    this.arcSeq = 1
  }

  triggerMorph(toOrb) {
    const remaining = this.morphTimer
    this.morphDirection = toOrb ? 'to_orb' : 'to_sticks'
    this.morphTimer = remaining > 0 ? this.morphDuration - remaining : this.morphDuration
  }

  get isMorphing() {
    return this.morphTimer > 0
  }

  update(dt, voiceTarget = 0, { moving = false, reduced = false } = {}) {
    const step = clamp(Number.isFinite(dt) ? dt : 0, 0, ORB_VOICE.maxStepSeconds)
    if (reduced) {
      this.voice = 0
      this.morphTimer = 0
      this.arcs = []
      return
    }
    this.time += step
    const target = clamp(Number.isFinite(voiceTarget) ? voiceTarget : 0, 0, 1)
    const tau = target > this.voice ? ORB_VOICE.attackSeconds : ORB_VOICE.releaseSeconds
    this.voice += (target - this.voice) * (1 - Math.exp(-step / tau))
    if (this.voice < 0.002) this.voice = 0

    if (moving || this.voice > 0.08) {
      this.extraSpin += step * (moving ? 0.38 : 0.18 * this.voice)
    }
    if (this.morphTimer > 0) {
      this.morphTimer = Math.max(0, this.morphTimer - step)
    }

    // Spawn ephemeral faint micro-arcs randomly between internal eye contacts
    this.arcs = this.arcs.filter(a => this.time - a.born < a.life)
    if (this.time >= this.nextArcAt) {
      const speaking = this.voice > 0.06
      const maxConcurrent = speaking ? 3 : 2
      if (this.arcs.length < maxConcurrent) {
        const seed = (this.arcSeq++ * 2654435761) >>> 0
        const rng = mulberry32(seed)
        const aIdx = Math.floor(rng() * EYE_CONTACTS.length)
        let bIdx = Math.floor(rng() * (EYE_CONTACTS.length - 1))
        if (bIdx >= aIdx) bIdx++
        // Prefer spanning across or near the circular eye rather than adjacent ticks
        if (Math.abs(aIdx - bIdx) < 2) bIdx = (aIdx + 4 + Math.floor(rng() * 4)) % EYE_CONTACTS.length
        this.arcs.push({
          a: aIdx,
          b: bIdx,
          seed,
          born: this.time,
          life: 0.15 + rng() * 0.21, // 150-360ms ephemeral spark
          peak: (speaking ? 0.24 : 0.14) + rng() * (speaking ? 0.2 : 0.12),
        })
      }
      // Random interval: calmer while idle (0.28-0.78s), livelier while talking (0.10-0.30s)
      const waitRng = hash(this.arcSeq * 31 + Math.floor(this.time * 17))
      this.nextArcAt = this.time + (speaking ? 0.09 + waitRng * 0.2 : 0.26 + waitRng * 0.52)
    }
  }

  // Draw the full HUGH Living Glyph Orb centered at (cx, cy) with outer radius R
  render(ctx, cx, cy, baseRadius, { opacity = 1, reduced = false, showMeter = true } = {}) {
    if (baseRadius < 4 || opacity <= 0.01) return
    const t = reduced ? 0 : this.time
    const voice = reduced ? 0 : this.voice
    const r = baseRadius * (1 + ORB_VOICE.swellFactor * voice)
    const bob = reduced ? 0 : Math.sin(t * 2.1) * Math.max(1.5, r * 0.038)
    const y = cy + bob
    const spin = t * 0.165 + this.extraSpin
    const tilt = 0.27 + Math.sin(t * 0.12) * 0.045
    const emphasis = 0.96 + voice * 0.34
    const haloGlow = emphasis * (1 + ORB_VOICE.haloAlphaFactor * voice)
    const coreGlow = emphasis * (1 + ORB_VOICE.coreGlowFactor * voice)

    ctx.save()
    ctx.globalAlpha *= opacity
    ctx.lineCap = 'round'
    ctx.lineJoin = 'round'

    // 1. Soft atmospheric aura halo (HUGH orb.js)
    const halo = ctx.createRadialGradient(cx, y, r * 0.1, cx, y, r * 1.28)
    halo.addColorStop(0, rgba(PALETTE.cyan, 0.13 * haloGlow))
    halo.addColorStop(0.45, rgba(PALETTE.green, 0.075 * haloGlow))
    halo.addColorStop(0.78, rgba(PALETTE.deep, 0.03 * haloGlow))
    halo.addColorStop(1, 'rgba(34,124,104,0)')
    ctx.fillStyle = halo
    ctx.beginPath()
    ctx.arc(cx, y, r * 1.28, 0, TAU)
    ctx.fill()

    // 2. Subtle latitude filament arcs (reduced count for crispness at portrait/stage scale)
    const ringCount = this.compact ? 5 : 9
    ctx.lineWidth = Math.max(0.45, r * 0.0065)
    for (let ring = 0; ring < ringCount; ring++) {
      const lat = -1.16 + (ring * 2.32) / Math.max(1, ringCount - 1)
      const shell = ring % 3 === 0 ? 0.94 : 0.99
      ctx.strokeStyle = rgba(PALETTE.mint, 0.075 * emphasis)
      ctx.beginPath()
      const steps = this.compact ? 24 : 36
      for (let st = 0; st <= steps; st++) {
        const ang = (st / steps) * TAU + ring * 0.15
        const p = rotate(
          { x: Math.cos(lat) * Math.cos(ang) * shell, y: Math.sin(lat) * shell, z: Math.cos(lat) * Math.sin(ang) * shell },
          spin,
          tilt
        )
        const persp = 3.7 / (3.7 - p.z * 0.36)
        const px = cx + p.x * r * persp
        const py = y + p.y * r * persp
        if (st % 9 === 0 || st % 9 === 7) ctx.moveTo(px, py)
        else if (st % 9 < 7) ctx.lineTo(px, py)
      }
      ctx.stroke()
    }

    // 3. Project the 291-glyph Living Shell (or 146 stride in compact Stage Wall mode)
    // Speech ripples directly through the glyph structure (radial displacement + crest flash + scale!)
    const stride = this.compact ? 2 : 1
    const code = voice > 0.08 ? SPEAK_CODE : CODE
    const projected = []
    for (let i = 0; i < SEEDS.length; i += stride) {
      const seed = SEEDS[i]
      // Approximate projected distance from center so ripples emanate cleanly from the central circular eye
      const pre = rotate(seed, spin * (seed.shell ? -0.74 : 1), tilt)
      const radialDist = Math.hypot(pre.x, pre.y)
      const { pos, crest } = sampleRipple(seed, voice, t, radialDist)
      const p = rotate(pos, spin * (seed.shell ? -0.74 : 1), tilt)
      const persp = 3.7 / (3.7 - p.z * 0.36)
      const depth = (p.z + 1) * 0.5
      const breath = reduced ? 1 : 1 + 0.008 * Math.sin(t * 0.9 + seed.phase)
      const twinkle = reduced ? 0.85 : 0.82 + 0.18 * Math.sin(t * 0.58 + seed.phase)
      const codeStep = reduced ? 0 : Math.floor(t * (0.65 + voice * 1.4) + seed.phase * 2.7)

      // Glyph-structure ripple wave: travelling concentric bright/dim bands through the glyphs themselves
      const waveBoost = voice > 0.02 ? 0.36 + crest * 1.16 : 1
      const baseAlpha = seed.shell
        ? 0.26 + 0.44 * depth
        : 0.13 + 0.68 * Math.pow(depth, 1.35)
      const alpha = clamp(baseAlpha * twinkle * emphasis * waveBoost, 0.05, 1)
      const sizeScale = (seed.shell ? 0.088 : 0.102) * (this.compact ? 1.32 : 1)
      const size = r * sizeScale * (0.82 + 0.34 * depth) * (1 + crest * 0.34)

      projected.push({
        x: cx + p.x * r * persp * breath,
        y: y + p.y * r * persp * breath,
        z: p.z,
        crest,
        size,
        alpha,
        shell: seed.shell,
        glyph: code[(seed.index * 11 + codeStep) % code.length],
      })
    }
    projected.sort((a, b) => a.z - b.z)

    // 4. Draw back-hemisphere glyphs, then central circular eye + ephemeral contact arcs, then front glyphs
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    let eyeDrawn = false
    for (const pt of projected) {
      if (!eyeDrawn && pt.z >= 0) {
        this._renderCircularEye(ctx, cx, y, r, t, voice, coreGlow, reduced)
        eyeDrawn = true
      }
      ctx.font = `${pt.crest > 0.55 || pt.z > 0.55 ? '700' : '500'} ${Math.max(4, pt.size).toFixed(1)}px ${FONT}`
      const col =
        pt.crest > 0.52
          ? PALETTE.ice
          : pt.z > 0.48
            ? PALETTE.cyan
            : pt.shell
              ? PALETTE.green
              : PALETTE.mint
      ctx.fillStyle = rgba(col, pt.alpha)
      ctx.fillText(pt.glyph, pt.x, pt.y)
    }
    if (!eyeDrawn) {
      this._renderCircularEye(ctx, cx, y, r, t, voice, coreGlow, reduced)
    }

    // 5. Outer delicate radial horizon ticks (HUGH orb.js)
    const ticks = this.compact ? 14 : 24
    ctx.strokeStyle = rgba(PALETTE.cyan, 0.22 * emphasis)
    ctx.lineWidth = Math.max(0.5, r * 0.006)
    ctx.beginPath()
    for (let i = 0; i < ticks; i++) {
      const ang = (i / ticks) * TAU + spin * 0.14
      const edge = 1.03 + 0.032 * hash(i + 800)
      const len = 0.02 + 0.035 * hash(i + 900)
      const px = Math.cos(ang), py = Math.sin(ang)
      ctx.moveTo(cx + px * r * edge, y + py * r * edge)
      ctx.lineTo(cx + px * r * (edge + len), y + py * r * (edge + len))
    }
    ctx.stroke()

    // 6. Subtle pixel-dot voice equalizer bar beneath the orb (like the attached JARVIS reference!)
    if (showMeter) {
      const barY = cy + baseRadius * 1.19
      const segs = this.compact ? 7 : 11
      const stepX = Math.max(3, r * 0.095)
      const half = (segs - 1) / 2
      for (let i = 0; i < segs; i++) {
        const distNorm = Math.abs(i - half) / Math.max(1, half)
        const pulse = reduced
          ? 0.35
          : 0.25 + voice * (0.75 - distNorm * 0.55) * (0.65 + 0.35 * Math.sin(t * 14 + i * 1.1))
        const alpha = clamp((1 - distNorm * 0.72) * (0.28 + pulse * 0.7), 0.08, 0.95)
        const w = Math.max(2, stepX * 0.62)
        const h = Math.max(2, w * (0.75 + voice * (1 - distNorm * 0.5) * 0.65))
        ctx.fillStyle = rgba(distNorm < 0.35 ? PALETTE.ice : PALETTE.cyan, alpha)
        ctx.fillRect(Math.round(cx + (i - half) * stepX - w / 2), Math.round(barY - h / 2), Math.round(w), Math.round(h))
      }
    }

    ctx.restore()
  }

  // Main circular eye (luminous pixel-crisp nucleus + inner iris rings + ephemeral random contact arcs!)
  _renderCircularEye(ctx, cx, cy, r, t, voice, coreGlow, reduced) {
    const breath = reduced ? 1 : 1 + 0.055 * Math.sin(t * 1.6) + voice * 0.14
    const eyeR = r * 0.24 * breath

    ctx.save()

    // Delicate orbiting iris filaments (HUGH orb.js core rings)
    for (let layer = 0; layer < 3; layer++) {
      const ringR = r * (0.24 + layer * 0.07)
      const phase = t * 0.14 * (layer % 2 ? -1 : 1) + layer * 0.9
      ctx.strokeStyle = rgba(layer % 2 ? PALETTE.cyan : PALETTE.ice, (0.16 - layer * 0.025) * coreGlow)
      ctx.lineWidth = Math.max(0.55, r * 0.0075)
      ctx.beginPath()
      for (let st = 0; st <= 18; st++) {
        const ang = phase + (st / 18) * TAU * 0.74
        const p = rotate({ x: Math.cos(ang), y: Math.sin(ang), z: 0 }, layer * 0.8 + t * 0.08, 0.45 + layer * 0.3)
        const px = cx + p.x * ringR, py = cy + p.y * ringR
        if (st === 0) ctx.moveTo(px, py)
        else ctx.lineTo(px, py)
      }
      ctx.stroke()
    }

    // Soft glowing circular eye body (mirrors the bright circular eye in the reference GIFs)
    const apertureR = eyeR * 0.88
    const core = ctx.createRadialGradient(cx, cy, 0, cx, cy, eyeR * 1.55)
    core.addColorStop(0, rgba(PALETTE.ice, clamp(0.68 * coreGlow, 0, 0.92)))
    core.addColorStop(0.28, rgba(PALETTE.cyan, clamp(0.42 * coreGlow, 0, 0.7)))
    core.addColorStop(0.62, rgba(PALETTE.green, clamp(0.14 * coreGlow, 0, 0.35)))
    core.addColorStop(1, 'rgba(72,204,162,0)')
    ctx.fillStyle = core
    ctx.beginPath()
    ctx.arc(cx, cy, eyeR * 1.55, 0, TAU)
    ctx.fill()

    // Crisp circular eye rim enclosing all internal contact nodes & micro-arcs
    ctx.strokeStyle = rgba(PALETTE.ice, clamp(0.34 + voice * 0.34, 0, 0.74))
    ctx.lineWidth = Math.max(0.85, r * 0.012)
    ctx.beginPath()
    ctx.arc(cx, cy, apertureR, 0, TAU)
    ctx.stroke()

    // Subtle internal contact nodes strictly inside the circular eye aperture
    const contactPos = EYE_CONTACTS.map(ct => {
      const a = ct.ang + t * 0.22
      const d = Math.min(apertureR * 0.92, r * ct.dist * breath)
      return { x: cx + Math.cos(a) * d, y: cy + Math.sin(a) * d }
    })
    for (let i = 0; i < contactPos.length; i++) {
      const cp = contactPos[i]
      ctx.fillStyle = rgba(PALETTE.mint, 0.16 + voice * 0.12)
      ctx.beginPath()
      ctx.arc(cp.x, cp.y, Math.max(0.85, r * 0.013), 0, TAU)
      ctx.fill()
    }

    // Ephemeral, faint lightning arcs randomly firing between contacts inside the circular eye!
    if (!reduced && this.arcs.length) {
      ctx.save()
      ctx.beginPath()
      ctx.arc(cx, cy, apertureR, 0, TAU)
      ctx.clip()
      const frame = Math.floor(t * 28)
      for (const arc of this.arcs) {
        const u = clamp((t - arc.born) / arc.life, 0, 1)
        const env = u < 0.2 ? u / 0.2 : Math.pow(1 - (u - 0.2) / 0.8, 1.6)
        const alpha = arc.peak * env
        if (alpha < 0.015) continue
        const pA = contactPos[arc.a]
        const pB = contactPos[arc.b]
        const { points, forks } = lightningPath(pA, pB, arc.seed, frame, apertureR * 0.24, 6)

        // Outer faint aqua filament
        ctx.strokeStyle = rgba(PALETTE.cyan, alpha * 0.7)
        ctx.lineWidth = Math.max(0.95, r * 0.016)
        ctx.beginPath()
        points.forEach((p, idx) => (idx ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y)))
        ctx.stroke()

        // Inner hairline ice flash
        ctx.strokeStyle = rgba(PALETTE.ice, alpha)
        ctx.lineWidth = Math.max(0.5, r * 0.008)
        ctx.beginPath()
        points.forEach((p, idx) => (idx ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y)))
        ctx.stroke()

        // Faint side forks
        if (forks.length) {
          ctx.strokeStyle = rgba(PALETTE.mint, alpha * 0.55)
          ctx.lineWidth = Math.max(0.45, r * 0.0065)
          ctx.beginPath()
          for (const [f0, f1] of forks) {
            ctx.moveTo(f0.x, f0.y)
            ctx.lineTo(f1.x, f1.y)
          }
          ctx.stroke()
        }

        // Tiny contact sparks at both endpoints
        for (const endPt of [pA, pB]) {
          ctx.fillStyle = rgba(PALETTE.ice, alpha * 0.95)
          ctx.beginPath()
          ctx.arc(endPt.x, endPt.y, Math.max(1.1, r * 0.022), 0, TAU)
          ctx.fill()
        }
      }
      ctx.restore()
    }

    ctx.restore()
  }

  // 200-glyph coalesce morph swirl between the HUGH Living Glyph Orb and the existing Sticks avatar
  renderMorphSwirl(ctx, cx, cy, r, bodyTargets, { facing = 1 } = {}) {
    if (this.morphTimer <= 0) return
    const rawT = clamp(1 - this.morphTimer / this.morphDuration, 0, 1)
    const m = smooth(rawT)
    const curl = Math.sin(rawT * Math.PI)
    const hasTargets = Array.isArray(bodyTargets) && bodyTargets.length > 0
    const count = this.compact ? 110 : 180
    const spin = this.time * 0.55

    ctx.save()
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    for (let i = 0; i < count; i++) {
      const seed = SEEDS[(i * 3) % SEEDS.length]
      const p = rotate(seed, spin, 0.27)
      const persp = 3.7 / (3.7 - p.z * 0.36)
      const ox = cx + p.x * r * persp
      const oy = cy + p.y * r * persp

      let bx, by
      if (hasTargets) {
        const tgt = bodyTargets[Math.floor((i * bodyTargets.length) / count)]
        bx = cx + tgt[0] * facing
        by = cy + tgt[1]
      } else {
        // Fallback Sticks silhouette cloud inside portrait box
        const ang = (i / count) * TAU
        bx = cx + Math.cos(ang) * r * (i % 3 === 0 ? 0.55 : 0.78)
        by = cy + Math.sin(ang) * r * 0.85
      }

      const toOrb = this.morphDirection === 'to_orb'
      const sx = toOrb ? bx : ox
      const sy = toOrb ? by : oy
      const ex = toOrb ? ox : bx
      const ey = toOrb ? oy : by
      const swirlX = Math.cos(seed.phase + rawT * 4.2) * r * 0.18 * curl
      const swirlY = Math.sin(seed.phase + rawT * 4.2) * r * 0.14 * curl
      const px = sx + (ex - sx) * m + swirlX
      const py = sy + (ey - sy) * m + swirlY

      const depth = (p.z + 1) * 0.5
      const alpha = clamp(curl * (0.38 + 0.58 * depth), 0.05, 0.95)
      const size = Math.max(5, r * (i % 5 === 0 ? 0.115 : 0.088))
      ctx.font = `600 ${size.toFixed(1)}px ${FONT}`
      ctx.fillStyle = rgba(i % 3 === 0 ? PALETTE.ice : i % 2 === 0 ? PALETTE.cyan : PALETTE.mint, alpha)
      ctx.fillText(CODE[(seed.index * 7 + i) % CODE.length], px, py)
    }
    ctx.restore()
  }
}
