export const MAX_RIPPLES = 10;

export const vertexShader = /* glsl */ `
  attribute vec2 uv;
  attribute vec2 position;
  varying vec2 vUv;

  void main() {
    vUv = uv;
    gl_Position = vec4(position, 0.0, 1.0);
  }
`;

export const fragmentShader = /* glsl */ `
  precision highp float;

  uniform float uTime;
  uniform vec2 uResolution;
  uniform vec2 uPointer;
  uniform float uPointerActive;
  uniform float uTheme; // 0.0 = light, 1.0 = dark
  uniform vec4 uRipples[${MAX_RIPPLES}]; // xy: uv, z: startTime, w: strength

  varying vec2 vUv;

  float hash(vec2 p) {
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    float a = hash(i);
    float b = hash(i + vec2(1.0, 0.0));
    float c = hash(i + vec2(0.0, 1.0));
    float d = hash(i + vec2(1.0, 1.0));
    return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    mat2 rot = mat2(0.80, -0.60, 0.60, 0.80);
    for (int i = 0; i < 4; i++) {
      v += a * noise(p);
      p = rot * p * 2.02 + vec2(1.7, 9.2);
      a *= 0.5;
    }
    return v;
  }

  void main() {
    vec2 uv = vUv;
    float aspect = uResolution.x / max(uResolution.y, 1.0);
    vec2 p = vec2((uv.x - 0.5) * aspect, uv.y - 0.5);

    vec2 rippleOffset = vec2(0.0);
    float rippleGlow = 0.0;

    for (int i = 0; i < ${MAX_RIPPLES}; i++) {
      vec4 rp = uRipples[i];
      float age = uTime - rp.z;
      if (rp.w > 0.001 && age >= 0.0 && age < 3.6) {
        vec2 delta = vec2((uv.x - rp.x) * aspect, uv.y - rp.y);
        float dist = length(delta);
        float front = age * 0.42;
        float band = exp(-pow((dist - front) * 9.5, 2.0));
        float decay = exp(-age * 1.15) * exp(-dist * 1.6);
        float wave = sin((dist - front) * 38.0);
        float disp = wave * band * decay * rp.w;
        vec2 dir = delta / max(dist, 0.0001);
        rippleOffset += dir * disp * 0.055;
        rippleGlow += band * decay * rp.w * 0.28;
      }
    }

    vec2 ptrDelta = vec2((uv.x - uPointer.x) * aspect, uv.y - uPointer.y);
    float ptrDist = length(ptrDelta);
    float ptrFalloff = exp(-ptrDist * 4.2) * uPointerActive;
    rippleOffset -= (ptrDelta / max(ptrDist, 0.0001)) * ptrFalloff * 0.025 * sin(uTime * 2.2 - ptrDist * 14.0);

    vec2 q = p + rippleOffset;
    float t = uTime * 0.14;

    vec2 warp1 = vec2(
      fbm(q * 1.65 + vec2(t * 0.7, -t * 0.4)),
      fbm(q * 1.65 + vec2(-t * 0.5, t * 0.6) + vec2(5.2, 1.3))
    );

    vec2 warp2 = vec2(
      fbm(q * 2.4 + 2.1 * warp1 + vec2(1.7, 9.2) + t * 0.35),
      fbm(q * 2.4 + 2.1 * warp1 + vec2(8.3, 2.8) - t * 0.25)
    );

    float field = fbm(q * 2.1 + 1.85 * warp2);

    float edgeMask = smoothstep(0.68, -0.35, uv.x - 0.18 * warp1.x + 0.12 * sin(uv.y * 4.2 + t));
    float lowerFlow = smoothstep(1.05, 0.05, uv.y + 0.18 * warp2.y);
    float crestEnvelope = clamp(edgeMask * 0.78 + lowerFlow * 0.26, 0.0, 1.0);

    float ridgePhase = field * 12.0 + q.y * 1.8 + warp2.x * 3.4 - t * 1.2 + rippleGlow * 3.0;
    float ribbon = 0.5 + 0.5 * sin(ridgePhase * 3.14159);
    float stepped = mix(ribbon, floor(ribbon * 6.0) / 6.0 + smoothstep(0.0, 0.35, fract(ribbon * 6.0)) / 6.0, 0.42);

    float density = crestEnvelope * (0.35 + 0.65 * stepped) + rippleGlow * 0.45;
    density = clamp(density, 0.0, 1.0);

    float dither = (hash(gl_FragCoord.xy + fract(uTime) * 100.0) - 0.5) * (1.5 / 255.0);

    float centerQuiet = smoothstep(0.12, 0.48, abs(uv.x - 0.5));
    float visualWeight = mix(0.22, 0.92, centerQuiet);
    float finalDensity = clamp(density * visualWeight + rippleGlow * 0.35, 0.0, 1.0);

    vec3 lightCanvas = vec3(1.0);
    vec3 lightCrest = mix(vec3(0.91, 0.91, 0.925), vec3(0.11, 0.11, 0.125), pow(finalDensity, 1.45));
    vec3 lightColor = mix(lightCanvas, lightCrest, finalDensity * 0.85);

    vec3 darkCanvas = vec3(0.031, 0.031, 0.037);
    vec3 darkCrest = mix(vec3(0.08, 0.08, 0.095), vec3(0.58, 0.58, 0.62), pow(finalDensity, 1.55));
    vec3 darkColor = mix(darkCanvas, darkCrest, finalDensity * 0.72);

    vec3 color = mix(lightColor, darkColor, uTheme) + dither;
    gl_FragColor = vec4(color, 1.0);
  }
`;
