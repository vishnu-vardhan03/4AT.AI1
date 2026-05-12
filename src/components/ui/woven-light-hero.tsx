import React, { useRef, useEffect, useState } from 'react';
import { motion, useAnimation } from 'framer-motion';
import * as THREE from 'three';

const CANVAS_DURATION = 30000; // 30 seconds for particle canvas

export const WovenLightHero = () => {
  const textControls = useAnimation();
  const buttonControls = useAnimation();
  const [showVideo, setShowVideo] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    textControls.start(i => ({
      opacity: 1,
      y: 0,
      transition: { delay: i * 0.12 + 0.6, duration: 1, ease: [0.2, 0.65, 0.3, 0.9] }
    }));
    buttonControls.start({ opacity: 1, transition: { delay: 2, duration: 1 } });
  }, [textControls, buttonControls]);

  // Show canvas first, then switch to video after CANVAS_DURATION
  useEffect(() => {
    const timer = setTimeout(() => setShowVideo(true), CANVAS_DURATION);
    return () => clearTimeout(timer);
  }, []);

  // When video becomes visible, play it from start at 1.5x speed
  useEffect(() => {
    if (showVideo && videoRef.current) {
      videoRef.current.currentTime = 0;
      videoRef.current.playbackRate = 1.5;
      videoRef.current.play();
    }
  }, [showVideo]);

  // When video ends, switch back to canvas, wait, then show video again
  const handleVideoEnded = () => {
    setShowVideo(false);
    setTimeout(() => setShowVideo(true), CANVAS_DURATION);
  };

  const headline = "Transform Finance & Audit with Intelligent Automation";
  const words = headline.split(" ");
  return <section className="relative flex h-screen w-full flex-col items-center justify-center overflow-hidden bg-background">
      {/* Particle canvas — fades out when video is active */}
      <div className={`absolute inset-0 transition-opacity duration-1000 ${showVideo ? 'opacity-0' : 'opacity-100'}`}>
        <WovenCanvas active={!showVideo} />
      </div>

      {/* 43th video — fades in when active, plays once fully then hands back */}
      <div className={`absolute inset-0 transition-opacity duration-1000 ${showVideo ? 'opacity-100' : 'opacity-0'}`}>
        <video
          ref={(el) => {
            (videoRef as React.MutableRefObject<HTMLVideoElement | null>).current = el;
            if (el) el.playbackRate = 1.5;
          }}
          src="/lovable-uploads/43th video.mp4"
          className="w-full h-full object-cover"
          muted
          playsInline
          onEnded={handleVideoEnded}
        />
        <div className="absolute inset-0 bg-black/50" />
      </div>

      <div className="relative z-10 text-center px-4 max-w-5xl">
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-foreground leading-tight">
          {words.map((word, i) => <React.Fragment key={i}>
              <motion.span custom={i} initial={{
            opacity: 0,
            y: 40
          }} animate={textControls} className="inline-block">
                {word}
              </motion.span>
              {i < words.length - 1 && <span>&nbsp;</span>}
            </React.Fragment>)}
        </h1>
        <motion.p custom={words.length} initial={{
        opacity: 0,
        y: 20
      }} animate={textControls} className="mx-auto mt-6 max-w-4xl text-lg md:text-xl font-sans text-primary/90 bg-card/30 backdrop-blur-sm px-6 py-4 rounded-2xl border border-border/50">
          Faster closes, smarter insights, and risk-proof operations — powered by AI.
        </motion.p>
        <motion.div initial={{
        opacity: 0
      }} animate={buttonControls} className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
          <button
            className="rounded-full bg-primary px-8 py-3 font-semibold text-primary-foreground transition-all hover:opacity-90 font-sans"
            onClick={() => document.getElementById('what-is-4at')?.scrollIntoView({ behavior: 'smooth' })}
          >
            Get Started
          </button>
          <button
            className="rounded-full border border-border bg-card/30 px-8 py-3 font-semibold text-foreground backdrop-blur-sm transition-all hover:bg-card/50 font-sans"
            onClick={() => window.open('https://forms.gle/RrQuym4jQbPUoiBR9', '_blank')}
          >
            Schedule a Demo
          </button>
        </motion.div>
      </div>
    </section>;
};
const WovenCanvas = ({ active }: { active: boolean }) => {
  const mountRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number>(0);
  const animateFnRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    if (!mountRef.current) return;
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    camera.position.z = 5;
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    mountRef.current.appendChild(renderer.domElement);

    const mouse = new THREE.Vector2(0, 0);
    const clock = new THREE.Clock();
    const particleCount = 35000;
    const positions = new Float32Array(particleCount * 3);
    const originalPositions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);
    const velocities = new Float32Array(particleCount * 3);
    const geometry = new THREE.BufferGeometry();
    const torusKnot = new THREE.TorusKnotGeometry(1.5, 0.5, 200, 32);
    for (let i = 0; i < particleCount; i++) {
      const vertexIndex = i % torusKnot.attributes.position.count;
      const x = torusKnot.attributes.position.getX(vertexIndex);
      const y = torusKnot.attributes.position.getY(vertexIndex);
      const z = torusKnot.attributes.position.getZ(vertexIndex);
      positions[i * 3] = x; positions[i * 3 + 1] = y; positions[i * 3 + 2] = z;
      originalPositions[i * 3] = x; originalPositions[i * 3 + 1] = y; originalPositions[i * 3 + 2] = z;
      const color = new THREE.Color();
      color.setHSL(0.5 + Math.random() * 0.15, 0.8, 0.6);
      colors[i * 3] = color.r; colors[i * 3 + 1] = color.g; colors[i * 3 + 2] = color.b;
      velocities[i * 3] = 0; velocities[i * 3 + 1] = 0; velocities[i * 3 + 2] = 0;
    }
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    const material = new THREE.PointsMaterial({
      size: 0.02, vertexColors: true,
      blending: THREE.AdditiveBlending, transparent: true, opacity: 0.8
    });
    const points = new THREE.Points(geometry, material);
    scene.add(points);

    const handleMouseMove = (e: MouseEvent) => {
      mouse.x = e.clientX / window.innerWidth * 2 - 1;
      mouse.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener('mousemove', handleMouseMove, { passive: true });

    const mouseWorld = new THREE.Vector3();
    const currentPos = new THREE.Vector3();
    const originalPos = new THREE.Vector3();
    const velocity = new THREE.Vector3();
    const direction = new THREE.Vector3();
    const returnForce = new THREE.Vector3();

    const animate = () => {
      rafRef.current = requestAnimationFrame(animate);
      const elapsedTime = clock.getElapsedTime();
      mouseWorld.set(mouse.x * 3, mouse.y * 3, 0);
      for (let i = 0; i < particleCount; i++) {
        const ix = i * 3, iy = i * 3 + 1, iz = i * 3 + 2;
        currentPos.set(positions[ix], positions[iy], positions[iz]);
        originalPos.set(originalPositions[ix], originalPositions[iy], originalPositions[iz]);
        velocity.set(velocities[ix], velocities[iy], velocities[iz]);
        const dist = currentPos.distanceTo(mouseWorld);
        if (dist < 1.5) {
          const force = (1.5 - dist) * 0.01;
          direction.subVectors(currentPos, mouseWorld).normalize().multiplyScalar(force);
          velocity.add(direction);
        }
        returnForce.subVectors(originalPos, currentPos).multiplyScalar(0.001);
        velocity.add(returnForce);
        velocity.multiplyScalar(0.95);
        positions[ix] += velocity.x; positions[iy] += velocity.y; positions[iz] += velocity.z;
        velocities[ix] = velocity.x; velocities[iy] = velocity.y; velocities[iz] = velocity.z;
      }
      geometry.attributes.position.needsUpdate = true;
      points.rotation.y = elapsedTime * 0.05;
      renderer.render(scene, camera);
    };
    animateFnRef.current = animate;
    animate();

    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(rafRef.current);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      if (mountRef.current?.contains(renderer.domElement))
        mountRef.current.removeChild(renderer.domElement);
      geometry.dispose(); material.dispose(); renderer.dispose();
    };
  }, []);

  // Pause when hidden, resume when visible
  useEffect(() => {
    if (active) {
      animateFnRef.current?.();
    } else {
      cancelAnimationFrame(rafRef.current);
    }
  }, [active]);

  return <div ref={mountRef} className="absolute inset-0 z-0" />;
};