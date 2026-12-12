import { useEffect, useRef } from 'react'
import { Mesh, Program, Renderer, Triangle } from 'ogl'

type Uniforms = Record<string, { value: unknown }>

const vertex = /* glsl */ `
attribute vec2 position;
attribute vec2 uv;
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position, 0.0, 1.0);
}`

interface Props {
  fragment: string
  /** Extra uniforms. Mutate `.value` from the parent — the object must be stable. */
  uniforms?: Uniforms
  onFrame?: (time: number) => void
  className?: string
  maxDpr?: number
}

/** Fullscreen fragment-shader canvas. Pauses when off-screen. */
export default function ShaderCanvas({ fragment, uniforms, onFrame, className, maxDpr = 1.5 }: Props) {
  const ref = useRef<HTMLDivElement>(null)
  const frameRef = useRef(onFrame)
  frameRef.current = onFrame

  useEffect(() => {
    const el = ref.current
    if (!el) return
    let renderer: Renderer
    try {
      renderer = new Renderer({ dpr: Math.min(window.devicePixelRatio || 1, maxDpr), antialias: false })
    } catch {
      el.classList.add('shader-fallback')
      return
    }
    const gl = renderer.gl
    gl.clearColor(0.02, 0.025, 0.035, 1)
    el.appendChild(gl.canvas)

    const u: Uniforms = { uTime: { value: 0 }, uRes: { value: [1, 1] }, ...(uniforms ?? {}) }
    const program = new Program(gl, { vertex, fragment, uniforms: u })
    const mesh = new Mesh(gl, { geometry: new Triangle(gl), program })

    const resize = () => {
      renderer.setSize(el.clientWidth, el.clientHeight)
      u.uRes.value = [gl.canvas.width, gl.canvas.height]
    }
    const ro = new ResizeObserver(resize)
    ro.observe(el)
    resize()

    let visible = true
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting), { rootMargin: '100px' })
    io.observe(el)

    let raf = 0
    const start = performance.now()
    const loop = () => {
      raf = requestAnimationFrame(loop)
      if (!visible || document.hidden) return
      const t = (performance.now() - start) / 1000
      u.uTime.value = t
      frameRef.current?.(t)
      renderer.render({ scene: mesh })
    }
    loop()

    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      io.disconnect()
      gl.getExtension('WEBGL_lose_context')?.loseContext()
      gl.canvas.remove()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [fragment])

  return <div ref={ref} className={`shader ${className ?? ''}`} aria-hidden="true" />
}
