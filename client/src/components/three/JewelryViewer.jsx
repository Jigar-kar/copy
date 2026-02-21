import { Suspense, useMemo } from 'react';
import { Canvas } from '@react-three/fiber';
import { Environment, OrbitControls, Text, useGLTF } from '@react-three/drei';
import * as THREE from 'three';
import { useCustomizerStore } from '../../store/customizerStore';
import useDiamondMaterial from './DiamondMaterial';

function Model({ modelUrl }) {
  const { scene } = useGLTF(modelUrl);
  const { metalColor, gemstoneColor, engraving } = useCustomizerStore();
  const diamondMaterial = useDiamondMaterial(gemstoneColor);

  const metalMaterial = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: metalColor === 'rose-gold' ? '#b76e79' : metalColor === 'silver' ? '#d6d6d6' : '#d4af37',
        metalness: 1,
        roughness: 0.2,
        clearcoat: 1,
        envMapIntensity: 2.2
      }),
    [metalColor]
  );

  scene.traverse((child) => {
    if (child.isMesh) {
      child.castShadow = true;
      child.receiveShadow = true;
      child.material = child.name.toLowerCase().includes('stone') ? diamondMaterial : metalMaterial;
    }
  });

  return (
    <group>
      <primitive object={scene} />
      {engraving && (
        <Text position={[0, 0.2, 0]} fontSize={0.05} color="white" anchorX="center">
          {engraving}
        </Text>
      )}
    </group>
  );
}

export default function JewelryViewer({ modelUrl }) {
  return (
    <div className="h-[520px] w-full rounded-2xl bg-zinc-900">
      <Canvas shadows camera={{ position: [0, 0.8, 2], fov: 45 }} gl={{ physicallyCorrectLights: true }}>
        <ambientLight intensity={0.2} />
        <directionalLight position={[2, 4, 2]} intensity={1.4} castShadow />
        <Suspense fallback={null}>
          <Environment preset="city" />
          <Model modelUrl={modelUrl} />
        </Suspense>
        <OrbitControls enablePan={false} minDistance={0.8} maxDistance={4} />
      </Canvas>
    </div>
  );
}
