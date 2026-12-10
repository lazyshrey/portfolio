"use client";

import React, { useEffect, useRef } from "react";
import { Renderer, Program, Mesh, Triangle, RenderTarget, Geometry } from "ogl";
import { useTheme } from "next-themes";
import {
  MAX_RIPPLES,
  vertexShader,
  fragmentShader,
} from "@/components/reactbits/fluidRippleShader";
import {
  glassQuadVS,
  glassBlurFS,
  glassPanelVS,
  glassPanelFS,
} from "@/components/reactbits/liquidGlassShader";
import { useLiquidGlassContext } from "@/components/reactbits/LiquidGlassContext";

const SHADOW_PAD = 20;

const blitFS = /* glsl */ `
  precision highp float;
  uniform sampler2D tMap;
  varying vec2 vUv;
  void main() {
    gl_FragColor = texture2D(tMap, vUv);
  }
`;

/**
 * Hardware-accelerated OGL WebGL fluid crest & ripple backdrop + unified
 * multi-pass Liquid Glass compositor (zero extra WebGL contexts).
 */
export const FluidRippleCanvas: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { resolvedTheme } = useTheme();
  const targetThemeRef = useRef(0);
  const glassCtx = useLiquidGlassContext();
  const glassCtxRef = useRef(glassCtx);

  useEffect(() => {
    glassCtxRef.current = glassCtx;
  }, [glassCtx]);

  useEffect(() => {
    targetThemeRef.current = resolvedTheme === "dark" ? 1 : 0;
  }, [resolvedTheme]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let renderer: Renderer;
    try {
      renderer = new Renderer({
        dpr: Math.min(window.devicePixelRatio || 1, 1.5),
        alpha: true,
        antialias: false,
        depth: false,
        stencil: false,
        powerPreference: "high-performance",
      });
    } catch {
      return;
    }

    const gl = renderer.gl;
    const canvas = gl.canvas as HTMLCanvasElement;
    canvas.style.width = "100%";
    canvas.style.height = "100%";
    canvas.style.display = "block";
    canvas.style.transform = "translate3d(0, 0, 0)";
    canvas.style.willChange = "transform";
    container.appendChild(canvas);

    const rippleData: number[] = new Array(MAX_RIPPLES * 4).fill(0);
    let rippleIndex = 0;

    const pointer = {
      x: 0.25,
      y: 0.5,
      targetX: 0.25,
      targetY: 0.5,
      active: 0,
      targetActive: 0,
    };
    let currentTheme = targetThemeRef.current;
    let lastWakeTime = 0;
    const startTime = performance.now();

    const initW = Math.max(container.clientWidth || window.innerWidth, 1);
    const initH = Math.max(container.clientHeight || window.innerHeight, 1);

    const sceneTarget = new RenderTarget(gl, {
      width: initW,
      height: initH,
      depth: false,
      minFilter: gl.LINEAR,
      magFilter: gl.LINEAR,
    });
    const blurTargetA = new RenderTarget(gl, {
      width: Math.max(Math.floor(initW * 0.5), 1),
      height: Math.max(Math.floor(initH * 0.5), 1),
      depth: false,
      minFilter: gl.LINEAR,
      magFilter: gl.LINEAR,
    });
    const blurTargetB = new RenderTarget(gl, {
      width: Math.max(Math.floor(initW * 0.5), 1),
      height: Math.max(Math.floor(initH * 0.5), 1),
      depth: false,
      minFilter: gl.LINEAR,
      magFilter: gl.LINEAR,
    });

    const triGeom = new Triangle(gl);
    const quadGeom = new Geometry(gl, {
      position: {
        size: 2,
        data: new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]),
      },
      uv: {
        size: 2,
        data: new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]),
      },
      index: { data: new Uint16Array([0, 1, 2, 2, 1, 3]) },
    });

    const fluidProgram = new Program(gl, {
      vertex: vertexShader,
      fragment: fragmentShader,
      uniforms: {
        uTime: { value: 0 },
        uResolution: { value: [initW, initH] },
        uPointer: { value: [0.25, 0.5] },
        uPointerActive: { value: 0 },
        uTheme: { value: currentTheme },
        uRipples: { value: rippleData },
      },
    });
    const fluidMesh = new Mesh(gl, { geometry: triGeom, program: fluidProgram });

    const blitProgram = new Program(gl, {
      vertex: glassQuadVS,
      fragment: blitFS,
      uniforms: { tMap: { value: sceneTarget.texture } },
    });
    const blitMesh = new Mesh(gl, { geometry: triGeom, program: blitProgram });

    const blurProgram = new Program(gl, {
      vertex: glassQuadVS,
      fragment: glassBlurFS,
      uniforms: {
        tMap: { value: sceneTarget.texture },
        uTexel: { value: [1 / Math.max(initW * 0.5, 1), 1 / Math.max(initH * 0.5, 1)] },
        uDir: { value: [1, 0] },
      },
    });
    const blurMesh = new Mesh(gl, { geometry: triGeom, program: blurProgram });

    const glassProgram = new Program(gl, {
      vertex: glassPanelVS,
      fragment: glassPanelFS,
      transparent: true,
      depthTest: false,
      depthWrite: false,
      uniforms: {
        uSharpTex: { value: sceneTarget.texture },
        uBlurTex: { value: blurTargetB.texture },
        uViewport: { value: [initW, initH] },
        uPad: { value: SHADOW_PAD },
        uRect: { value: [0, 0, 100, 100] },
        uSize: { value: [100, 100] },
        uRadius: { value: 16 },
        uZRadius: { value: 24 },
        uRefract: { value: 0.62 },
        uChroma: { value: 0.045 },
        uEdgeHL: { value: 0.14 },
        uSpec: { value: 0.35 },
        uFresnel: { value: 0.85 },
        uBrightness: { value: 0 },
        uShadowAlpha: { value: 0.12 },
        uShadowSpread: { value: 12 },
        uShadowOffY: { value: 2 },
        uTintStrength: { value: 0.12 },
        uAlpha: { value: 0.94 },
        uBlurMix: { value: 0.35 },
        uTheme: { value: currentTheme },
      },
    });
    const glassMesh = new Mesh(gl, { geometry: quadGeom, program: glassProgram });

    let viewW = initW;
    let viewH = initH;

    const resize = () => {
      if (!container) return;
      viewW = Math.max(container.clientWidth || window.innerWidth, 1);
      viewH = Math.max(container.clientHeight || window.innerHeight, 1);
      renderer.setSize(viewW, viewH);
      fluidProgram.uniforms.uResolution.value = [viewW, viewH];
      glassProgram.uniforms.uViewport.value = [viewW, viewH];

      const dpr = renderer.dpr;
      const rw = Math.max(Math.floor(viewW * dpr), 1);
      const rh = Math.max(Math.floor(viewH * dpr), 1);
      sceneTarget.setSize(rw, rh);

      const bw = Math.max(Math.floor(viewW * 0.5), 1);
      const bh = Math.max(Math.floor(viewH * 0.5), 1);
      blurTargetA.setSize(bw, bh);
      blurTargetB.setSize(bw, bh);
      blurProgram.uniforms.uTexel.value = [1 / bw, 1 / bh];
    };
    resize();

    const spawnRipple = (clientX: number, clientY: number, strength: number) => {
      const x = clientX / Math.max(window.innerWidth, 1);
      const y = 1.0 - clientY / Math.max(window.innerHeight, 1);
      const elapsed = (performance.now() - startTime) * 0.001;
      const base = rippleIndex * 4;
      rippleData[base] = x;
      rippleData[base + 1] = y;
      rippleData[base + 2] = elapsed;
      rippleData[base + 3] = strength;
      rippleIndex = (rippleIndex + 1) % MAX_RIPPLES;
    };

    const onPointerMove = (e: PointerEvent) => {
      pointer.targetX = e.clientX / Math.max(window.innerWidth, 1);
      pointer.targetY = 1.0 - e.clientY / Math.max(window.innerHeight, 1);
      pointer.targetActive = 1;

      const now = performance.now();
      if (now - lastWakeTime > 48) {
        lastWakeTime = now;
        spawnRipple(e.clientX, e.clientY, 0.45);
      }
    };

    const onPointerDown = (e: PointerEvent) => {
      pointer.targetX = e.clientX / Math.max(window.innerWidth, 1);
      pointer.targetY = 1.0 - e.clientY / Math.max(window.innerHeight, 1);
      pointer.targetActive = 1;
      spawnRipple(e.clientX, e.clientY, 1.0);
    };

    const onPointerLeave = () => {
      pointer.targetActive = 0;
    };

    window.addEventListener("resize", resize, { passive: true });
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerdown", onPointerDown, { passive: true });
    document.addEventListener("mouseleave", onPointerLeave, { passive: true });

    let rafId = 0;
    let isVisible = !document.hidden;

    const renderFrame = (now: number) => {
      const elapsed = (now - startTime) * 0.001;
      pointer.x += (pointer.targetX - pointer.x) * 0.12;
      pointer.y += (pointer.targetY - pointer.y) * 0.12;
      pointer.active += (pointer.targetActive - pointer.active) * 0.08;
      currentTheme += (targetThemeRef.current - currentTheme) * 0.08;

      fluidProgram.uniforms.uTime.value = elapsed;
      fluidProgram.uniforms.uPointer.value = [pointer.x, pointer.y];
      fluidProgram.uniforms.uPointerActive.value = pointer.active;
      fluidProgram.uniforms.uTheme.value = currentTheme;

      const ctx = glassCtxRef.current;
      const webglGlassEnabled = ctx?.support.webglGlass ?? false;
      const glassElements = webglGlassEnabled && ctx ? ctx.getElements() : [];

      if (!webglGlassEnabled || glassElements.length === 0) {
        renderer.render({ scene: fluidMesh });
        return;
      }

      // Pass 1: Render fluid ripples to offscreen scene FBO
      renderer.render({ scene: fluidMesh, target: sceneTarget });

      // Pass 2: Blit fluid scene to screen
      renderer.render({ scene: blitMesh });

      // Pass 3: 2-pass separable Gaussian blur for frosted interiors
      blurProgram.uniforms.tMap.value = sceneTarget.texture;
      blurProgram.uniforms.uDir.value = [1.4, 0];
      renderer.render({ scene: blurMesh, target: blurTargetA });

      blurProgram.uniforms.tMap.value = blurTargetA.texture;
      blurProgram.uniforms.uDir.value = [0, 1.4];
      renderer.render({ scene: blurMesh, target: blurTargetB });

      // Pass 4: Render each visible Liquid Glass surface over the fluid backdrop
      for (let i = 0; i < glassElements.length; i++) {
        const item = glassElements[i];
        const rect = item.el.getBoundingClientRect();
        if (
          rect.width <= 0 ||
          rect.height <= 0 ||
          rect.bottom < -SHADOW_PAD ||
          rect.top > viewH + SHADOW_PAD
        ) {
          continue;
        }

        const c = item.config;
        const glY = viewH - rect.bottom;
        glassProgram.uniforms.uRect.value = [rect.left, glY, rect.width, rect.height];
        glassProgram.uniforms.uSize.value = [rect.width, rect.height];
        glassProgram.uniforms.uRadius.value = c.cornerRadius;
        glassProgram.uniforms.uZRadius.value = c.zRadius;
        glassProgram.uniforms.uRefract.value = c.refraction;
        glassProgram.uniforms.uChroma.value = c.chromAberration;
        glassProgram.uniforms.uEdgeHL.value = c.edgeHighlight;
        glassProgram.uniforms.uSpec.value = c.specular;
        glassProgram.uniforms.uFresnel.value = c.fresnel;
        glassProgram.uniforms.uBrightness.value = c.brightness;
        glassProgram.uniforms.uShadowAlpha.value = c.shadowOpacity;
        glassProgram.uniforms.uShadowSpread.value = c.shadowSpread;
        glassProgram.uniforms.uShadowOffY.value = c.shadowOffsetY;
        glassProgram.uniforms.uTintStrength.value = c.tintStrength;
        glassProgram.uniforms.uAlpha.value = c.opacity;
        glassProgram.uniforms.uBlurMix.value = c.blurAmount;
        glassProgram.uniforms.uTheme.value = currentTheme;

        renderer.render({ scene: glassMesh, clear: false });
      }
    };

    const tick = (now: number) => {
      if (isVisible) renderFrame(now);
      if (!prefersReducedMotion) rafId = requestAnimationFrame(tick);
    };

    const onVisibilityChange = () => {
      isVisible = !document.hidden;
    };
    document.addEventListener("visibilitychange", onVisibilityChange);

    if (prefersReducedMotion) renderFrame(performance.now());
    else rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("mouseleave", onPointerLeave);
      document.removeEventListener("visibilitychange", onVisibilityChange);
      if (canvas.parentNode === container) container.removeChild(canvas);
      gl.getExtension("WEBGL_lose_context")?.loseContext();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="fixed inset-0 -z-20 pointer-events-none overflow-hidden select-none"
      style={{ transform: "translate3d(0, 0, 0)", willChange: "transform" }}
    />
  );
};
