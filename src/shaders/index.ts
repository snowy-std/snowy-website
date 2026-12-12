/**
 * Hero: a ring of light (warm halo, icy rim) seen through ribbed / fluted glass.
 * Each glass rib refracts the scene with a slight chromatic split.
 */
export const flutedGlass = /* glsl */ `
precision highp float;
varying vec2 vUv;
uniform vec2 uRes;
uniform float uTime;
uniform vec2 uMouse;
uniform float uIntro;
uniform float uScroll;

#define PI 3.14159265

float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }

vec3 scene(vec2 p) {
  float asp = uRes.x / uRes.y;
  float k = clamp(asp, 0.55, 1.0);
  vec2 c = vec2(mix(0.08, 0.32, clamp((asp - 0.6) / 0.8, 0.0, 1.0)), mix(0.12, -0.06, k)) + uMouse * vec2(0.09, 0.06);
  c.y += uScroll * 0.35;
  vec2 q = p - c;
  float a = uTime * 0.045;
  q = mat2(cos(a), -sin(a), sin(a), cos(a)) * q;
  q.x *= 1.12;

  float d = length(q);
  float ang = atan(q.y, q.x);
  float r = 0.64 + 0.035 * sin(uTime * 0.35) + 0.03 * sin(ang * 3.0 + uTime * 0.4)
          + 0.015 * sin(ang * 7.0 - uTime * 0.6);
  r *= k * (1.0 - uScroll * 0.25);

  float o = max(d - r, 0.0);
  float outside = smoothstep(r - 0.015, r + 0.015, d);

  vec3 col = vec3(0.012, 0.016, 0.028);
  // cool interior haze
  col += vec3(0.05, 0.11, 0.22) * smoothstep(r * 0.2, r, d) * (1.0 - outside) * 0.9;
  // icy inner rim
  col += vec3(0.32, 0.62, 1.0) * exp(-pow((d - r + 0.035) * 13.0, 2.0)) * 1.25;
  // white-hot core of the rim
  col += vec3(1.0, 0.96, 0.92) * exp(-pow((d - r) * 34.0, 2.0)) * 1.5;
  // warm halo outside
  col += vec3(1.0, 0.43, 0.12) * exp(-o * 3.4) * outside * 1.05;
  col += vec3(0.85, 0.16, 0.05) * exp(-o * 1.1) * outside * 0.32;

  // light pulse travelling around the ring
  float pulse = pow(0.5 + 0.5 * cos(ang - uTime * 0.3), 6.0);
  col += vec3(1.0, 0.75, 0.5) * exp(-pow((d - r) * 9.0, 2.0)) * pulse * 0.6;
  return col;
}

void main() {
  float aspect = uRes.x / uRes.y;
  vec2 p = (vUv - 0.5) * vec2(aspect, 1.0);

  float ra = radians(-36.0);
  vec2 dir = vec2(cos(ra), sin(ra));
  float along = dot(p, dir);

  float N = 11.0;
  float f = fract(along * N);
  float bend = f - 0.5;
  vec2 off = dir * bend * 0.2;

  vec3 col;
  col.r = scene(p + off * 1.00).r;
  col.g = scene(p + off * 1.07).g;
  col.b = scene(p + off * 1.15).b;

  // rib shading + specular sheen
  float shade = mix(0.42, 1.12, pow(sin(f * PI), 0.6));
  col *= shade;
  float lum = dot(col, vec3(0.299, 0.587, 0.114));
  col += vec3(1.0) * exp(-pow((f - 0.16) * 22.0, 2.0)) * (0.03 + lum * 0.35);
  col += vec3(0.0) - exp(-pow((f - 0.98) * 30.0, 2.0)) * 0.05;

  // vignette, intro, grain
  vec2 v = vUv - 0.5;
  col *= 1.0 - dot(v, v) * 1.1;
  col *= uIntro;
  col *= 1.0 - uScroll * 0.55;
  col += (hash(gl_FragCoord.xy + fract(uTime) * 100.0) - 0.5) * 0.035;

  col = col / (1.0 + col * 0.35); // soft tonemap
  gl_FragColor = vec4(col, 1.0);
}
`

/**
 * Contact: an eclipse — a dark planet with a burning atmosphere on its rim,
 * a light source slowly sweeping across it, and a sparse starfield.
 */
export const eclipse = /* glsl */ `
precision highp float;
varying vec2 vUv;
uniform vec2 uRes;
uniform float uTime;
uniform float uReveal;
uniform vec2 uMouse;

float hash(vec2 p) { return fract(sin(dot(p, vec2(41.3, 289.1))) * 45758.5453); }

float stars(vec2 uv) {
  vec2 g = floor(uv);
  vec2 f = fract(uv) - 0.5;
  float h = hash(g);
  if (h < 0.93) return 0.0;
  vec2 o = vec2(hash(g + 1.3), hash(g + 7.1)) - 0.5;
  float d = length(f - o * 0.7);
  float tw = 0.6 + 0.4 * sin(uTime * (1.0 + h * 3.0) + h * 40.0);
  return smoothstep(0.06, 0.0, d) * tw * (h - 0.93) * 14.0;
}

void main() {
  float aspect = uRes.x / uRes.y;
  vec2 p = (vUv - vec2(0.5, 0.0)) * vec2(aspect, 1.0);

  float R = max(1.25, aspect * 0.78);
  vec2 c = vec2(uMouse.x * 0.03, -R + 0.17 + uReveal * 0.07);
  float d = length(p - c) - R;

  float ang = atan(p.x - c.x, p.y - c.y);
  float sweep = exp(-pow((ang - 0.28 * sin(uTime * 0.12) + uMouse.x * 0.08) * 2.2, 2.0));

  vec3 col = vec3(0.012, 0.014, 0.022);
  col += stars(p * 70.0) * vec3(0.8, 0.9, 1.0) * smoothstep(0.0, 0.4, d);

  float up = max(d, 0.0);
  vec3 atm = vec3(1.0, 0.42, 0.12) * exp(-up * 9.0) * 1.1
           + vec3(1.0, 0.88, 0.72) * exp(-up * 70.0) * 1.6
           + vec3(0.3, 0.5, 1.0) * exp(-up * 2.6) * 0.18
           + vec3(0.9, 0.18, 0.06) * exp(-up * 3.2) * 0.35;
  atm *= 0.25 + 1.4 * sweep;

  float body = smoothstep(0.002, -0.002, d);
  vec3 inner = vec3(0.004, 0.005, 0.009) + vec3(0.9, 0.38, 0.12) * exp(d * 60.0) * 0.55 * (0.3 + sweep);
  inner += vec3(0.25, 0.4, 0.9) * exp(d * 6.0) * 0.04;

  col = mix(col + atm, inner, body);
  col *= smoothstep(0.0, 0.6, uReveal + 0.25);
  col += (hash(gl_FragCoord.xy + fract(uTime) * 91.0) - 0.5) * 0.03;
  col = col / (1.0 + col * 0.3);
  gl_FragColor = vec4(col, 1.0);
}
`

