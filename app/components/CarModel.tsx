"use client";

import { Suspense, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { useGLTF, OrbitControls, Stage } from "@react-three/drei";
import { Group } from "three";

function Car() {
  const { scene } = useGLTF("/3d-car.glb");
  const ref = useRef<Group>(null);

  useFrame((_, delta) => {
    if (ref.current) ref.current.rotation.y += delta * 0.4;
  });

  return <primitive ref={ref} object={scene} scale={0.7} position={[0, 0, 0]} />;
}

export default function CarModel() {
  return (
    <Canvas
      camera={{ position: [0, 0.5, 6.5], fov: 45 }}
      gl={{ alpha: true }}
      style={{ background: "transparent", width: "100%", height: "100%" }}
    >
      <Suspense fallback={null}>
        <Stage environment="city" intensity={0.5} adjustCamera={false}>
          <Car />
        </Stage>
        <OrbitControls enableZoom={false} enablePan={false} />
      </Suspense>
    </Canvas>
  );
}
