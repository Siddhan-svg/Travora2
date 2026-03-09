import { useRef, useState, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { 
  Environment, 
  ContactShadows, 
  PresentationControls,
  Float,
  RoundedBox,
} from '@react-three/drei';
import { motion } from 'framer-motion';
import * as THREE from 'three';
// iPhone Model Component
function IPhoneModel() {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (groupRef.current) {
      // Subtle floating animation
      groupRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.02;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Phone Body */}
      <RoundedBox args={[2.8, 5.8, 0.3]} radius={0.4} smoothness={4}>
        <meshStandardMaterial 
          color="#1a1a1a" 
          metalness={0.9} 
          roughness={0.1}
          envMapIntensity={1}
        />
      </RoundedBox>

      {/* Frame */}
      <RoundedBox args={[2.75, 5.75, 0.02]} radius={0.38} smoothness={4} position={[0, 0, 0.16]}>
        <meshStandardMaterial 
          color="#2a2a2a" 
          metalness={1} 
          roughness={0.05}
        />
      </RoundedBox>

      {/* Screen */}
      <RoundedBox args={[2.65, 5.65, 0.01]} radius={0.35} smoothness={4} position={[0, 0, 0.17]}>
        <meshStandardMaterial 
          color="#000" 
          metalness={0} 
          roughness={0.2}
        />
      </RoundedBox>

      {/* Screen Content (HTML) */}
      <group position={[0, 0, 0.18]}>
        <mesh position={[0, 0, 0]}>
          <planeGeometry args={[2.5, 5.4]} />
          <meshBasicMaterial transparent opacity={0} />
        </mesh>
      </group>

      {/* Dynamic Island */}
      <mesh position={[0, 2.5, 0.18]}>
        <capsuleGeometry args={[0.12, 0.4, 4, 8]} />
        <meshStandardMaterial color="#000" />
      </mesh>

      {/* Side Buttons */}
      {/* Volume Up */}
      <mesh position={[-1.42, 0.8, 0]}>
        <boxGeometry args={[0.04, 0.25, 0.08]} />
        <meshStandardMaterial color="#1a1a1a" metalness={0.8} roughness={0.2} />
      </mesh>
      {/* Volume Down */}
      <mesh position={[-1.42, 0.4, 0]}>
        <boxGeometry args={[0.04, 0.25, 0.08]} />
        <meshStandardMaterial color="#1a1a1a" metalness={0.8} roughness={0.2} />
      </mesh>
      {/* Power */}
      <mesh position={[1.42, 0.6, 0]}>
        <boxGeometry args={[0.04, 0.35, 0.08]} />
        <meshStandardMaterial color="#1a1a1a" metalness={0.8} roughness={0.2} />
      </mesh>

      {/* Camera Bump (Back) */}
      <RoundedBox args={[1.2, 1.4, 0.1]} radius={0.2} smoothness={4} position={[0.6, 1.8, -0.2]}>
        <meshStandardMaterial 
          color="#1a1a1a" 
          metalness={0.9} 
          roughness={0.1}
        />
      </RoundedBox>

      {/* Camera Lenses */}
      {[
        [0.3, 2.2],
        [0.9, 2.2],
        [0.6, 1.5],
      ].map(([x, y], i) => (
        <mesh key={i} position={[x, y, -0.26]}>
          <cylinderGeometry args={[0.18, 0.18, 0.05, 32]} />
          <meshStandardMaterial 
            color="#0a0a0a" 
            metalness={0.95} 
            roughness={0.05}
          />
          {/* Lens Glass */}
          <mesh position={[0, 0, 0.03]}>
            <cylinderGeometry args={[0.14, 0.14, 0.02, 32]} />
            <meshStandardMaterial 
              color="#1a1a3a" 
              metalness={1} 
              roughness={0}
              transparent
              opacity={0.8}
            />
          </mesh>
        </mesh>
      ))}

      {/* Reflection Plane */}
      <mesh position={[0, 0, 0.19]}>
        <planeGeometry args={[2.5, 5.4]} />
        <meshBasicMaterial 
          transparent
          opacity={0.03}
          color="#fff"
        />
      </mesh>
    </group>
  );
}

// Scene Component
function Scene() {
  return (
    <>
      <ambientLight intensity={0.4} />
      <spotLight 
        position={[10, 10, 10]} 
        angle={0.15} 
        penumbra={1} 
        intensity={1}
        castShadow
      />
      <pointLight position={[-10, -10, -10]} intensity={0.3} />
      
      <PresentationControls
        global
        rotation={[0, 0, 0]}
        polar={[-0.4, 0.4]}
        azimuth={[-0.6, 0.6]}
        snap
      >
        <Float
          rotationIntensity={0.4}
          floatIntensity={0.5}
          speed={2}
        >
          <IPhoneModel />
        </Float>
      </PresentationControls>
      
      <ContactShadows 
        position={[0, -3.5, 0]} 
        opacity={0.3} 
        scale={20} 
        blur={2.5} 
        far={4} 
      />
      
      <Environment preset="city" />
    </>
  );
}

// Main Export Component
export function IPhone3D() {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoaded(true), 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: isLoaded ? 1 : 0, scale: isLoaded ? 1 : 0.8 }}
      transition={{ duration: 1, ease: 'easeOut' }}
      className="w-full h-full min-h-[500px] lg:min-h-[600px]"
    >
      <Canvas
        camera={{ position: [0, 0, 8], fov: 45 }}
        gl={{ antialias: true, alpha: true }}
        style={{ background: 'transparent' }}
      >
        <Scene />
      </Canvas>
    </motion.div>
  );
}

export default IPhone3D;
