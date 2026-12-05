"use client"

import { useEffect, useRef } from "react"

/**
 * Nepal's flag waving in the wind, rendered with WebGL (no pole: just the cloth).
 *
 * The flag is drawn once into a texture (crimson double pennant, blue border, white moon and sun, plus a faint
 * woven-cloth grain), then mapped onto a finely divided mesh. Several travelling waves and diagonal wrinkles displace
 * the mesh, growing from the hoist edge to the fly, and every point is lit from its surface normal with soft shading in
 * the troughs and a satin sheen on the crests. Respects prefers-reduced-motion (still pose) and pauses off screen.
 */

// Official colours
const CRIMSON = "#DC143C"
const BLUE = "#003893"

/** Flag height / width ratio (the flag is taller than it is wide). */
const FLAG_RATIO = 1.219

// ---------------------------------------------------------------------------------------------------------------
// Flag artwork (2D canvas), used as the cloth texture
// ---------------------------------------------------------------------------------------------------------------

type Pt = [number, number]

/** Offsets a simple polygon inwards by `d`, keeping mitred corners (works with the pennant's one reflex corner). */
function insetPolygon(points: Pt[], d: number): Pt[] {
  const n = points.length
  let area = 0
  for (let i = 0; i < n; i++) {
    const [x1, y1] = points[i]
    const [x2, y2] = points[(i + 1) % n]
    area += x1 * y2 - x2 * y1
  }
  const sign = area > 0 ? 1 : -1
  const lines = points.map((p, i) => {
    const q = points[(i + 1) % n]
    const dx = q[0] - p[0]
    const dy = q[1] - p[1]
    const len = Math.hypot(dx, dy)
    return { p: [p[0] + (-dy / len) * sign * d, p[1] + (dx / len) * sign * d] as Pt, dir: [dx, dy] as Pt }
  })
  return lines.map((line, i) => {
    const prev = lines[(i - 1 + n) % n]
    const [x1, y1] = prev.p
    const [dx1, dy1] = prev.dir
    const [x2, y2] = line.p
    const [dx2, dy2] = line.dir
    const t = ((x2 - x1) * dy2 - (y2 - y1) * dx2) / (dx1 * dy2 - dy1 * dx2)
    return [x1 + dx1 * t, y1 + dy1 * t] as Pt
  })
}

function tracePolygon(ctx: CanvasRenderingContext2D, pts: Pt[]) {
  ctx.beginPath()
  pts.forEach(([x, y], i) => (i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y)))
  ctx.closePath()
}

/** Triangular rays between two radii, evenly spread over an arc. */
function drawRays(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  inner: number,
  outer: number,
  count: number,
  start: number,
  span: number,
  halfWidth: number,
) {
  for (let i = 0; i < count; i++) {
    const a = count === 1 ? start : start + (i * span) / (count - 1)
    ctx.beginPath()
    ctx.moveTo(cx + Math.cos(a - halfWidth) * inner, cy + Math.sin(a - halfWidth) * inner)
    ctx.lineTo(cx + Math.cos(a) * outer, cy + Math.sin(a) * outer)
    ctx.lineTo(cx + Math.cos(a + halfWidth) * inner, cy + Math.sin(a + halfWidth) * inner)
    ctx.closePath()
    ctx.fill()
  }
}

/** Draws Nepal's flag into a W x H canvas, transparent outside the pennants. */
function drawNepalFlag(ctx: CanvasRenderingContext2D, W: number, H: number) {
  const notchY = 0.46 * H
  const pennant: Pt[] = [
    [0, 0],
    [W, notchY],
    [0.3 * W, notchY],
    [W, H],
    [0, H],
  ]
  ctx.clearRect(0, 0, W, H)

  // Blue border, then the crimson field inset inside it
  ctx.fillStyle = BLUE
  tracePolygon(ctx, pennant)
  ctx.fill()
  ctx.fillStyle = CRIMSON
  tracePolygon(ctx, insetPolygon(pennant, 0.036 * W))
  ctx.fill()

  // MOON (upper pennant), as on the national flag: a crescent with sharp horns turned upwards, cupping a
  // half disc whose eight rays fan out above it.
  const R = 0.11 * W
  const mx = 0.25 * W
  const my = 0.4 * W
  ctx.fillStyle = "#ffffff"
  ctx.beginPath()
  ctx.arc(mx, my, R, 0, Math.PI * 2)
  ctx.fill()
  // Cutting a slightly smaller circle from higher up leaves a crescent whose horns meet at the face's baseline
  ctx.fillStyle = CRIMSON
  ctx.beginPath()
  ctx.arc(mx, my - 0.32 * R, 0.95 * R, 0, Math.PI * 2)
  ctx.fill()
  // Half disc (flat side down), level with the horn tips
  const faceY = my - 0.31 * R
  ctx.fillStyle = "#ffffff"
  ctx.beginPath()
  ctx.arc(mx, faceY, 0.42 * R, Math.PI, Math.PI * 2)
  ctx.closePath()
  ctx.fill()
  // Eight rays fanned across the upper half, clear of the horns
  drawRays(ctx, mx, faceY, 0.46 * R, 0.95 * R, 8, Math.PI + 0.2, Math.PI - 0.4, 0.14)

  // SUN (lower pennant): a disc with twelve rays
  const sx = 0.25 * W
  const sy = 0.775 * H
  ctx.beginPath()
  ctx.arc(sx, sy, 0.1 * W, 0, Math.PI * 2)
  ctx.fill()
  drawRays(ctx, sx, sy, 0.096 * W, 0.165 * W, 12, 0, (Math.PI * 2 * 11) / 12, 0.2)

  // Woven cloth: a faint grid of threads, only over the flag itself
  ctx.save()
  ctx.globalCompositeOperation = "source-atop"
  ctx.globalAlpha = 0.022
  ctx.fillStyle = "#000000"
  for (let y = 0; y < H; y += 3) ctx.fillRect(0, y, W, 1)
  for (let x = 0; x < W; x += 3) ctx.fillRect(x, 0, 1, H)
  ctx.restore()
}

// ---------------------------------------------------------------------------------------------------------------
// WebGL
// ---------------------------------------------------------------------------------------------------------------

const VERTEX = `
attribute vec2 aUV;
uniform float uTime;
uniform float uAmp;
uniform vec2 uScale;        // world units -> clip space
uniform vec2 uCenter;       // world point at the middle of the canvas
uniform vec2 uFlagSize;     // width, height of the flag in world units
varying vec2 vUV;
varying vec3 vNormal;
varying float vDepth;       // -1 (deep trough) .. 1 (crest), for soft shading

float wave(vec2 uv) {
  float u = uv.x;
  float v = uv.y;
  // A little movement even at the hoist edge, growing towards the fly
  float a = uAmp * (0.1 + 0.9 * pow(u, 1.1));
  float p = u * 7.5 - uTime * 3.2;
  float w = 0.58 * sin(p)
          + 0.24 * sin(p * 2.1 + v * 2.6 + 1.3)
          + 0.12 * sin(p * 0.5 + uTime * 0.8 + v * 3.2);
  // Fine diagonal wrinkles that run across the cloth
  w += 0.1 * u * sin(u * 16.0 + v * 9.0 - uTime * 4.6);
  return a * w;
}

void main() {
  vUV = aUV;
  float z = wave(aUV);
  vDepth = clamp(z / (uAmp + 0.0001), -1.0, 1.0);
  // The cloth draws in slightly as it ripples, and hangs a touch at the fly end
  float droop = 0.018 * aUV.x * aUV.x * (0.6 + 0.4 * sin(uTime * 0.9));
  vec3 pos = vec3(aUV.x * uFlagSize.x - abs(z) * 0.2, -aUV.y * uFlagSize.y - droop, z);
  float e = 0.003;
  float dzu = (wave(aUV + vec2(e, 0.0)) - z) / (e * uFlagSize.x);
  float dzv = (wave(aUV + vec2(0.0, e)) - z) / (e * uFlagSize.y);
  vNormal = normalize(vec3(-dzu, dzv, 1.0));
  vec2 clip = (pos.xy - uCenter) * uScale;
  // Gentle perspective: cloth nearer the viewer appears slightly larger
  gl_Position = vec4(clip, 0.0, 1.0 - pos.z * 0.55);
}
`

const FRAGMENT = `
precision mediump float;
uniform sampler2D uTex;
varying vec2 vUV;
varying vec3 vNormal;
varying float vDepth;

void main() {
  vec4 c = texture2D(uTex, vUV);
  if (c.a < 0.01) discard;
  vec3 n = normalize(vNormal);
  vec3 L = normalize(vec3(-0.45, 0.55, 0.9));
  float diffuse = max(dot(n, L), 0.0);
  vec3 H = normalize(L + vec3(0.0, 0.0, 1.0));
  float sheen = pow(max(dot(n, H), 0.0), 32.0);
  // Troughs sit in soft shadow, crests catch a little more light
  float cavity = mix(0.84, 1.04, smoothstep(-1.0, 1.0, vDepth));
  vec3 col = c.rgb * (0.32 + 0.78 * diffuse) * cavity + vec3(sheen * 0.18);
  gl_FragColor = vec4(col * c.a, c.a);
}
`

function compile(gl: WebGLRenderingContext, type: number, source: string) {
  const shader = gl.createShader(type)!
  gl.shaderSource(shader, source)
  gl.compileShader(shader)
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    throw new Error(gl.getShaderInfoLog(shader) ?? "shader compile failed")
  }
  return shader
}

export function NepalFlag({ className }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const texCanvas = document.createElement("canvas")
    texCanvas.width = 1024
    texCanvas.height = Math.round(1024 * FLAG_RATIO)
    const texCtx = texCanvas.getContext("2d")
    if (!texCtx) return
    drawNepalFlag(texCtx, texCanvas.width, texCanvas.height)

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    const gl = canvas.getContext("webgl", { antialias: true, premultipliedAlpha: true, alpha: true })

    // No WebGL: show the flag artwork still, so the hero is never empty
    if (!gl) {
      const ctx = canvas.getContext("2d")
      if (!ctx) return
      canvas.width = canvas.clientWidth
      canvas.height = canvas.clientHeight
      const h = canvas.height * 0.86
      const w = h / FLAG_RATIO
      ctx.drawImage(texCanvas, (canvas.width - w) / 2, (canvas.height - h) / 2, w, h)
      return
    }

    let program: WebGLProgram
    try {
      program = gl.createProgram()!
      gl.attachShader(program, compile(gl, gl.VERTEX_SHADER, VERTEX))
      gl.attachShader(program, compile(gl, gl.FRAGMENT_SHADER, FRAGMENT))
      gl.linkProgram(program)
      if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(program) ?? "link failed")
    } catch (error) {
      console.error("NepalFlag: WebGL setup failed", error)
      return
    }
    gl.useProgram(program)

    // Cloth mesh: a fine grid of UV points, triangulated
    const COLS = 100
    const ROWS = 80
    const uvs = new Float32Array((COLS + 1) * (ROWS + 1) * 2)
    let k = 0
    for (let r = 0; r <= ROWS; r++) {
      for (let c = 0; c <= COLS; c++) {
        uvs[k++] = c / COLS
        uvs[k++] = r / ROWS
      }
    }
    const indices = new Uint16Array(COLS * ROWS * 6)
    k = 0
    for (let r = 0; r < ROWS; r++) {
      for (let c = 0; c < COLS; c++) {
        const i = r * (COLS + 1) + c
        indices.set([i, i + 1, i + COLS + 1, i + 1, i + COLS + 2, i + COLS + 1], k)
        k += 6
      }
    }
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer())
    gl.bufferData(gl.ARRAY_BUFFER, uvs, gl.STATIC_DRAW)
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer())
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, indices, gl.STATIC_DRAW)
    const aUV = gl.getAttribLocation(program, "aUV")
    gl.enableVertexAttribArray(aUV)
    gl.vertexAttribPointer(aUV, 2, gl.FLOAT, false, 0, 0)

    gl.bindTexture(gl.TEXTURE_2D, gl.createTexture())
    gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false)
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, texCanvas)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE)

    const u = {
      time: gl.getUniformLocation(program, "uTime"),
      amp: gl.getUniformLocation(program, "uAmp"),
      scale: gl.getUniformLocation(program, "uScale"),
      center: gl.getUniformLocation(program, "uCenter"),
      flagSize: gl.getUniformLocation(program, "uFlagSize"),
    }

    gl.enable(gl.BLEND)
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA)

    // World layout: flag 1 unit tall, hoist edge at x = 0, top at y = 0, centred in the canvas with room to wave
    const flagH = 1
    const flagW = flagH / FLAG_RATIO
    const viewH = 1.2

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.max(1, Math.round(canvas.clientWidth * dpr))
      canvas.height = Math.max(1, Math.round(canvas.clientHeight * dpr))
      gl.viewport(0, 0, canvas.width, canvas.height)
    }

    const draw = (time: number) => {
      const aspect = canvas.width / canvas.height
      const viewW = viewH * aspect
      gl.clearColor(0, 0, 0, 0)
      gl.clear(gl.COLOR_BUFFER_BIT)
      gl.uniform2f(u.scale, 2 / viewW, 2 / viewH)
      gl.uniform2f(u.center, flagW / 2 - 0.02, -flagH / 2)
      gl.uniform2f(u.flagSize, flagW, flagH)
      gl.uniform1f(u.time, time)
      gl.uniform1f(u.amp, reduceMotion ? 0.05 : 0.11)
      gl.drawElements(gl.TRIANGLES, indices.length, gl.UNSIGNED_SHORT, 0)
    }

    // Reduced motion: one still pose, redrawn on resize
    if (reduceMotion) {
      const redraw = () => {
        resize()
        draw(1.2)
      }
      redraw()
      const observer = new ResizeObserver(redraw)
      observer.observe(canvas)
      return () => observer.disconnect()
    }

    resize()
    const resizeObserver = new ResizeObserver(resize)
    resizeObserver.observe(canvas)

    // Animate only while the flag is on screen
    let frame = 0
    let running = false
    const start = performance.now()
    const loop = (now: number) => {
      draw((now - start) / 1000)
      frame = requestAnimationFrame(loop)
    }
    const visibility = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting === running) return
      running = entry.isIntersecting
      if (running) frame = requestAnimationFrame(loop)
      else cancelAnimationFrame(frame)
    })
    visibility.observe(canvas)

    return () => {
      cancelAnimationFrame(frame)
      visibility.disconnect()
      resizeObserver.disconnect()
    }
  }, [])

  return (
    <div role="img" aria-label="The flag of Nepal waving in the wind" className={className}>
      {/* Soft shadow under the cloth gives it depth against the page */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="block h-full w-full [filter:drop-shadow(0_24px_28px_rgb(11_31_75/0.22))]"
      />
    </div>
  )
}
