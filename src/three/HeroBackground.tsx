import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { useMemo, useRef } from 'react'
import * as THREE from 'three'

/** Phones get a lighter shader (3 noise octaves, low-res, no MSAA). Desktop unchanged. */
const IS_PHONE = typeof window !== 'undefined' && window.matchMedia('(max-width: 767px)').matches

const vertex = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`

// A slow, flowing violet field: bright corner bloom top-left,
// deep indigo body, and a lavender "horizon" light along the bottom.
const fragment = /* glsl */ `
  precision highp float;
  #define OCTAVES ${IS_PHONE ? 3 : 5}
  varying vec2 vUv;
  uniform float uTime;
  uniform vec2  uRes;
  uniform vec2  uMouse;

  float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  float noise(vec2 p) {
    vec2 i = floor(p), f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(mix(hash(i), hash(i + vec2(1, 0)), u.x),
               mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), u.x), u.y);
  }
  float fbm(vec2 p) {
    float v = 0.0, a = 0.5;
    for (int i = 0; i < OCTAVES; i++) { v += a * noise(p); p *= 2.02; a *= 0.5; }
    return v;
  }

  void main() {
    vec2 uv = vUv;
    float aspect = uRes.x / max(uRes.y, 1.0);
    vec2 p = vec2(uv.x * aspect, uv.y);
    float t = uTime * 0.045;

    // Domain-warped flow
    vec2 q = vec2(fbm(p * 1.4 + t), fbm(p * 1.4 - t + 3.1));
    float n = fbm(p * 1.8 + q * 1.6 + vec2(t * 0.6, -t * 0.4));

    vec3 deep   = vec3(0.105, 0.020, 0.300);
    vec3 body   = vec3(0.255, 0.055, 0.640);
    vec3 bright = vec3(0.560, 0.180, 0.880);
    vec3 lilac  = vec3(0.880, 0.760, 1.000);

    // Base vertical gradient
    vec3 col = mix(deep, body, smoothstep(0.0, 1.0, uv.y * 0.9 + n * 0.35));

    // Top-left bloom (follows the mouse a touch)
    vec2 bloomPos = vec2(0.08 * aspect, 1.02) + (uMouse - 0.5) * 0.08;
    float bloom = exp(-2.6 * length(p - bloomPos));
    col = mix(col, bright, clamp(bloom * 1.15 + n * 0.12, 0.0, 1.0));

    // Darker band through the middle-right
    float band = smoothstep(0.25, 0.75, uv.x) * smoothstep(0.75, 0.35, uv.y);
    col *= 1.0 - band * 0.28;

    // Lavender horizon glow along the bottom
    vec2 gp = vec2((uv.x - 0.52) * 1.05, (uv.y + 0.32) * 2.6);
    float glow = exp(-2.2 * length(gp));
    glow *= 0.9 + 0.1 * sin(uTime * 0.6);
    col = mix(col, lilac, clamp(glow * 1.25, 0.0, 0.92));

    // Soft lilac glow that follows the cursor
    float cursor = exp(-5.5 * length(p - vec2(uMouse.x * aspect, uMouse.y)));
    col += lilac * cursor * 0.16;

    // Subtle grain to avoid banding
    col += (hash(uv * uRes + uTime) - 0.5) * 0.018;

    gl_FragColor = vec4(col, 1.0);
  }
`

function Field() {
  const mat = useRef<THREE.ShaderMaterial>(null)
  const { size } = useThree()
  const mouse = useRef(new THREE.Vector2(0.5, 0.5))

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uRes: { value: new THREE.Vector2(1, 1) },
      uMouse: { value: new THREE.Vector2(0.5, 0.5) },
    }),
    [],
  )

  useFrame((state, dt) => {
    if (!mat.current) return
    const u = mat.current.uniforms
    u.uTime.value += dt
    u.uRes.value.set(size.width, size.height)
    mouse.current.set(state.pointer.x * 0.5 + 0.5, state.pointer.y * 0.5 + 0.5)
    u.uMouse.value.lerp(mouse.current, 0.06)
  })

  return (
    <mesh frustumCulled={false} renderOrder={-1}>
      <planeGeometry args={[2, 2]} />
      <shaderMaterial
        ref={mat}
        vertexShader={vertex}
        fragmentShader={fragment}
        uniforms={uniforms}
        depthWrite={false}
        depthTest={false}
      />
    </mesh>
  )
}

export function HeroBackground({ active = true }: { active?: boolean }) {
  return (
    <Canvas
      className="!absolute inset-0"
      dpr={IS_PHONE ? [0.5, 0.75] : [1, 1.5]}
      gl={{ antialias: !IS_PHONE, alpha: false, powerPreference: 'high-performance' }}
      camera={{ position: [0, 0, 6], fov: 45 }}
      frameloop={active ? 'always' : 'never'}
      eventSource={typeof document !== 'undefined' ? document.body : undefined}
      eventPrefix="client"
    >
      <Field />
    </Canvas>
  )
}
