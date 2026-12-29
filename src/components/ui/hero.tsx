'use client';

import { MeshGradient } from '@paper-design/shaders-react';
import { useReducedMotion } from 'framer-motion';

export default function HeroShader() {
  const reduce = useReducedMotion();
  const speed = reduce ? 0 : 0.28;

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden bg-white" aria-hidden="true">
      <MeshGradient
        className="absolute inset-0 h-full w-full"
        colors={['#FFFFFF', '#F4F8F6', '#C9DDD4', '#7EAA9A', '#1F6A56']}
        speed={speed}
        distortion={0.72}
        swirl={0.16}
        grainMixer={0.08}
        grainOverlay={0.05}
        fit="cover"
        width="100%"
        height="100%"
      />
      <MeshGradient
        className="absolute inset-0 h-full w-full opacity-35"
        colors={['#FFFFFF', '#E3EBE7', '#0C3F34']}
        speed={reduce ? 0 : 0.18}
        distortion={0.55}
        swirl={0.22}
        grainMixer={0.04}
        fit="cover"
        width="100%"
        height="100%"
      />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.72)_0%,rgba(255,255,255,0.48)_48%,rgba(244,248,246,0.7)_100%)]" />
    </div>
  );
}
