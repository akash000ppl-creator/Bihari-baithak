import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float, MeshDistortMaterial, Sphere, MeshWobbleMaterial, TorusKnot, Text, Points, PointMaterial } from '@react-three/drei';
import * as THREE from 'three';

function AromaParticles() {
  const count = 100;
  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 15;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 15;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 15;
    }
    return pos;
  }, []);

  const pointsRef = useRef<THREE.Points>(null);

  useFrame((state) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y += 0.001;
      pointsRef.current.rotation.x += 0.0005;
    }
  });

  return (
    <Points positions={positions} ref={pointsRef}>
      <PointMaterial
        transparent
        color="#D4AF37"
        size={0.05}
        sizeAttenuation={true}
        depthWrite={false}
        opacity={0.4}
      />
    </Points>
  );
}

export function InteractiveScene() {
  const group = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (group.current) {
      group.current.rotation.y = THREE.MathUtils.lerp(
        group.current.rotation.y,
        (state.mouse.x * Math.PI) / 8,
        0.05
      );
      group.current.rotation.x = THREE.MathUtils.lerp(
        group.current.rotation.x,
        (-state.mouse.y * Math.PI) / 12,
        0.05
      );
    }
  });

  return (
    <>
      <ambientLight intensity={0.5} />
      <directionalLight position={[5, 5, 5]} intensity={1} color="#ffffff" />
      <pointLight position={[-5, -5, -5]} color="#D4AF37" intensity={2} />

      <group ref={group}>
        <AromaParticles />
        
        <Float speed={1.5} rotationIntensity={0.5} floatIntensity={1}>
           {/* Abstract Golden Sculpture */}
           <TorusKnot args={[1, 0.35, 128, 32]} position={[5, 2, -10]} scale={0.6}>
              <MeshDistortMaterial color="#D4AF37" speed={3} distort={0.5} metalness={0.9} roughness={0.1} />
           </TorusKnot>
        </Float>

        <Float speed={2} rotationIntensity={1} floatIntensity={2}>
           <Sphere args={[1, 64, 64]} position={[-6, -3, -12]} scale={1.2}>
              <MeshWobbleMaterial color="#AA8A2E" speed={2} factor={0.6} metalness={0.8} />
           </Sphere>
        </Float>
      </group>

      <mesh scale={100}>
        <sphereGeometry args={[1, 64, 64]} />
        <meshStandardMaterial 
          color="#050505" 
          side={THREE.BackSide} 
          metalness={1}
          roughness={0.2}
        />
      </mesh>
    </>
  );
}
