import { Mesh, Program, Renderer, Triangle } from 'ogl'
import { useEffect, useRef } from 'react'

// Adapted from React Bits' Balatro background (MIT + Commons Clause).
const vertex = `attribute vec2 uv; attribute vec2 position; varying vec2 vUv;
void main(){vUv=uv;gl_Position=vec4(position,0.,1.);}`

const fragment = `precision highp float;
uniform float iTime; uniform vec3 iResolution; uniform vec4 uColor1; uniform vec4 uColor2;
uniform vec4 uColor3; uniform float uContrast; uniform float uLighting; uniform float uSpinAmount;
uniform float uPixelFilter; varying vec2 vUv;
vec4 effect(vec2 size,vec2 coords){
 float pixelSize=length(size)/uPixelFilter;
 vec2 uv=(floor(coords/pixelSize)*pixelSize-.5*size)/length(size); float uvLen=length(uv);
 float angle=302.2-20.*(.25*uvLen+.75); vec2 mid=(size/length(size))/2.;
 uv=vec2(uvLen*cos(atan(uv.y,uv.x)+angle)+mid.x,uvLen*sin(atan(uv.y,uv.x)+angle)+mid.y)-mid;
 uv*=30.; float speed=iTime*5.; vec2 uv2=vec2(uv.x+uv.y);
 for(int i=0;i<5;i++){uv2+=sin(max(uv.x,uv.y))+uv;uv+=.5*vec2(cos(5.1123314+.353*uv2.y+speed*.131121),sin(uv2.x-.113*speed));uv-=cos(uv.x+uv.y)-sin(uv.x*.711-uv.y);}
 float cm=.25*uContrast+.5*uSpinAmount+1.2; float paint=min(2.,max(0.,length(uv)*.035*cm));
 float c1=max(0.,1.-cm*abs(1.-paint));float c2=max(0.,1.-cm*abs(paint));float c3=1.-min(1.,c1+c2);
 float light=(uLighting-.2)*max(c1*5.-4.,0.)+uLighting*max(c2*5.-4.,0.);
 return (.3/uContrast)*uColor1+(1.-.3/uContrast)*(uColor1*c1+uColor2*c2+vec4(c3*uColor3.rgb,c3*uColor1.a))+light;
}
void main(){gl_FragColor=effect(iResolution.xy,vUv*iResolution.xy);}`

export default function BalatroBackground({ color1, color2, color3 }) {
  const containerRef = useRef(null)
  useEffect(() => {
    const container = containerRef.current
    if (!container || /jsdom/i.test(navigator.userAgent) || window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return undefined
    let renderer
    try { renderer = new Renderer({ alpha: true, dpr: Math.min(window.devicePixelRatio, 1.5) }) } catch { return undefined }
    const gl = renderer.gl
    let program
    const resize = () => {
      renderer.setSize(container.offsetWidth, container.offsetHeight)
      if (program) program.uniforms.iResolution.value = [gl.canvas.width, gl.canvas.height, gl.canvas.width / gl.canvas.height]
    }
    resize()
    const observer = typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(resize)
    observer?.observe(container)
    if (!observer) window.addEventListener('resize', resize)
    program = new Program(gl, { vertex, fragment, uniforms: {
      iTime: { value: 0 }, iResolution: { value: [gl.canvas.width, gl.canvas.height, 1] },
      uColor1: { value: hexToVec4(color1) }, uColor2: { value: hexToVec4(color2) },
      uColor3: { value: hexToVec4(color3) }, uContrast: { value: 3.5 }, uLighting: { value: .25 },
      uSpinAmount: { value: .25 }, uPixelFilter: { value: 1990 },
    } })
    const mesh = new Mesh(gl, { geometry: new Triangle(gl), program })
    let frame = null
    const update = (time) => {
      frame = null
      if (document.visibilityState !== 'visible') return
      program.uniforms.iTime.value = time * .001
      renderer.render({ scene: mesh })
      frame = requestAnimationFrame(update)
    }
    const startAnimation = () => {
      if (frame === null && document.visibilityState === 'visible') frame = requestAnimationFrame(update)
    }
    const stopAnimation = () => {
      if (frame !== null) {
        cancelAnimationFrame(frame)
        frame = null
      }
    }
    document.addEventListener('visibilitychange', startAnimation)
    startAnimation()
    container.appendChild(gl.canvas)
    return () => {
      stopAnimation(); document.removeEventListener('visibilitychange', startAnimation); observer?.disconnect(); window.removeEventListener('resize', resize); gl.canvas.remove(); gl.getExtension('WEBGL_lose_context')?.loseContext()
    }
  }, [color1, color2, color3])
  return <div aria-hidden="true" className="balatro-background" ref={containerRef} />
}

function hexToVec4(hex) {
  const value = hex.replace('#', '')
  return [0, 2, 4].map((offset) => Number.parseInt(value.slice(offset, offset + 2), 16) / 255).concat(1)
}
