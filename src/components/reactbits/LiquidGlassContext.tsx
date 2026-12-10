"use client";

import React, { createContext, useCallback, useContext, useRef } from "react";
import { useLiquidGlassSupport, GpuSupportState } from "@/lib/gpuSupport";

export interface LiquidGlassConfig {
  cornerRadius?: number;
  zRadius?: number;
  blurAmount?: number;
  refraction?: number;
  chromAberration?: number;
  edgeHighlight?: number;
  specular?: number;
  fresnel?: number;
  brightness?: number;
  shadowOpacity?: number;
  shadowSpread?: number;
  shadowOffsetY?: number;
  tintStrength?: number;
  opacity?: number;
}

export interface RegisteredGlassElement {
  id: string;
  el: HTMLElement;
  config: Required<LiquidGlassConfig>;
}

const DEFAULT_CONFIG: Required<LiquidGlassConfig> = {
  cornerRadius: 16,
  zRadius: 24,
  blurAmount: 0.35,
  refraction: 0.62,
  chromAberration: 0.045,
  edgeHighlight: 0.14,
  specular: 0.35,
  fresnel: 0.85,
  brightness: 0,
  shadowOpacity: 0.12,
  shadowSpread: 12,
  shadowOffsetY: 2,
  tintStrength: 0.12,
  opacity: 0.94,
};

interface LiquidGlassContextValue {
  support: GpuSupportState;
  register: (id: string, el: HTMLElement, config?: LiquidGlassConfig) => void;
  updateConfig: (id: string, config?: LiquidGlassConfig) => void;
  unregister: (id: string) => void;
  getElements: () => RegisteredGlassElement[];
}

const LiquidGlassContext = createContext<LiquidGlassContextValue | null>(null);

export const LiquidGlassProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const support = useLiquidGlassSupport();
  const elementsRef = useRef<Map<string, RegisteredGlassElement>>(new Map());

  const register = useCallback(
    (id: string, el: HTMLElement, config?: LiquidGlassConfig) => {
      elementsRef.current.set(id, {
        id,
        el,
        config: { ...DEFAULT_CONFIG, ...config },
      });
    },
    []
  );

  const updateConfig = useCallback(
    (id: string, config?: LiquidGlassConfig) => {
      const existing = elementsRef.current.get(id);
      if (existing) {
        existing.config = { ...DEFAULT_CONFIG, ...config };
      }
    },
    []
  );

  const unregister = useCallback((id: string) => {
    elementsRef.current.delete(id);
  }, []);

  const getElements = useCallback(
    () => Array.from(elementsRef.current.values()),
    []
  );

  return (
    <LiquidGlassContext.Provider
      value={{ support, register, updateConfig, unregister, getElements }}
    >
      {children}
    </LiquidGlassContext.Provider>
  );
};

export function useLiquidGlassContext() {
  return useContext(LiquidGlassContext);
}
