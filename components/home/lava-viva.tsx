"use client"

import { useEffect, useRef } from "react"

// Mapa de flujo: R = avance por el río, G = hay lava, B = calor
const MAPA = "/volcan/flujo.webp"
const ANCHO = 1600
const ALTO = 868

const VERT = `attribute vec2 a;varying vec2 u;void main(){u=vec2(a.x*.5+.5,.5-a.y*.5);gl_Position=vec4(a,0.,1.);}`
const FRAG = `precision highp float;varying vec2 u;uniform sampler2D m;uniform float t;
float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
void main(){
  vec3 d=texture2D(m,u).rgb;
  if(d.g<.02){gl_FragColor=vec4(0,0,0,1);return;}
  float p=d.r,c=d.b;
  float w=n(u*vec2(38.,22.)+vec2(0.,-t*.12));
  float a=n(vec2(p*11.-t*.36+w*1.6,u.x*34.+w*1.1));
  float b=n(vec2(p*21.-t*.62+w*2.4,u.x*62.+w));
  float g=smoothstep(.42,1.,a*.74+b*.34)*smoothstep(.12,.7,c)*d.g;
  gl_FragColor=vec4(mix(vec3(.95,.22,.01),vec3(1.,.72,.24),g)*g*.58,1.);
}`

/** Hace correr brillos por los ríos de lava. Es un extra: sin WebGL queda la imagen fija. */
export function LavaViva({ className }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    const quieto = window.matchMedia("(prefers-reduced-motion: reduce)")
    const gl = canvas?.getContext("webgl", { alpha: false, antialias: false, powerPreference: "low-power" })
    if (!canvas || !gl) return

    const shader = (tipo: number, src: string) => {
      const s = gl.createShader(tipo)!
      gl.shaderSource(s, src)
      gl.compileShader(s)
      return s
    }
    const prog = gl.createProgram()!
    gl.attachShader(prog, shader(gl.VERTEX_SHADER, VERT))
    gl.attachShader(prog, shader(gl.FRAGMENT_SHADER, FRAG))
    gl.linkProgram(prog)
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return
    gl.useProgram(prog)
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer())
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
    const a = gl.getAttribLocation(prog, "a")
    gl.enableVertexAttribArray(a)
    gl.vertexAttribPointer(a, 2, gl.FLOAT, false, 0, 0)
    const tiempo = gl.getUniformLocation(prog, "t")

    let cuadro = 0
    let ultimo = 0
    let visible = false
    let lista = false

    const pintar = (ms: number) => {
      cuadro = requestAnimationFrame(pintar)
      if (ms - ultimo < 32) return
      ultimo = ms
      gl.uniform1f(tiempo, (ms / 1000) % 3600)
      gl.drawArrays(gl.TRIANGLES, 0, 3)
    }
    const ajustar = () => {
      cancelAnimationFrame(cuadro)
      const activo = lista && visible && !quieto.matches
      canvas.style.opacity = lista && !quieto.matches ? "1" : "0"
      if (activo) cuadro = requestAnimationFrame(pintar)
    }

    const img = new Image()
    img.onload = () => {
      gl.bindTexture(gl.TEXTURE_2D, gl.createTexture())
      gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, gl.NONE)
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, img)
      for (const eje of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, eje, gl.CLAMP_TO_EDGE)
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR)
      lista = true
      ajustar()
    }
    img.src = MAPA

    const observador = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting
      ajustar()
    })
    observador.observe(canvas)
    quieto.addEventListener("change", ajustar)

    return () => {
      cancelAnimationFrame(cuadro)
      img.onload = null
      observador.disconnect()
      quieto.removeEventListener("change", ajustar)
    }
  }, [])

  return (
    <canvas
      ref={ref}
      width={ANCHO}
      height={ALTO}
      aria-hidden
      className={className}
      style={{ opacity: 0, mixBlendMode: "screen", transition: "opacity 1.2s" }}
    />
  )
}
