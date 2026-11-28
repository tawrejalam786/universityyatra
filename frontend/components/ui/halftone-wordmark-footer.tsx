"use client"

// Halftone Wordmark Footer — a site footer whose wordmark is set enormous and
// cropped by the bottom edge, printed as a field of halftone dots. Each dot is
// sized by how much of the letter covers its cell, so the type keeps its edges
// at any scale. Move across it and the dots part around the pointer on springs,
// warming in colour as they are pushed off their place; click and a shock ring
// runs through the word. Above it sit the studio line, tracked link columns and
// a back-to-top, separated by a hairline, all over a fine print grain.
//
// One file, React only. A 2D canvas for the dots and the grain, real anchors
// for the links. Every rule in the scoped <style> is .hwf- prefixed and nothing
// is fetched: the faces come from the host page or the fallback stacks.

import * as React from "react"

export interface HalftonePalette {
  /** The footer background. */
  background: string
  /** The dots at rest, and the text. */
  ink: string
  /** The colour a dot warms toward as it is pushed off its place. */
  warm: string
}

export type HalftonePreset = "night" | "paper" | "ember" | "cobalt" | "university"

export interface FooterLink {
  label: string
  href?: string
}

export interface FooterColumn {
  title: string
  links: FooterLink[]
}

export interface HalftoneWordmarkFooterProps {
  /** The giant word printed in dots. Lowercase reads best. */
  wordmark?: string
  /** Custom logo node (e.g. Next.js Image component) */
  logoNode?: React.ReactNode
  /** Top-left studio line fallback. */
  label?: string
  /** The muted line under it. */
  meta?: string
  /** Link columns along the top. */
  columns?: FooterColumn[]
  /** Policy / legal links along the bottom rule. */
  policies?: FooterLink[]
  /** Optional middle content row to cover empty space between links and rule */
  middleContent?: React.ReactNode
  /** Show the back-to-top link. It scrolls the window to 0. Defaults to true. */
  backToTop?: boolean
  /** Starting colours. Defaults to "night". */
  preset?: HalftonePreset
  /** Colour overrides, merged over the preset. */
  palette?: { background?: string; ink?: string; warm?: string }
  /** Distance between dot centres, in CSS px. Defaults to 6. */
  dotGap?: number
  /** How far the pointer pushes, in CSS px. Defaults to 80. */
  radius?: number
  /** How much of the word's cap height hangs below the bottom edge, 0–0.6. Defaults to 0.2. */
  crop?: number
  /** Print grain over everything, 0–1. Defaults to 0.5. */
  grain?: number
  /** Pointer and click response. Defaults to true. */
  interactive?: boolean
  /** Face for the wordmark. Heavy grotesks print best. */
  fontFamily?: string
  /** Weight of the wordmark. Defaults to 800. */
  fontWeight?: number
  /** Face for the small type. */
  monoFamily?: string
  /** Root height. A definite length, or 'auto'. */
  height?: string
  /** Extra root class names. */
  className?: string
}

const PRESETS: { [K in HalftonePreset]: HalftonePalette } = {
  night: { background: "#0c0c0b", ink: "#e9e4da", warm: "#e9762b" },
  paper: { background: "#efebe3", ink: "#17150f", warm: "#c2361c" },
  ember: { background: "#160a06", ink: "#f2c48c", warm: "#ff5a1f" },
  cobalt: { background: "#0d1b4d", ink: "#dfe7ff", warm: "#ffcd3c" },
  university: { background: "#0C337B", ink: "#E8F0FE", warm: "#1765F5" },
}

const DEFAULT_COLUMNS: FooterColumn[] = [
  { title: "Work", links: [{ label: "Index" }, { label: "Archive" }, { label: "Journal" }] },
  { title: "Studio", links: [{ label: "About" }, { label: "Process" }, { label: "Careers" }] },
  { title: "Contact", links: [{ label: "hello@halden.co" }, { label: "+47 22 00 41 00" }] },
]

const SANS_STACK = '"Plus Jakarta Sans", "Inter Tight", "Inter", "Helvetica Neue", Arial, system-ui, sans-serif'
const MONO_STACK = 'var(--font-sans, "Plus Jakarta Sans", system-ui, sans-serif)'

// #region halftone
// Pure helpers, lifted out and executed by tests/halftone-wordmark-footer.test.mjs.

/** Hex → [r, g, b] in 0–255, or null for anything that isn't #rgb / #rrggbb. */
export function hwfHex(hex: string) {
  const m = /^#?([0-9a-f]{3}|[0-9a-f]{6})$/i.exec((hex || "").trim())
  if (!m) return null
  const h = m[1].length === 3 ? m[1].split("").map((c) => c + c).join("") : m[1]
  return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)]
}

/** Dot radius for a cell coverage in [0, 1]: area-true, so tone stays even. */
export function hwfRadius(coverage: number, gap: number) {
  const c = coverage < 0 ? 0 : coverage > 1 ? 1 : coverage
  return Math.sqrt(c) * gap * 0.56
}

/**
 * One step of a dot's spring back to home, plus the push from a pointer at
 * (px, py) within radius r. Returns [x, y, vx, vy]. Away from the pointer a
 * displaced dot always heads home and comes to rest.
 */
export function hwfStep(
  x: number, y: number, vx: number, vy: number,
  hx: number, hy: number, px: number, py: number, r: number,
) {
  const dx = x - px
  const dy = y - py
  const d2 = dx * dx + dy * dy
  if (r > 0 && d2 < r * r) {
    const d = Math.sqrt(d2) + 0.001
    const f = (1 - d / r) * 2.6
    vx += (dx / d) * f
    vy += (dy / d) * f
  }
  vx = (vx + (hx - x) * 0.05) * 0.84
  vy = (vy + (hy - y) * 0.05) * 0.84
  return [x + vx, y + vy, vx, vy]
}

/** How warm a dot is drawn: 0 at home, 1 once it is `span` px or more away. */
export function hwfWarmth(x: number, y: number, hx: number, hy: number, span: number) {
  const d = Math.hypot(x - hx, y - hy)
  return span > 0 ? Math.min(1, d / span) : 0
}

/** Font size that sets `measured` (width at 100px) to fill `width` exactly. */
export function hwfFitSize(measured: number, width: number) {
  return measured > 0 ? (width / measured) * 100 : 0
}
// #endregion

const HWF_CSS = `
.hwf-root {
  position: relative; width: 100%; overflow: hidden; isolation: isolate;
  background: var(--hwf-bg);
  padding-bottom: clamp(120px, 14vw, 170px);
  color: var(--hwf-ink); -webkit-font-smoothing: antialiased;
  font-family: var(--font-sans, "Plus Jakarta Sans", system-ui, sans-serif);
}
.hwf-root .hwf-canvas { position: absolute; inset: auto 0 0; width: 100%; height: clamp(120px, 13vw, 190px); display: block; max-width: none; }
.hwf-root[data-preset="university"] {
  background: #1765F5;
  background: linear-gradient(180deg, #1765F5 0%, #1765F5 62%, #1047AC 100%);
}
.hwf-wordmark-fallback {
  position: absolute; inset: auto 12px 18px; display: block; z-index: 0;
  color: var(--hwf-ink); font-size: clamp(38px, 8.1vw, 132px); font-weight: 800;
  line-height: 1; letter-spacing: -.065em; text-align: center; white-space: nowrap;
  opacity: .85; pointer-events: none;
}
.hwf-canvas-ready .hwf-wordmark-fallback { opacity: 0; }
.hwf-top {
  position: relative; z-index: 1; display: grid; grid-template-columns: minmax(0, 1.35fr) repeat(var(--hwf-cols, 4), minmax(0, 1fr));
  gap: clamp(20px, 3vw, 40px); padding: clamp(28px, 4vw, 46px) clamp(20px, 3.5vw, 48px) 0;
  font-family: var(--font-sans, "Plus Jakarta Sans", system-ui, sans-serif);
}
.hwf-brand { display: flex; flex-direction: column; gap: 10px; }
.hwf-brand strong { display: block; font-weight: 700; font-size: 16px; color: #ffffff; letter-spacing: -0.01em; }
.hwf-brand span { opacity: .82; display: block; font-size: 13px; line-height: 1.6; color: var(--hwf-ink); }
.hwf-col h3 {
  margin: 0 0 14px 0; font-family: var(--font-sans, "Plus Jakarta Sans", system-ui, sans-serif);
  font-size: 13px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.08em;
  color: #A2C1FB; opacity: 1;
}
.hwf-col ul { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 9px; }
.hwf-col a, .hwf-up, .hwf-policy-link {
  color: var(--hwf-ink); text-decoration: none; opacity: .88; background: none; border: 0; padding: 0;
  font-family: var(--font-sans, "Plus Jakarta Sans", system-ui, sans-serif);
  font-size: 14px; font-weight: 500; letter-spacing: normal; text-transform: none; line-height: 1.5; cursor: pointer;
  background-image: linear-gradient(currentColor, currentColor); background-size: 0% 1px;
  background-repeat: no-repeat; background-position: 0 100%; transition: opacity .2s ease, color .2s ease, background-size .3s cubic-bezier(.2,.7,.1,1);
}
.hwf-col a:hover, .hwf-up:hover, .hwf-policy-link:hover { opacity: 1; color: #ffffff; background-size: 100% 1px; }
.hwf-col a:focus-visible, .hwf-up:focus-visible, .hwf-policy-link:focus-visible { outline: 2px solid #5D93F8; outline-offset: 3px; opacity: 1; }

.hwf-middle {
  position: relative; z-index: 1;
  padding: clamp(22px, 3.2vw, 36px) clamp(20px, 3.5vw, 48px) 0;
}
.hwf-rule {
  position: relative; z-index: 1; display: flex; justify-content: space-between; align-items: center; gap: 16px; flex-wrap: wrap;
  margin: clamp(20px, 2.8vw, 32px) clamp(20px, 3.5vw, 48px) 0; padding-top: 16px;
  border-top: 1px solid rgba(162, 193, 251, 0.18);
  font-family: var(--font-sans, "Plus Jakarta Sans", system-ui, sans-serif);
  font-size: 12.5px; font-weight: 500; color: #A2C1FB;
}
.hwf-policies { display: flex; flex-wrap: wrap; align-items: center; gap: 18px; }
.hwf-policy-link { font-size: 12px; color: #A2C1FB; opacity: .82; text-transform: none; }
.hwf-up { font-size: 12px; font-weight: 600; text-transform: none; color: #ffffff; }
.hwf-sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }

@media (max-width: 960px) {
  .hwf-top { grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); row-gap: 26px; }
  .hwf-brand { grid-column: 1 / -1; }
}
@media (max-width: 540px) {
  .hwf-top { grid-template-columns: minmax(0, 1fr); row-gap: 22px; }
  .hwf-rule { flex-direction: column; align-items: flex-start; gap: 12px; }
}
@media (max-width: 767px) {
  .hwf-root { padding-bottom: clamp(185px, 50vw, 255px); }
  .hwf-root .hwf-canvas { height: clamp(160px, 43vw, 220px); }
  .hwf-wordmark-fallback {
    inset: auto 16px 28px; white-space: normal;
    font-size: clamp(34px, 10vw, 54px); line-height: .98; letter-spacing: -.06em;
  }
  .hwf-wordmark-fallback span { display: block; }
}
@media (prefers-reduced-motion: reduce) {
  .hwf-col a, .hwf-up, .hwf-policy-link { transition: none; }
}
`

export default function HalftoneWordmarkFooter({
  wordmark = "halden",
  logoNode,
  label = "Halden Studio",
  meta = "©2026 · Oslo / Lisbon",
  columns = DEFAULT_COLUMNS,
  policies = [],
  middleContent,
  backToTop = true,
  preset = "night",
  palette,
  dotGap = 6,
  radius = 80,
  crop = 0.2,
  grain = 0.5,
  interactive = true,
  fontFamily = SANS_STACK,
  fontWeight = 800,
  monoFamily = MONO_STACK,
  height = "auto",
  className = "",
}: HalftoneWordmarkFooterProps) {
  const colors = { ...(PRESETS[preset] || PRESETS.night), ...(palette || {}) }
  const rootRef = React.useRef(null as HTMLElement | null)
  const canvasRef = React.useRef(null as HTMLCanvasElement | null)
  const opts = React.useRef({ colors, dotGap, radius, crop, grain, interactive, fontFamily, fontWeight, wordmark })
  const { background, ink: inkColor, warm: warmColor } = colors

  React.useEffect(() => {
    opts.current = {
      colors: { background, ink: inkColor, warm: warmColor },
      dotGap, radius, crop, grain, interactive, fontFamily, fontWeight, wordmark,
    }
    const root = rootRef.current
    const canvas = canvasRef.current
    if (!root || !canvas) return
    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false
    let w = 0
    let h = 0
    let dpr = 1
    let px = -1e5
    let py = -1e5
    let raf = 0
    let visible = true
    let awake = true
    let hasMask = false
    let ring = { x: 0, y: 0, t: -1 }
    // Flat arrays: x, y, vx, vy, hx, hy, r per dot.
    let dots = new Float32Array(0)
    let count = 0
    let grainTile = null as HTMLCanvasElement | null
    const ink = hwfHex(opts.current.colors.ink) || [233, 228, 218]
    const warm = hwfHex(opts.current.colors.warm) || [233, 118, 43]

    const layout = () => {
      const o = opts.current
      const rect = canvas.getBoundingClientRect()
      w = Math.max(1, Math.round(rect.width))
      h = Math.max(1, Math.round(rect.height))
      dpr = Math.min(window.devicePixelRatio || 1, 1.5)
      canvas.width = Math.round(w * dpr)
      canvas.height = Math.round(h * dpr)
      hasMask = false

      // Set the word once, at a size that fills the width, on a 1x mask.
      const mask = document.createElement("canvas")
      mask.width = w
      mask.height = h
      const m = mask.getContext("2d", { willReadFrequently: true })
      if (!m) return
      const face = o.fontWeight + " 100px " + o.fontFamily
      m.font = face
      const word = o.wordmark || " "
      const mobile = window.matchMedia("(max-width: 767px)").matches
      const lines = mobile ? word.trim().split(/\s+/) : [word]
      const widest = Math.max(...lines.map((line) => m.measureText(line).width))
      const fit = mobile
        ? Math.min(hwfFitSize(widest, w * 0.9), h * 0.38)
        : hwfFitSize(widest, w * 1.02)
      m.font = o.fontWeight + " " + fit + "px " + o.fontFamily
      m.fillStyle = "#000"
      m.textBaseline = "alphabetic"
      if (mobile) {
        lines.forEach((line, index) => {
          const width = m.measureText(line).width
          const baseline = h * (0.43 + index * 0.42)
          m.fillText(line, (w - width) / 2, baseline)
        })
      } else {
        const box = m.measureText(word)
        const cap = box.actualBoundingBoxAscent || fit * 0.72
        const c = Math.max(0, Math.min(0.6, o.crop))
        m.fillText(word, (w - box.width) / 2, h + cap * c)
      }
      let img: Uint8ClampedArray
      try {
        img = m.getImageData(0, 0, w, h).data
      } catch {
        dots = new Float32Array(0)
        count = 0
        return
      }
      hasMask = true

      const gap = Math.max(3, mobile ? Math.min(o.dotGap, 4) : o.dotGap)
      const cols = Math.ceil(w / gap)
      const rows = Math.ceil(h / gap)
      const tmp = []
      for (let gy = 0; gy < rows; gy++) {
        for (let gx = 0; gx < cols; gx++) {
          // Coverage: average alpha over a 3×3 sample of the cell.
          let sum = 0
          for (let sy = 0; sy < 3; sy++) {
            for (let sx = 0; sx < 3; sx++) {
              const x = Math.min(w - 1, Math.floor(gx * gap + ((sx + 0.5) * gap) / 3))
              const y = Math.min(h - 1, Math.floor(gy * gap + ((sy + 0.5) * gap) / 3))
              sum += img[(y * w + x) * 4 + 3]
            }
          }
          const cov = sum / (9 * 255)
          if (cov < 0.06) continue
          const hx = gx * gap + gap / 2
          const hy = gy * gap + gap / 2
          tmp.push(hx, hy, 0, 0, hx, hy, hwfRadius(cov, gap))
        }
      }
      dots = new Float32Array(tmp)
      count = tmp.length / 7

      // A fixed tile of print grain, drawn once and laid over every frame.
      grainTile = document.createElement("canvas")
      grainTile.width = 256
      grainTile.height = 256
      const g = grainTile.getContext("2d")
      if (g) {
        const id = g.createImageData(256, 256)
        for (let i = 0; i < id.data.length; i += 4) {
          const v = Math.random() * 255
          id.data[i] = id.data[i + 1] = id.data[i + 2] = v
          id.data[i + 3] = Math.random() < 0.5 ? 0 : 255
        }
        g.putImageData(id, 0, 0)
      }
      awake = true
    }

    const draw = (now: number) => {
      const o = opts.current
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.clearRect(0, 0, w, h)

      const r = o.interactive && !reduced ? Math.max(0, o.radius) : 0
      const ringAge = ring.t < 0 ? 1e9 : now - ring.t
      const ringR = ringAge * 0.9
      let moving = false
      for (let i = 0; i < count; i++) {
        const j = i * 7
        let x = dots[j]
        let y = dots[j + 1]
        let vx = dots[j + 2]
        let vy = dots[j + 3]
        const hx = dots[j + 4]
        const hy = dots[j + 5]
        if (!reduced) {
          if (ringAge < 900) {
            const dx = hx - ring.x
            const dy = hy - ring.y
            const d = Math.sqrt(dx * dx + dy * dy) + 0.001
            const band = 1 - Math.min(1, Math.abs(d - ringR) / 26)
            if (band > 0) {
              const f = band * 3.2 * (1 - ringAge / 900)
              vx += (dx / d) * f
              vy += (dy / d) * f
            }
          }
          const s = hwfStep(x, y, vx, vy, hx, hy, px, py, r)
          x = s[0]
          y = s[1]
          vx = s[2]
          vy = s[3]
          if (Math.abs(vx) + Math.abs(vy) > 0.02 || Math.abs(x - hx) + Math.abs(y - hy) > 0.05) moving = true
          else {
            x = hx
            y = hy
            vx = 0
            vy = 0
          }
          dots[j] = x
          dots[j + 1] = y
          dots[j + 2] = vx
          dots[j + 3] = vy
        }
        const k = hwfWarmth(x, y, hx, hy, 28)
        ctx.fillStyle =
          k > 0.02
            ? "rgb(" +
              Math.round(ink[0] + (warm[0] - ink[0]) * k) + "," +
              Math.round(ink[1] + (warm[1] - ink[1]) * k) + "," +
              Math.round(ink[2] + (warm[2] - ink[2]) * k) + ")"
            : o.colors.ink
        ctx.beginPath()
        ctx.arc(x, y, dots[j + 6], 0, 6.2832)
        ctx.fill()
      }

      if (grainTile && o.grain > 0) {
        ctx.globalAlpha = Math.min(1, o.grain) * 0.09
        ctx.globalCompositeOperation = "overlay"
        const pattern = ctx.createPattern(grainTile, "repeat")
        if (pattern) {
          ctx.fillStyle = pattern
          ctx.fillRect(0, 0, w, h)
        }
        ctx.globalAlpha = 1
        ctx.globalCompositeOperation = "source-over"
      }
      // Sleep once everything is home and nothing is pushing.
      awake = moving || ringAge < 900 || px > -1e4
    }

    const loop = (now: number) => {
      raf = 0
      if (!visible) return
      draw(now)
      if (awake) raf = requestAnimationFrame(loop)
    }
    const wake = () => {
      awake = true
      if (!raf && visible) raf = requestAnimationFrame(loop)
    }

    const toLocal = (e: PointerEv) => {
      const b = canvas.getBoundingClientRect()
      return [e.clientX - b.left, e.clientY - b.top]
    }
    const onMove = (e: PointerEv) => {
      if (!opts.current.interactive) return
      const p = toLocal(e)
      const insideWordmark = p[0] >= 0 && p[0] <= w && p[1] >= 0 && p[1] <= h
      px = insideWordmark ? p[0] : -1e5
      py = insideWordmark ? p[1] : -1e5
      wake()
    }
    const onLeave = () => {
      px = -1e5
      py = -1e5
      wake()
    }
    const onDown = (e: PointerEv) => {
      if (!opts.current.interactive || reduced) return
      if ((e.target as HTMLElement).closest("a,button")) return
      const p = toLocal(e)
      if (p[0] < 0 || p[0] > w || p[1] < 0 || p[1] > h) return
      ring = { x: p[0], y: p[1], t: performance.now() }
      wake()
    }

    layout()
    draw(performance.now())
    root.classList.toggle("hwf-canvas-ready", hasMask)
    wake()

    root.addEventListener("pointermove", onMove)
    root.addEventListener("pointerleave", onLeave)
    root.addEventListener("pointerdown", onDown)
    const onResize = () => {
      layout()
      root.classList.toggle("hwf-canvas-ready", hasMask)
      wake()
    }
    const ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(onResize) : null
    if (ro) ro.observe(root)
    else window.addEventListener("resize", onResize)
    const io = typeof IntersectionObserver !== "undefined" ? new IntersectionObserver((entries) => {
      visible = entries[0] ? entries[0].isIntersecting : true
      if (visible) wake()
    }) : null
    io?.observe(root)
    // A web font that lands late re-sets the word in its real face.
    let alive = true
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        if (!alive) return
        onResize()
      })
    }

    return () => {
      alive = false
      cancelAnimationFrame(raf)
      ro?.disconnect()
      io?.disconnect()
      window.removeEventListener("resize", onResize)
      root.classList.remove("hwf-canvas-ready")
      root.removeEventListener("pointermove", onMove)
      root.removeEventListener("pointerleave", onLeave)
      root.removeEventListener("pointerdown", onDown)
    }
  }, [wordmark, dotGap, radius, crop, grain, interactive, fontFamily, fontWeight, background, inkColor, warmColor])

  const toTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  return (
    <footer
      ref={rootRef}
      className={"hwf-root " + className}
      data-preset={preset}
      style={
        {
          minHeight: height === "auto" ? "420px" : height,
          "--hwf-bg": colors.background,
          "--hwf-ink": colors.ink,
          "--hwf-mono": monoFamily,
          "--hwf-cols": columns.length,
        } as React.CSSProperties
      }
    >
      <style>{HWF_CSS}</style>
      <canvas ref={canvasRef} className="hwf-canvas" aria-hidden="true" />
      <span className="hwf-wordmark-fallback" aria-hidden="true">
        {wordmark.split(/\s+/).map((part, index) => <span key={`${part}-${index}`}>{part}{index < wordmark.split(/\s+/).length - 1 ? " " : ""}</span>)}
      </span>
      <span className="hwf-sr">{wordmark}</span>
      <div className="hwf-top">
        <div className="hwf-brand">
          {logoNode ? (
            logoNode
          ) : (
            <>
              <strong>{label}</strong>
              <span>{meta}</span>
            </>
          )}
        </div>
        {columns.map((col) => (
          <nav className="hwf-col" key={col.title} aria-label={col.title}>
            <h3>{col.title}</h3>
            <ul>
              {col.links.map((l) => (
                <li key={l.label}>
                  <a href={l.href || "#"}>{l.label}</a>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
      {middleContent ? (
        <div className="hwf-middle">{middleContent}</div>
      ) : null}
      <div className="hwf-rule">
        {policies && policies.length > 0 ? (
          <div className="hwf-policies">
            {policies.map((p) => (
              <a key={p.label} href={p.href || "#"} className="hwf-policy-link">
                {p.label}
              </a>
            ))}
          </div>
        ) : <div />}
        {backToTop ? (
          <button type="button" className="hwf-up" onClick={toTop}>
            Back to top ↑
          </button>
        ) : null}
      </div>
    </footer>
  )
}

type PointerEv = PointerEvent
