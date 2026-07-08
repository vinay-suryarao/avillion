"use client";

import { useMemo, useRef, useState, useEffect, Suspense } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, ContactShadows, Environment, OrbitControls, Html, useGLTF, Center, Bounds, Resize } from "@react-three/drei";
import * as THREE from "three";
import styles from "./HeroCanvas.module.css";

function InteractiveControls() {
  const [isInteracting, setIsInteracting] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const timeoutRef = useRef(null);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPrefersReducedMotion(mediaQuery.matches);
    const handler = (e) => setPrefersReducedMotion(e.matches);
    
    if (mediaQuery.addEventListener) {
      mediaQuery.addEventListener("change", handler);
      return () => mediaQuery.removeEventListener("change", handler);
    }
  }, []);

  const handleStart = () => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setIsInteracting(true);
  };

  const handleEnd = () => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    timeoutRef.current = setTimeout(() => {
      setIsInteracting(false);
    }, 2500); // 2.5s delay before auto-rotate resumes
  };

  return (
    <OrbitControls
      autoRotate={!prefersReducedMotion && !isInteracting}
      autoRotateSpeed={1.5}
      enableZoom={false}
      enablePan={false}
      onStart={handleStart}
      onEnd={handleEnd}
    />
  );
}

function CarModel() {
  const { scene } = useGLTF("/models/car.glb");
  const [showAnnotations, setShowAnnotations] = useState(false);
  
  useEffect(() => {
    console.log("Loaded GLTF Scene:", scene);
  }, [scene]);

  return (
    <Float speed={2} rotationIntensity={0.2} floatIntensity={0.8} floatingRange={[-0.2, 0.2]}>
        <Center position={[0, 0.2, 0]}>
          {/* Resize normalizes the car to exactly 5 units on its longest side */}
          <Resize scale={5}>
            <primitive 
              object={scene} 
              onClick={(e) => {
                e.stopPropagation();
                setShowAnnotations(!showAnnotations);
              }}
              onPointerOver={(e) => {
                e.stopPropagation();
                document.body.style.cursor = 'pointer';
              }}
              onPointerOut={(e) => {
                e.stopPropagation();
                document.body.style.cursor = 'auto';
              }}
            />
          </Resize>

          {/* Window Hotspot (DuraCool) - Windshield area */}
          <Html occlude position={[0, 1.1, 0.5]} center zIndexRange={[100, 0]}>
            <div className={styles.annotation}>
              <div className={`${styles.annotationLine} ${showAnnotations ? styles.open : ''}`} />
              <div className={`${styles.annotationLabel} ${showAnnotations ? styles.open : ''}`}>
                <a href="https://duracool.in/" target="_blank" rel="noopener noreferrer" className={styles.annotationLink}>
                  DuraCool &mdash; Window Film &amp; Sun Protection
                </a>
              </div>
            </div>
          </Html>

          {/* Hood/Body Hotspot (DuraShield) - Front hood area */}
          <Html occlude position={[0, 0.6, 2.2]} center zIndexRange={[100, 0]}>
            <div className={styles.annotation}>
              <div className={`${styles.annotationLine} ${showAnnotations ? styles.open : ''}`} />
              <div className={`${styles.annotationLabel} ${showAnnotations ? styles.open : ''}`}>
                <a href="https://durashield-tau.vercel.app/" target="_blank" rel="noopener noreferrer" className={styles.annotationLink}>
                  DuraShield &mdash; Paint Protection Film (PPF)
                </a>
              </div>
            </div>
          </Html>
        </Center>
    </Float>
  );
}

// Fallback Loader Component
function Loader() {
  return (
    <Html center>
      <div className={styles.loaderFallback}>
        <div className={styles.loaderSpinner}></div>
      </div>
    </Html>
  );
}

export default function HeroCanvas() {
  return (
    <div className={styles.canvasWrap}>
      <div className={styles.protectedBadge}>
        Protected by DuraPoint
      </div>
      
      <Canvas camera={{ position: [5, 3, 8], fov: 30 }}>
        {/* Transparent background by default */}
        <ambientLight intensity={0.6} />
        <directionalLight position={[10, 10, 5]} intensity={2} color="#ffffff" castShadow />
        <directionalLight position={[-10, 10, -5]} intensity={1} color="#ffffff" />
        <spotLight position={[0, 10, 0]} intensity={1.5} color="#ffffff" />
        
        <Suspense fallback={<Loader />}>
          <InteractiveControls />
          
          {/* Car Model loaded via useGLTF */}
          <CarModel />
          
          {/* Environment reflection to make car look glossy */}
          <Environment preset="city" />
        </Suspense>
      </Canvas>
    </div>
  );
}
