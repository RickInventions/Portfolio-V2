import { Canvas } from '@react-three/fiber';
import { OrbitControls, PerspectiveCamera } from '@react-three/drei';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { useRef } from 'react';
import * as THREE from 'three';

const KineticSculpture = () => {
  const groupRef = useRef<THREE.Group>(null);

  return (
    <group ref={groupRef}>
      {/* Central Gothic Arch Structure */}
      <mesh position={[0, 0, 0]} rotation={[0, 0, 0]}>
        <torusGeometry args={[2, 0.02, 16, 100, Math.PI]} />
        <meshStandardMaterial color="#C89B3C" emissive="#C89B3C" emissiveIntensity={0.3} />
      </mesh>

      {/* Rotating Gears */}
      {[0, 120, 240].map((angle, i) => (
        <group key={i} rotation={[0, 0, (angle * Math.PI) / 180]}>
          <mesh position={[1.5, 0, 0]}>
            <torusGeometry args={[0.5, 0.02, 8, 32]} />
            <meshStandardMaterial color="#7FDBDA" emissive="#7FDBDA" emissiveIntensity={0.2} />
          </mesh>
        </group>
      ))}

      {/* Wireframe Industrial Beams */}
      <mesh position={[0, 2, 0]}>
        <boxGeometry args={[0.05, 4, 0.05]} />
        <meshStandardMaterial color="#C89B3C" wireframe />
      </mesh>
      <mesh position={[0, -2, 0]}>
        <boxGeometry args={[0.05, 4, 0.05]} />
        <meshStandardMaterial color="#C89B3C" wireframe />
      </mesh>

      {/* Orbiting Particles */}
      {Array.from({ length: 12 }).map((_, i) => {
        const angle = (i * Math.PI * 2) / 12;
        const radius = 3;
        return (
          <mesh
            key={i}
            position={[
              Math.cos(angle) * radius,
              Math.sin(angle) * radius * 0.3,
              Math.sin(angle) * radius,
            ]}
          >
            <sphereGeometry args={[0.03, 8, 8]} />
            <meshStandardMaterial color="#7FDBDA" emissive="#7FDBDA" emissiveIntensity={0.5} />
          </mesh>
        );
      })}
    </group>
  );
};

const Scene = () => {
  return (
    <>
      <PerspectiveCamera makeDefault position={[0, 0, 8]} />
      <OrbitControls
        enableZoom={false}
        enablePan={false}
        autoRotate
        autoRotateSpeed={0.5}
        minPolarAngle={Math.PI / 2.5}
        maxPolarAngle={Math.PI / 1.5}
      />
      
      <ambientLight intensity={0.2} />
      <pointLight position={[10, 10, 10]} intensity={0.5} color="#C89B3C" />
      <pointLight position={[-10, -10, -10]} intensity={0.3} color="#7FDBDA" />
      
      <KineticSculpture />
    </>
  );
};

interface HeroProps {
  owner: {
    tagline: string;
    bio: string;
  };
}

export const Hero = ({ owner }: HeroProps) => {
  const scrollToProjects = () => {
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* 3D Background */}
      <div className="absolute inset-0 opacity-40">
        <Canvas>
          <Scene />
        </Canvas>
      </div>

      {/* Content */}
      <div className="relative z-10 text-center max-w-4xl mx-auto px-6">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-6xl md:text-8xl lg:text-9xl font-display mb-8 tracking-wider"
        >
          {owner.tagline}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-12 leading-relaxed"
        >
          {owner.bio}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <Button
            onClick={scrollToProjects}
            size="lg"
            className="hero-button stamped font-ui text-lg px-8 py-6 transition-all duration-300 hover:-translate-y-1 hover:primary-glow"
          >
            VIEW THE ARCHITECTURE
          </Button>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <div className="w-6 h-10 border border-muted rounded-full flex items-start justify-center p-2">
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-1 h-3 bg-primary rounded-full"
          />
        </div>
      </motion.div>
    </section>
  );
};
