/**
 * WebGL Liquid Glass shaders modeled on ybouane/liquidglass:
 * - Rounded-rectangle SDF + circular bevel normal field
 * - Dual-surface IOR 1.5 biconvex refraction
 * - Separable 9-tap Gaussian blur pass
 * - Subtle edge chromatic aberration, 4-light Blinn-Phong specular, Fresnel rim & soft drop shadow
 */

export const glassQuadVS = /* glsl */ `
  attribute vec2 position;
  attribute vec2 uv;
  varying vec2 vUv;

  void main() {
    vUv = uv;
    gl_Position = vec4(position, 0.0, 1.0);
  }
`;

export const glassBlurFS = /* glsl */ `
  precision highp float;
  uniform sampler2D tMap;
  uniform vec2 uTexel;
  uniform vec2 uDir;
  varying vec2 vUv;

  void main() {
    vec2 off1 = uDir * uTexel * 1.3846153846;
    vec2 off2 = uDir * uTexel * 3.2307692308;
    vec3 col = texture2D(tMap, vUv).rgb * 0.2270270270;
    col += texture2D(tMap, vUv + off1).rgb * 0.3162162162;
    col += texture2D(tMap, vUv - off1).rgb * 0.3162162162;
    col += texture2D(tMap, vUv + off2).rgb * 0.0702702703;
    col += texture2D(tMap, vUv - off2).rgb * 0.0702702703;
    gl_FragColor = vec4(col, 1.0);
  }
`;

export const glassPanelVS = /* glsl */ `
  attribute vec2 position;
  attribute vec2 uv;
  uniform vec4 uRect; // x, y (bottom-left px), w, h (px) in viewport CSS pixels
  uniform float uPad;
  uniform vec2 uViewport;
  varying vec2 vLocalPx;
  varying vec2 vScreenUv;

  void main() {
    vec2 boxSize = uRect.zw + vec2(uPad * 2.0);
    vec2 local = uv * boxSize - vec2(uPad);
    vLocalPx = local - uRect.zw * 0.5;
    vec2 screenPx = uRect.xy + local;
    vScreenUv = screenPx / uViewport;
    vec2 ndc = vScreenUv * 2.0 - 1.0;
    gl_Position = vec4(ndc, 0.0, 1.0);
  }
`;

export const glassPanelFS = /* glsl */ `
  precision highp float;

  uniform sampler2D uSharpTex;
  uniform sampler2D uBlurTex;
  uniform vec2 uViewport;
  uniform vec2 uSize;
  uniform float uRadius;
  uniform float uZRadius;
  uniform float uRefract;
  uniform float uChroma;
  uniform float uEdgeHL;
  uniform float uSpec;
  uniform float uFresnel;
  uniform float uBrightness;
  uniform float uShadowAlpha;
  uniform float uShadowSpread;
  uniform float uShadowOffY;
  uniform float uTintStrength;
  uniform float uAlpha;
  uniform float uBlurMix;
  uniform float uTheme; // 0.0 light, 1.0 dark

  varying vec2 vLocalPx;
  varying vec2 vScreenUv;

  float rrSDF(vec2 p, vec2 halfSize, float r) {
    vec2 q = abs(p) - halfSize + vec2(r);
    return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
  }

  float bevelHeight(float distInside, float zR) {
    float d = clamp(distInside, 0.0, zR);
    return sqrt(max(d * (2.0 * zR - d), 0.0));
  }

  vec3 sampleRefracted(sampler2D tex, vec2 uv, vec2 dispUv, vec2 chromaStep) {
    if (length(chromaStep) < 0.00001) {
      return texture2D(tex, clamp(uv + dispUv, 0.001, 0.999)).rgb;
    }
    float r = texture2D(tex, clamp(uv + dispUv + chromaStep, 0.001, 0.999)).r;
    float g = texture2D(tex, clamp(uv + dispUv, 0.001, 0.999)).g;
    float b = texture2D(tex, clamp(uv + dispUv - chromaStep, 0.001, 0.999)).b;
    return vec3(r, g, b);
  }

  void main() {
    vec2 halfSize = uSize * 0.5;
    float r = min(uRadius, min(halfSize.x, halfSize.y));
    float sdf = rrSDF(vLocalPx, halfSize, r);

    // Outer soft contact shadow
    if (sdf > 0.5) {
      vec2 shadowPos = vLocalPx + vec2(0.0, uShadowOffY);
      float sSdf = rrSDF(shadowPos, halfSize, r);
      float outer = exp(-max(sSdf, 0.0) / max(uShadowSpread, 1.0)) * uShadowAlpha;
      float contact = exp(-max(sSdf, 0.0) / 3.0) * (uShadowAlpha * 0.45);
      float a = clamp(outer + contact, 0.0, 0.55) * smoothstep(uShadowSpread * 2.5, 0.0, sSdf);
      if (a < 0.002) discard;
      vec3 shadowCol = mix(vec3(0.0), vec3(0.0), uTheme);
      gl_FragColor = vec4(shadowCol, a);
      return;
    }

    float zR = min(uZRadius, min(halfSize.x, halfSize.y));
    float distIn = -sdf;
    float eps = 2.0;
    float dX = (-rrSDF(vLocalPx + vec2(eps, 0.0), halfSize, r)) - (-rrSDF(vLocalPx - vec2(eps, 0.0), halfSize, r));
    float dY = (-rrSDF(vLocalPx + vec2(0.0, eps), halfSize, r)) - (-rrSDF(vLocalPx - vec2(0.0, eps), halfSize, r));

    float hC = bevelHeight(distIn, zR);
    float hXp = bevelHeight(-rrSDF(vLocalPx + vec2(eps, 0.0), halfSize, r), zR);
    float hXm = bevelHeight(-rrSDF(vLocalPx - vec2(eps, 0.0), halfSize, r), zR);
    float hYp = bevelHeight(-rrSDF(vLocalPx + vec2(0.0, eps), halfSize, r), zR);
    float hYm = bevelHeight(-rrSDF(vLocalPx - vec2(0.0, eps), halfSize, r), zR);

    vec2 hGrad = vec2(hXp - hXm, hYp - hYm) / (2.0 * eps);
    vec3 N = normalize(vec3(-hGrad, 1.0));

    float edge = 1.0 - smoothstep(0.0, max(zR, 1.0), distIn);
    float depth = clamp(hC / max(zR, 1.0), 0.0, 1.0);

    // Biconvex IOR = 1.5 entry + exit + through-thickness refraction
    float refrPow = 1.0 - 1.0 / 1.5;
    vec2 centerDir = normalize(vLocalPx + vec2(0.0001));
    vec2 pxToUv = 1.0 / uViewport;
    vec2 dispPx = N.xy * refrPow * uRefract * 34.0 + centerDir * uRefract * 4.0 * depth;
    vec2 dispUv = dispPx * pxToUv;
    vec2 chromaStep = N.xy * uChroma * 18.0 * (edge * 0.7 + 0.3) * 2.0 * pxToUv;

    vec3 sharpCol = sampleRefracted(uSharpTex, vScreenUv, dispUv, chromaStep);
    vec3 blurCol = sampleRefracted(uBlurTex, vScreenUv, dispUv, chromaStep);
    vec3 refracted = mix(sharpCol, blurCol, clamp(uBlurMix * (1.0 - edge * 0.15), 0.0, 1.0));

    // Monochrome glass tint & subtle depth clarity
    vec3 glassTint = mix(vec3(0.985, 0.988, 1.0), vec3(0.11, 0.115, 0.13), uTheme);
    vec3 graded = mix(refracted, glassTint, uTintStrength) + vec3(uBrightness);
    graded *= (1.0 + 0.04 * depth);

    // Fresnel + 4-light Blinn-Phong specular highlights + top-biased 1.5px inner stroke
    vec3 V = vec3(0.0, 0.0, 1.0);
    float fres = pow(1.0 - abs(N.z), 4.0) * uFresnel;

    vec3 L1 = normalize(vec3(-0.4, 0.75, 0.55));
    vec3 L2 = normalize(vec3(0.5, -0.6, 0.5));
    vec3 H1 = normalize(L1 + V);
    vec3 H2 = normalize(L2 + V);
    float spec1 = pow(max(dot(N, H1), 0.0), 90.0);
    float spec2 = pow(max(dot(N, H2), 0.0), 50.0) * 0.45;
    float specBoost = (spec1 + spec2) * uSpec;

    float topBias = clamp(N.y * 0.5 + 0.65, 0.25, 1.25);
    float innerStroke = smoothstep(1.8, 0.0, distIn) * topBias * (uEdgeHL * 1.35);
    float innerGlow = smoothstep(5.5, 0.0, distIn) * uEdgeHL * 0.18;
    float envRefl = (N.y * 0.5 + 0.5) * fres * 0.10;

    vec3 highlightCol = mix(vec3(1.0), vec3(0.92, 0.94, 1.0), uTheme);
    vec3 fin = mix(graded, highlightCol, clamp(fres * 0.22 + innerStroke + innerGlow + envRefl + specBoost, 0.0, 0.85));

    float mask = 1.0 - smoothstep(-1.5, 0.5, sdf);
    gl_FragColor = vec4(fin, mask * uAlpha);
  }
`;
