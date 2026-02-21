import { useMemo } from 'react';
import * as THREE from 'three';

export default function useDiamondMaterial(color = '#ffffff') {
  return useMemo(() => {
    const material = new THREE.MeshPhysicalMaterial({
      color,
      transmission: 1,
      thickness: 1.2,
      ior: 2.4,
      roughness: 0.05,
      metalness: 0,
      clearcoat: 1,
      clearcoatRoughness: 0
    });

    material.onBeforeCompile = (shader) => {
      shader.fragmentShader = shader.fragmentShader.replace(
        '#include <dithering_fragment>',
        `
          float sparkle = step(0.995, fract(sin(dot(vViewPosition.xy ,vec2(12.9898,78.233))) * 43758.5453));
          gl_FragColor.rgb += sparkle * 0.35;
          #include <dithering_fragment>
        `
      );
    };

    return material;
  }, [color]);
}
