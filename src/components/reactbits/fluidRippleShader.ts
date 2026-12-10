export const MAX_RIPPLES = 3;

export const vertexShader = /* glsl */ `
  attribute vec2 uv;
  attribute vec2 position;
  varying vec2 vUv;

  void main() {
    vUv = uv;
    gl_Position = vec4(position, 0.0, 1.0);
  }
`;

/**
 * Lightweight, GPU-efficient laminar liquid-wave shader.
 * Uses smooth curl-advected sine streamlines (zero heavy multi-octave noise loops
 * and zero mouse-hover tracking) for silky liquid motion at minimal GPU cost.
 */
export const fragmentShader = /* glsl */ `
  precision mediump float;

  uniform float uTime;
  uniform vec2 uResolution;
  uniform float uTheme; // 0.0 = light, 1.0 = dark
  uniform vec4 uRipples[${MAX_RIPPLES}]; // xy: uv, z: startTime, w: strength

  varying vec2 vUv;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float vnoise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
      u.y
    );
  }

  // Smooth, low-cost 2-octave liquid curl potential
  vec2 liquidCurl(vec2 p, float t) {
    float a = vnoise(p + vec2(t * 0.18, -t * 0.12));
    float b = vnoise(p * 1.45 + vec2(-t * 0.14, t * 0.16) + vec2(3.1, 5.7));
    float angle1 = a * 6.28318 + sin(p.y * 1.6 + t * 0.35);
    float angle2 = b * 6.28318 + cos(p.x * 1.4 - t * 0.28);
    return vec2(cos(angle1) + 0.55 * cos(angle2), sin(angle1) + 0.55 * sin(angle2));
  }

  void main() {
    vec2 uv = vUv;
    float aspect = uResolution.x / max(uResolution.y, 1.0);
    vec2 p = vec2((uv.x - 0.5) * aspect, uv.y - 0.5);

    // Optional soft click-only dispersion (no cursor hover tracking)
    vec2 clickDisp = vec2(0.0);
    for (int i = 0; i < ${MAX_RIPPLES}; i++) {
      vec4 rp = uRipples[i];
      float age = uTime - rp.z;
      if (rp.w > 0.001 && age >= 0.0 && age < 2.8) {
        vec2 delta = vec2((uv.x - rp.x) * aspect, uv.y - rp.y);
        float dist = length(delta);
        float front = age * 0.35;
        float env = exp(-pow((dist - front) * 7.5, 2.0)) * exp(-age * 1.35) * rp.w;
        clickDisp += (delta / max(dist, 0.0001)) * sin((dist - front) * 24.0) * env * 0.028;
      }
    }

    float t = uTime * 0.24;
    vec2 q = p * 1.55 + clickDisp;

    // Two-stage fluid advection for silky, rolling liquid curls
    vec2 flow1 = liquidCurl(q, t);
    vec2 flow2 = liquidCurl(q * 1.35 + flow1 * 0.65, t * 0.85);
    vec2 advected = q + flow1 * 0.42 + flow2 * 0.28;

    // Layered liquid folds inspired by the reference wave crest
    float swell = 0.5 + 0.5 * sin(advected.x * 3.1 + advected.y * 2.4 - t * 0.9 + sin(advected.y * 2.2) * 0.85);
    float secondaryFold = 0.5 + 0.5 * cos(advected.y * 4.4 - advected.x * 2.1 + t * 0.65);
    float liquidMix = smoothstep(0.05, 0.95, mix(swell, secondaryFold, 0.38));

    // Organic liquid crests across both left and right sides, softly receding behind center text
    float leftCrest = smoothstep(0.55, -0.25, uv.x - 0.14 * flow1.x + 0.08 * sin(uv.y * 3.4 + t * 0.7));
    float rightCrest = smoothstep(0.45, 1.18, uv.x + 0.14 * flow2.x - 0.08 * cos(uv.y * 3.1 - t * 0.6));
    float ambientFlow = 0.28 + 0.14 * liquidMix;
    float envelope = clamp(max(leftCrest * 0.92, rightCrest * 0.78) + ambientFlow * 0.45, 0.0, 1.0);

    float centerQuiet = smoothstep(0.06, 0.44, abs(uv.x - 0.5));
    float weight = envelope * mix(0.24, 0.92, centerQuiet);
    float density = clamp(weight * (0.32 + 0.68 * liquidMix), 0.0, 1.0);

    // Subtle film dither to prevent monochrome banding
    float dither = (hash(gl_FragCoord.xy + fract(uTime) * 32.0) - 0.5) * (1.2 / 255.0);

    vec3 lightCanvas = vec3(1.0);
    vec3 lightWave = mix(vec3(0.92, 0.925, 0.935), vec3(0.14, 0.145, 0.16), pow(density, 1.4));
    vec3 lightColor = mix(lightCanvas, lightWave, density * 0.82);

    vec3 darkCanvas = vec3(0.031, 0.031, 0.037);
    vec3 darkWave = mix(vec3(0.075, 0.078, 0.09), vec3(0.54, 0.55, 0.59), pow(density, 1.45));
    vec3 darkColor = mix(darkCanvas, darkWave, density * 0.7);

    vec3 color = mix(lightColor, darkColor, uTheme) + dither;
    gl_FragColor = vec4(color, 1.0);
  }
`;
