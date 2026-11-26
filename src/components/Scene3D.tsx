"use client";

import { useRef, useMemo, useEffect, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Preload } from "@react-three/drei";
import * as THREE from "three";

function GlowingTorusKnot({ mouse, scroll }: { mouse: { x: number; y: number }; scroll: number }) {
  const meshRef = useRef<THREE.Mesh>(null);
  const glowRef = useRef<THREE.Mesh>(null);
  
  useFrame((state, delta) => {
    if (!meshRef.current || !glowRef.current) return;
    
    meshRef.current.rotation.x += delta * 0.1;
    meshRef.current.rotation.y += delta * 0.06;
    glowRef.current.rotation.x = meshRef.current.rotation.x;
    glowRef.current.rotation.y = meshRef.current.rotation.y;
    
    const targetRotX = mouse.y * 0.3;
    const targetRotY = mouse.x * 0.3;
    meshRef.current.rotation.x += (targetRotX - meshRef.current.rotation.x) * 0.02;
    meshRef.current.rotation.y += (targetRotY - meshRef.current.rotation.y) * 0.02;
    
    const floatY = Math.sin(state.clock.elapsedTime * 0.4) * 0.12;
    const floatX = Math.sin(state.clock.elapsedTime * 0.25) * 0.08;
    meshRef.current.position.y = floatY - scroll * 0.0012;
    meshRef.current.position.x = 2.2 + floatX;
    glowRef.current.position.copy(meshRef.current.position);
  });

  return (
    <Float speed={1.2} rotationIntensity={0.2} floatIntensity={0.2}>
      <group position={[2.2, 0.3, 0]}>
        <mesh ref={glowRef} scale={1.55}>
          <torusKnotGeometry args={[1, 0.3, 64, 16, 2, 3]} />
          <meshBasicMaterial color="#c8ff00" transparent opacity={0.06} />
        </mesh>
        
        <mesh ref={meshRef} scale={1.5}>
          <torusKnotGeometry args={[1, 0.3, 64, 16, 2, 3]} />
          <meshStandardMaterial
            color="#0a0a0a"
            emissive="#c8ff00"
            emissiveIntensity={0.25}
            metalness={0.95}
            roughness={0.15}
          />
        </mesh>
      </group>
    </Float>
  );
}

function FloatingParticles({ count = 30, mouse, scroll }: { count?: number; mouse: { x: number; y: number }; scroll: number }) {
  const meshRef = useRef<THREE.InstancedMesh>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);
  
  const particles = useMemo(() => {
    return Array.from({ length: count }, () => ({
      position: [
        (Math.random() - 0.3) * 14,
        (Math.random() - 0.5) * 10,
        (Math.random() - 0.5) * 10 - 3,
      ] as [number, number, number],
      scale: Math.random() * 0.05 + 0.015,
      speed: Math.random() * 0.3 + 0.15,
      offset: Math.random() * Math.PI * 2,
    }));
  }, [count]);

  useFrame((state) => {
    if (!meshRef.current) return;
    
    particles.forEach((particle, i) => {
      const t = state.clock.elapsedTime * particle.speed + particle.offset;
      
      dummy.position.set(
        particle.position[0] + Math.sin(t) * 0.4 + mouse.x * 0.6,
        particle.position[1] + Math.cos(t * 0.6) * 0.3 - scroll * 0.0008,
        particle.position[2] + Math.sin(t * 0.4) * 0.3
      );
      dummy.scale.setScalar(particle.scale);
      dummy.updateMatrix();
      meshRef.current!.setMatrixAt(i, dummy.matrix);
    });
    
    meshRef.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={meshRef} args={[undefined, undefined, count]}>
      <sphereGeometry args={[1, 6, 6]} />
      <meshBasicMaterial color="#c8ff00" transparent opacity={0.5} />
    </instancedMesh>
  );
}

function WireframeIcosahedron({ mouse, scroll }: { mouse: { x: number; y: number }; scroll: number }) {
  const meshRef = useRef<THREE.Mesh>(null);
  
  useFrame((state, delta) => {
    if (!meshRef.current) return;
    meshRef.current.rotation.y += delta * 0.03;
    meshRef.current.rotation.x += delta * 0.015;
    meshRef.current.rotation.z = mouse.x * 0.05;
    meshRef.current.position.y = -scroll * 0.0006;
  });

  return (
    <mesh ref={meshRef} scale={5} position={[-3, 0, -6]}>
      <icosahedronGeometry args={[1, 1]} />
      <meshBasicMaterial color="#c8ff00" wireframe transparent opacity={0.04} />
    </mesh>
  );
}

function Scene({ mouse, scroll }: { mouse: { x: number; y: number }; scroll: number }) {
  return (
    <>
      <color attach="background" args={["#050505"]} />
      <fog attach="fog" args={["#050505", 6, 18]} />
      
      <ambientLight intensity={0.3} />
      <directionalLight position={[5, 5, 5]} intensity={0.8} />
      <pointLight position={[0, 2, 4]} intensity={1.5} color="#c8ff00" />
      <pointLight position={[-3, -2, 2]} intensity={0.8} color="#c8ff00" />
      
      <GlowingTorusKnot mouse={mouse} scroll={scroll} />
      <FloatingParticles count={25} mouse={mouse} scroll={scroll} />
      <WireframeIcosahedron mouse={mouse} scroll={scroll} />
      
      <Preload all />
    </>
  );
}

export default function Scene3D() {
  const [mouse, setMouse] = useState({ x: 0, y: 0 });
  const [scroll, setScroll] = useState(0);
  const [isVisible, setIsVisible] = useState(true);
  const [isReady, setIsReady] = useState(false);
  const [shouldRender, setShouldRender] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;
    
    const timer = setTimeout(() => {
      setShouldRender(true);
      setTimeout(() => setIsReady(true), 50);
    }, 300);

    const handleMouseMove = (e: MouseEvent) => {
      setMouse({
        x: (e.clientX / window.innerWidth) * 2 - 1,
        y: -(e.clientY / window.innerHeight) * 2 + 1,
      });
    };

    const handleScroll = () => {
      setScroll(window.scrollY);
    };

    const handleVisibility = () => {
      setIsVisible(document.visibilityState === "visible");
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    window.addEventListener("scroll", handleScroll, { passive: true });
    document.addEventListener("visibilitychange", handleVisibility);

    return () => {
      clearTimeout(timer);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("scroll", handleScroll);
      document.removeEventListener("visibilitychange", handleVisibility);
    };
  }, []);

  const isMobile = typeof window !== "undefined" && window.innerWidth < 768;
  
  if (isMobile) {
    return null;
  }

  if (!shouldRender) {
    return (
      <div 
        ref={containerRef}
        className="fixed inset-0 pointer-events-none"
        style={{ zIndex: -1, background: "#050505" }}
      />
    );
  }

  return (
    <div 
      ref={containerRef}
      className={`fixed inset-0 pointer-events-none transition-opacity duration-700 ${isReady ? 'opacity-100' : 'opacity-0'}`}
      style={{ zIndex: -1 }}
    >
      <Canvas
        dpr={Math.min(typeof window !== "undefined" ? window.devicePixelRatio : 1, 1.5)}
        camera={{ position: [0, 0, 6], fov: 45 }}
        gl={{ 
          antialias: false,
          powerPreference: "high-performance",
          alpha: false,
        }}
        frameloop={isVisible ? "always" : "never"}
      >
        <Scene mouse={mouse} scroll={scroll} />
      </Canvas>
    </div>
  );
}
