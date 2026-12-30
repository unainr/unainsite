"use client"

import { useEffect, useRef } from "react"
import type { ReactNode } from "react"

// #region smoke
export const WORD = "UNAIN"

export function clamp(v: number, lo: number, hi: number) {
  return Math.min(hi, Math.max(lo, v))
}

// Time based exponential damping: the same feel at 30 and 144 fps.
export function damp(cur: number, target: number, dt: number, tau: number) {
  const d = Math.min(dt, 0.1)
  return target + (cur - target) * Math.exp(-d / tau)
}

// adjust these two to resize the smoke
const SMOKE_HEIGHT = 0.15 // smoke area height
const WORD_WIDTH = 0.46 // width of the word

export function stageHeight(w: number) {
  return Math.round(Math.max(140, w * SMOKE_HEIGHT))
}

export function wordLayout(w: number, h: number, measured100: number) {
  const fs = (w * WORD_WIDTH * 100) / measured100
  return { fs, x: w / 2, base: h - w * 0.02 }
}
// Pointer wind is capped at this many stage heights per second.
export const WIND_CAP = 4

// Simulation grids: velocity 128 cells tall, smoke up to 420 pixels tall,
// both with the stage's aspect.
export function grids(w: number, h: number) {
  const asp = w / h
  const vh = 128
  const dh = Math.min(420, Math.max(160, Math.round(h)))
  return { vw: Math.max(8, Math.round(vh * asp)), vh, dw: Math.max(8, Math.round(dh * asp)), dh }
}
// #endregion

export type SmokeWindFooterProps = {
  children?: ReactNode
  className?: string
}

const VERT =
  "precision highp float;attribute vec2 p;uniform vec2 px;varying vec2 v,vL,vR,vT,vB;" +
  "void main(){v=p*.5+.5;vL=v-vec2(px.x,0.);vR=v+vec2(px.x,0.);vT=v+vec2(0.,px.y);vB=v-vec2(0.,px.y);gl_Position=vec4(p,0.,1.);}"
const HEAD = "precision highp float;precision highp sampler2D;varying vec2 v,vL,vR,vT,vB;\n"
const NOISE =
  "float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}\n" +
  "float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1.,0.)),f.x),mix(h(i+vec2(0.,1.)),h(i+vec2(1.,1.)),f.x),f.y);}\n" +
  "float fbm(vec2 p){float a=.5,s=0.;for(int i=0;i<4;i++){s+=a*n(p);p=p*2.03+vec2(1.7,9.2);a*=.5;}return s;}\n"

// A small stable-fluids solver. Velocity is in grid cells per second.
const SH: Record<string, string> = {
  // curl of the velocity field
  curl:
    HEAD +
    "uniform sampler2D u;void main(){float L=texture2D(u,vL).y,R=texture2D(u,vR).y,T=texture2D(u,vT).x,B=texture2D(u,vB).x;" +
    "gl_FragColor=vec4(.5*(R-L-T+B),0.,0.,1.);}",
  // vorticity confinement: feeds the small swirls back so the smoke keeps curling
  vort:
    HEAD +
    "uniform sampler2D u,c;uniform float k,dt;void main(){" +
    "float L=texture2D(c,vL).x,R=texture2D(c,vR).x,T=texture2D(c,vT).x,B=texture2D(c,vB).x,C=texture2D(c,v).x;" +
    "vec2 f=.5*vec2(abs(T)-abs(B),abs(R)-abs(L));f/=length(f)+1e-4;f*=k*C;f.y*=-1.;" +
    "vec2 w=texture2D(u,v).xy+f*dt;gl_FragColor=vec4(clamp(w,-1000.,1000.),0.,1.);}",
  // buoyancy, a restless shimmer at the letter edges, calm inside them, and the pointer's wind
  force:
    HEAD +
    NOISE +
    "uniform sampler2D u,d,m;uniform float dt,t,asp,buoy,rad;uniform vec2 a,b,force;void main(){" +
    "vec2 w=texture2D(u,v).xy;float den=texture2D(d,v).r;float mk=texture2D(m,v).r;vec2 q=vec2(v.x*asp,v.y);" +
    "w.y+=den*(1.-mk)*buoy*dt;" +
    "vec2 nz=vec2(fbm(q*5.+vec2(t*.4,0.))-.5,fbm(q*5.+vec2(5.,t*.4))-.5);" +
    "w+=nz*mk*(1.-mk)*4.*380.*dt+vec2(0.,mk*(1.-mk)*4.*260.*dt);" +
    "w*=exp(-dt*2.5*smoothstep(.5,1.,mk));" +
    "vec2 pa=(v-a)*vec2(asp,1.),ba=(b-a)*vec2(asp,1.);" +
    "float s=clamp(dot(pa,ba)/max(dot(ba,ba),1e-6),0.,1.);float e=length(pa-ba*s);" +
    "w+=force*exp(-e*e/(rad*rad));" +
    "gl_FragColor=vec4(w,0.,1.);}",
  div:
    HEAD +
    "uniform sampler2D u;void main(){float L=texture2D(u,vL).x,R=texture2D(u,vR).x,T=texture2D(u,vT).y,B=texture2D(u,vB).y;" +
    "vec2 C=texture2D(u,v).xy;if(vL.x<0.)L=-C.x;if(vR.x>1.)R=-C.x;if(vT.y>1.)T=-C.y;if(vB.y<0.)B=-C.y;" +
    "gl_FragColor=vec4(.5*(R-L+T-B),0.,0.,1.);}",
  clr: HEAD + "uniform sampler2D p;uniform float k;void main(){gl_FragColor=k*texture2D(p,v);}",
  pres:
    HEAD +
    "uniform sampler2D p,dv;void main(){float L=texture2D(p,vL).x,R=texture2D(p,vR).x,T=texture2D(p,vT).x,B=texture2D(p,vB).x;" +
    "gl_FragColor=vec4((L+R+B+T-texture2D(dv,v).x)*.25,0.,0.,1.);}",
  grad:
    HEAD +
    "uniform sampler2D p,u;void main(){float L=texture2D(p,vL).x,R=texture2D(p,vR).x,T=texture2D(p,vT).x,B=texture2D(p,vB).x;" +
    "gl_FragColor=vec4(texture2D(u,v).xy-vec2(R-L,T-B),0.,1.);}",
  adv:
    HEAD +
    "uniform sampler2D u,s;uniform vec2 vpx;uniform float dt,diss;void main(){" +
    "vec2 c=v-dt*texture2D(u,v).xy*vpx;gl_FragColor=texture2D(s,c)/(1.+diss*dt);}",
  // the letters keep feeding smoke, so the word re-forms after a gust
  src:
    HEAD +
    NOISE +
    "uniform sampler2D d,m;uniform float t,asp,feed,inn;void main(){" +
    "vec2 q=vec2(v.x*asp,v.y);float den=texture2D(d,v).r;float mk=texture2D(m,v).r;" +
    "float b0=fbm(q*5.+vec2(t*.05,-t*.2));float target=mk*(.35+.9*b0*b0)*inn;" +
    "gl_FragColor=vec4(mix(den,max(den,target),feed),0.,0.,1.);}",
  // density to light, shaded by its own gradient so the smoke has volume
  show:
    HEAD +
    "uniform sampler2D d;uniform vec2 dpx;uniform vec3 bg;void main(){" +
    "float D=texture2D(d,v).r;" +
    "float dx=texture2D(d,v+vec2(dpx.x,0.)).r-texture2D(d,v-vec2(dpx.x,0.)).r;" +
    "float dy=texture2D(d,v+vec2(0.,dpx.y)).r-texture2D(d,v-vec2(0.,dpx.y)).r;" +
    "vec3 nrm=normalize(vec3(-dx,-dy,.12));float lit=clamp(dot(nrm,normalize(vec3(-.3,.6,.75)))*.25+.8,.62,1.08);" +
    "float a=1.-exp(-D*2.6);vec3 tint=mix(vec3(.231,.51,.965),vec3(.024,.714,.831),v.x);gl_FragColor=vec4(mix(bg,tint*mix(1.,lit,.7),a),1.);}",
}

export default function SmokeWindFooter({ children, className }: SmokeWindFooterProps) {
  const stageRef = useRef(null as HTMLDivElement | null)
  const canvasRef = useRef(null as HTMLCanvasElement | null)

  useEffect(() => {
    const stage = stageRef.current
    const canvas = canvasRef.current
    if (!stage || !canvas) return
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    const mask2d = document.createElement("canvas")
    const mctx = mask2d.getContext("2d")
    if (!mctx) return

    // half-float render targets: WebGL 2, or WebGL 1 with the half-float extension
    type GL = WebGLRenderingContext
    const opts = { antialias: false, alpha: false, depth: false, stencil: false }
    let gl = canvas.getContext("webgl2", opts) as GL | null
    let internal = 0
    let ftype = 0
    let filter = 0
    if (gl) {
      const g2 = gl as unknown as WebGL2RenderingContext
      if (g2.getExtension("EXT_color_buffer_float") || g2.getExtension("EXT_color_buffer_half_float")) {
        internal = g2.RGBA16F
        ftype = g2.HALF_FLOAT
        filter = g2.LINEAR
      } else gl = null
    }
    if (!gl) {
      const g1 = canvas.getContext("webgl", opts) as GL | null
      const hf = g1 && (g1.getExtension("OES_texture_half_float") as { HALF_FLOAT_OES: number } | null)
      if (g1 && hf) {
        gl = g1
        internal = g1.RGBA
        ftype = hf.HALF_FLOAT_OES
        filter = g1.getExtension("OES_texture_half_float_linear") ? g1.LINEAR : g1.NEAREST
      }
    }

    let W = 0
    let H = 0
    let raf = 0
    let visible = false
    let last = 0
    let time = 0
    let inn = 0
    let seen = false
    let hasPrev = false
    let prevX = 0
    let prevY = 0
    let prevT = 0
    let pending = false
    let sa = [0, 0]
    let sb = [0, 0]
    let sf = [0, 0]

    const FONT = '900 100px "Arial Black", "Helvetica Neue", Impact, Arial, sans-serif'
    function bake(tw: number, th: number) {
      mask2d.width = tw
      mask2d.height = th
      const c = mctx as CanvasRenderingContext2D
      const s = tw / W
      c.setTransform(s, 0, 0, s, 0, 0)
      c.fillStyle = "#000"
      c.fillRect(0, 0, W, H)
      c.font = FONT
      const L = wordLayout(W, H, c.measureText(WORD).width)
      c.font = FONT.replace("100px", L.fs.toFixed(1) + "px")
      c.textAlign = "center"
      c.textBaseline = "alphabetic"
      c.fillStyle = "#fff"
      c.shadowColor = "#fff"
      c.shadowBlur = L.fs * 0.05 * s
      c.fillText(WORD, L.x, L.base)
    }

    type Prog = { p: WebGLProgram; a: number; u: (k: string) => WebGLUniformLocation | null }
    type FBO = { t: WebGLTexture; f: WebGLFramebuffer; w: number; h: number }
    type Pair = { r: FBO; w: FBO; swap: () => void }
    const progs: Record<string, Prog> = {}
    let ok = false
    let maskTex: WebGLTexture | null = null
    let vel: Pair | null = null
    let dye: Pair | null = null
    let prs: Pair | null = null
    let curlF: FBO | null = null
    let divF: FBO | null = null
    const made: FBO[] = []

    if (gl) {
      const g = gl
      const mk = (type: number, src: string) => {
        const s = g.createShader(type) as WebGLShader
        g.shaderSource(s, src)
        g.compileShader(s)
        return s
      }
      ok = true
      for (const k of Object.keys(SH)) {
        const p = g.createProgram() as WebGLProgram
        g.attachShader(p, mk(g.VERTEX_SHADER, VERT))
        g.attachShader(p, mk(g.FRAGMENT_SHADER, SH[k]))
        g.linkProgram(p)
        if (!g.getProgramParameter(p, g.LINK_STATUS)) {
          ok = false
          break
        }
        const cache: Record<string, WebGLUniformLocation | null> = {}
        progs[k] = { p, a: g.getAttribLocation(p, "p"), u: (n) => (n in cache ? cache[n] : (cache[n] = g.getUniformLocation(p, n))) }
      }
      if (ok) {
        g.bindBuffer(g.ARRAY_BUFFER, g.createBuffer())
        g.bufferData(g.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), g.STATIC_DRAW)
        maskTex = g.createTexture()
      }
    }

    function fbo(w: number, h: number): FBO {
      const g = gl as GL
      const t = g.createTexture() as WebGLTexture
      g.bindTexture(g.TEXTURE_2D, t)
      g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MIN_FILTER, filter)
      g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MAG_FILTER, filter)
      g.texParameteri(g.TEXTURE_2D, g.TEXTURE_WRAP_S, g.CLAMP_TO_EDGE)
      g.texParameteri(g.TEXTURE_2D, g.TEXTURE_WRAP_T, g.CLAMP_TO_EDGE)
      g.texImage2D(g.TEXTURE_2D, 0, internal, w, h, 0, g.RGBA, ftype, null)
      const f = g.createFramebuffer() as WebGLFramebuffer
      g.bindFramebuffer(g.FRAMEBUFFER, f)
      g.framebufferTexture2D(g.FRAMEBUFFER, g.COLOR_ATTACHMENT0, g.TEXTURE_2D, t, 0)
      if (g.checkFramebufferStatus(g.FRAMEBUFFER) !== g.FRAMEBUFFER_COMPLETE) ok = false
      g.viewport(0, 0, w, h)
      g.clearColor(0, 0, 0, 1)
      g.clear(g.COLOR_BUFFER_BIT)
      const o = { t, f, w, h }
      made.push(o)
      return o
    }
    function pair(w: number, h: number): Pair {
      const o: Pair = { r: fbo(w, h), w: fbo(w, h), swap: () => ([o.r, o.w] = [o.w, o.r]) }
      return o
    }
    function drop() {
      const g = gl as GL
      for (const o of made.splice(0)) {
        g.deleteTexture(o.t)
        g.deleteFramebuffer(o.f)
      }
    }

    function run(name: string, out: FBO | null, w: number, h: number, tex: Record<string, WebGLTexture>, num: Record<string, number | number[]>) {
      const g = gl as GL
      const pr = progs[name]
      g.bindFramebuffer(g.FRAMEBUFFER, out ? out.f : null)
      g.viewport(0, 0, w, h)
      g.useProgram(pr.p)
      g.enableVertexAttribArray(pr.a)
      g.vertexAttribPointer(pr.a, 2, g.FLOAT, false, 0, 0)
      g.uniform2f(pr.u("px"), 1 / w, 1 / h)
      let i = 0
      for (const k in tex) {
        g.activeTexture(g.TEXTURE0 + i)
        g.bindTexture(g.TEXTURE_2D, tex[k])
        g.uniform1i(pr.u(k), i++)
      }
      for (const k in num) {
        const x = num[k]
        if (typeof x === "number") g.uniform1f(pr.u(k), x)
        else if (x.length === 2) g.uniform2f(pr.u(k), x[0], x[1])
        else g.uniform3f(pr.u(k), x[0], x[1], x[2])
      }
      g.drawArrays(g.TRIANGLE_STRIP, 0, 4)
    }

    function resize() {
      const rect = (stage as HTMLDivElement).getBoundingClientRect()
      W = Math.max(1, Math.round(rect.width))
      // never shorter than the stage height for this width; taller when the footer has slack
      ;(stage as HTMLDivElement).style.minHeight = stageHeight(W) + "px"
      H = Math.max(stageHeight(W), Math.round(rect.height))
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5)
      const cv = canvas as HTMLCanvasElement
      cv.width = Math.round(W * dpr)
      cv.height = Math.round(H * dpr)
      cv.style.width = W + "px"
      cv.style.height = H + "px"
      const gs = grids(W, H)
      if (gl && ok && maskTex) {
        const g = gl
        bake(gs.dw, gs.dh)
        g.bindTexture(g.TEXTURE_2D, maskTex)
        g.pixelStorei(g.UNPACK_FLIP_Y_WEBGL, true)
        g.texImage2D(g.TEXTURE_2D, 0, g.RGBA, g.RGBA, g.UNSIGNED_BYTE, mask2d)
        g.pixelStorei(g.UNPACK_FLIP_Y_WEBGL, false)
        g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MIN_FILTER, g.LINEAR)
        g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MAG_FILTER, g.LINEAR)
        g.texParameteri(g.TEXTURE_2D, g.TEXTURE_WRAP_S, g.CLAMP_TO_EDGE)
        g.texParameteri(g.TEXTURE_2D, g.TEXTURE_WRAP_T, g.CLAMP_TO_EDGE)
        drop()
        vel = pair(gs.vw, gs.vh)
        prs = pair(gs.vw, gs.vh)
        dye = pair(gs.dw, gs.dh)
        curlF = fbo(gs.vw, gs.vh)
        divF = fbo(gs.vw, gs.vh)
        if (still) settle()
      } else bake(cv.width, cv.height)
      draw()
    }

    function step(dt: number) {
      if (!gl || !ok || !vel || !dye || !prs || !curlF || !divF || !maskTex) return
      const vw = vel.r.w
      const vh = vel.r.h
      const asp = vw / vh
      const f = pending ? sf : [0, 0]
      pending = false
      run("curl", curlF, vw, vh, { u: vel.r.t }, {})
      run("vort", vel.w, vw, vh, { u: vel.r.t, c: curlF.t }, { k: 9, dt })
      vel.swap()
      run("force", vel.w, vw, vh, { u: vel.r.t, d: dye.r.t, m: maskTex }, { dt, t: time, asp, buoy: 110, rad: 0.09, a: sa, b: sb, force: [f[0] * vw * 1.6, f[1] * vh * 1.6] })
      vel.swap()
      run("div", divF, vw, vh, { u: vel.r.t }, {})
      run("clr", prs.w, vw, vh, { p: prs.r.t }, { k: 0.8 })
      prs.swap()
      for (let i = 0; i < 20; i++) {
        run("pres", prs.w, vw, vh, { p: prs.r.t, dv: divF.t }, {})
        prs.swap()
      }
      run("grad", vel.w, vw, vh, { p: prs.r.t, u: vel.r.t }, {})
      vel.swap()
      run("adv", vel.w, vw, vh, { u: vel.r.t, s: vel.r.t }, { vpx: [1 / vw, 1 / vh], dt, diss: 0.35 })
      vel.swap()
      run("adv", dye.w, dye.r.w, dye.r.h, { u: vel.r.t, s: dye.r.t }, { vpx: [1 / vw, 1 / vh], dt, diss: 1.3 })
      dye.swap()
      run("src", dye.w, dye.r.w, dye.r.h, { d: dye.r.t, m: maskTex }, { t: time, asp, feed: 1 - Math.exp(-dt / 0.45), inn })
      dye.swap()
    }

    // reduced motion: let the smoke run for three seconds off screen, then hold it
    function settle() {
      inn = 1
      for (let i = 0; i < 180; i++) {
        time += 1 / 60
        step(1 / 60)
      }
    }

    function draw() {
      const cv = canvas as HTMLCanvasElement
      // follows the "dark" class on <html>
      const dark = document.documentElement.classList.contains("dark")
      if (gl && ok && dye) {
        run("show", null, cv.width, cv.height, { d: dye.r.t }, { dpx: [1 / dye.r.w, 1 / dye.r.h], bg: dark ? [10 / 255, 10 / 255, 11 / 255] : [1, 1, 1] })
        return
      }
      // no float textures: the lettering alone, soft and still
      const c = cv.getContext("2d")
      if (c) {
        c.fillStyle = dark ? "#0a0a0b" : "#ffffff"
        c.fillRect(0, 0, cv.width, cv.height)
        c.filter = "blur(" + Math.round(cv.width / 300) + "px)"
        c.globalAlpha = 0.85
        c.drawImage(mask2d, 0, 0, cv.width, cv.height)
        c.globalAlpha = 1
        c.filter = "none"
        c.globalCompositeOperation = dark ? "multiply" : "difference"
        c.fillStyle = dark ? "#3b82f6" : "#ffffff"
        c.fillRect(0, 0, cv.width, cv.height)
        c.globalCompositeOperation = "source-over"
      }
    }

    function frame(now: number) {
      raf = 0
      if (!visible) return
      const dt = last ? Math.min((now - last) / 1000, 1 / 40) : 1 / 60
      last = now
      time += dt
      inn = damp(inn, seen ? 1 : 0, dt, 0.9)
      step(dt)
      draw()
      raf = requestAnimationFrame(frame)
    }

    function start() {
      if (raf || still) return
      last = 0
      raf = requestAnimationFrame(frame)
    }

    function move(e: PointerEvent) {
      const r = (canvas as HTMLCanvasElement).getBoundingClientRect()
      const x = (e.clientX - r.left) / r.width
      const y = 1 - (e.clientY - r.top) / r.height
      const now = performance.now()
      if (hasPrev) {
        const dtm = Math.max((now - prevT) / 1000, 1 / 120)
        // pointer speed in stage widths / heights per second, capped
        let fx = (x - prevX) / dtm
        let fy = (y - prevY) / dtm
        const m = Math.hypot(fx * (r.width / r.height), fy)
        if (m > WIND_CAP) {
          fx *= WIND_CAP / m
          fy *= WIND_CAP / m
        }
        if (!pending) sa = [prevX, prevY]
        sb = [x, y]
        sf = [fx, fy]
        pending = true
      }
      prevX = x
      prevY = y
      prevT = now
      hasPrev = true
    }
    function leave() {
      hasPrev = false
    }

    const io = new IntersectionObserver(
      (es) => {
        for (const e of es) {
          visible = e.isIntersecting
          if (visible) {
            seen = true
            if (still) draw()
            else start()
          }
        }
      },
      { threshold: 0.15 },
    )
    io.observe(stage)
    const theme = new MutationObserver(draw)
    theme.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] })
    const ro = new ResizeObserver(resize)
    ro.observe(stage)
    resize()
    canvas.addEventListener("pointermove", move)
    canvas.addEventListener("pointerleave", leave)
    canvas.addEventListener("pointercancel", leave)
    return () => {
      io.disconnect()
      theme.disconnect()
      ro.disconnect()
      if (raf) cancelAnimationFrame(raf)
      canvas.removeEventListener("pointermove", move)
      canvas.removeEventListener("pointerleave", leave)
      canvas.removeEventListener("pointercancel", leave)
      if (gl && ok) drop()
    }
  }, [])

  return (
    <footer className={"sm-root" + (className ? " " + className : "")} aria-label="Site footer">
      <style>{CSS}</style>

      {children}

      <div className="sm-stage" ref={stageRef} role="img" aria-label="Unain, written in smoke">
        <canvas ref={canvasRef} className="sm-cv" style={{ maxWidth: "none" }} />
      </div>
    </footer>
  )
}

// The slack of a tall footer goes into the smoke's head room, so the word
// always sits on the bottom edge and nothing floats in empty space.
const CSS =
  ".sm-root{--sm-bg:#ffffff;--sm-ink:#0a0a0b}.dark .sm-root{--sm-bg:#0a0a0b;--sm-ink:#eceef1}" +
  ".sm-root{box-sizing:border-box;position:relative;width:100%;display:flex;flex-direction:column;padding:clamp(32px,4.4vw,64px) clamp(20px,4.5vw,64px) 0;background:var(--sm-bg);color:var(--sm-ink);font-family:Inter,'Helvetica Neue',Arial,sans-serif;overflow:hidden;container-type:inline-size}" +
  ".sm-root *,.sm-root *::before,.sm-root *::after{box-sizing:border-box}" +
  ".sm-stage{position:relative;flex:1 0 auto;margin:0 calc(-1 * clamp(20px,4.5vw,64px))}" +
  ".sm-cv{position:absolute;left:0;bottom:0;display:block;max-width:none}"