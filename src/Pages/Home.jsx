import { useState, useEffect, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Sphere, Stars, OrbitControls, Text, MeshWobbleMaterial } from "@react-three/drei";
import * as THREE from "three";
import gsap from "gsap";

// 3D Floating Sphere Component
const FloatingSphere = ({ position, scale, color, speed = 1 }) => {
  const mesh = useRef();
  useFrame(({ clock }) => {
    mesh.current.rotation.x = clock.getElapsedTime() * 0.3 * speed;
    mesh.current.rotation.y = clock.getElapsedTime() * 0.5 * speed;
    mesh.current.position.y +=
      Math.sin(clock.getElapsedTime() * speed + position[0]) * 0.003;
    mesh.current.position.x +=
      Math.cos(clock.getElapsedTime() * speed + position[1]) * 0.0015;
  });
  return (
    <mesh ref={mesh} position={position} scale={scale} castShadow>
      <sphereGeometry args={[1, 64, 64]} />
      <meshStandardMaterial
        color={color}
        roughness={0.3}
        metalness={0.8}
        emissive={color}
        emissiveIntensity={0.3}
      />
    </mesh>
  );
};

// Holographic Ring Component
const HolographicRing = ({ position, scale, speed = 1 }) => {
  const mesh = useRef();
  useFrame(({ clock }) => {
    mesh.current.rotation.z = clock.getElapsedTime() * 0.5 * speed;
  });
  return (
    <mesh ref={mesh} position={position} scale={scale}>
      <torusGeometry args={[1, 0.1, 16, 100]} />
      <meshStandardMaterial
        color="#00ffff"
        emissive="#00ffff"
        emissiveIntensity={0.8}
        wireframe={false}
      />
    </mesh>
  );
};

// Glowing Particles
const GlowingParticles = () => {
  const particles = useRef();
  const count = 100;

  useEffect(() => {
    const geometry = new THREE.BufferGeometry();
    const positions = new Float32Array(count * 3);

    for (let i = 0; i < count * 3; i++) {
      positions[i] = (Math.random() - 0.5) * 20;
    }

    geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    particles.current.geometry = geometry;
  }, []);

  useFrame(({ clock }) => {
    particles.current.rotation.y = clock.getElapsedTime() * 0.05;
  });

  return (
    <points ref={particles}>
      <bufferGeometry />
      <pointsMaterial size={0.15} color="#00ffff" sizeAttenuation transparent />
    </points>
  );
};

// Main 3D Scene
const Scene3D = () => {
  return (
    <Canvas className="fixed inset-0 -z-10" camera={{ position: [0, 0, 8] }}>
      <ambientLight intensity={0.4} />
      <pointLight position={[10, 10, 10]} intensity={1} />
      <pointLight position={[-10, -10, 10]} intensity={0.6} color="#00ffff" />
      <pointLight position={[0, 10, -10]} intensity={0.8} color="#ff00ff" />

      <Stars radius={200} depth={100} count={5000} factor={6} saturation={0} fade />

      {/* Main rotating spheres */}
      <FloatingSphere
        position={[3, 0, -8]}
        scale={[1.2, 1.2, 1.2]}
        color="#ff00ff"
        speed={1.2}
      />
      <FloatingSphere
        position={[-3, 0, -8]}
        scale={[1.2, 1.2, 1.2]}
        color="#00ffff"
        speed={0.9}
      />
      <FloatingSphere
        position={[0, 3, -10]}
        scale={[0.8, 0.8, 0.8]}
        color="#00ff00"
        speed={1.5}
      />

      {/* Holographic rings */}
      <HolographicRing position={[3, 0, -8]} scale={[2, 2, 2]} speed={1} />
      <HolographicRing position={[-3, 0, -8]} scale={[2, 2, 2]} speed={-0.8} />

      {/* Glowing particles */}
      <GlowingParticles />

      <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={0.5} />
    </Canvas>
  );
};

// Glitch Text Effect
const GlitchText = ({ text }) => {
  const [glitch, setGlitch] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setGlitch(true);
      setTimeout(() => setGlitch(false), 100);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className={`relative ${glitch ? "animate-pulse" : ""}`}>
      <div className="relative inline-block">
        <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold leading-tight">
          {text}
        </h1>
        {glitch && (
          <>
            <h1 className="absolute top-0 left-2 text-4xl sm:text-5xl lg:text-7xl font-bold text-cyan-500 opacity-50 mix-blend-screen">
              {text}
            </h1>
            <h1 className="absolute top-1 -left-2 text-4xl sm:text-5xl lg:text-7xl font-bold text-pink-500 opacity-50 mix-blend-screen">
              {text}
            </h1>
          </>
        )}
      </div>
    </div>
  );
};

// Main Component
const Home = () => {
  const contentRef = useRef();
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
      if (contentRef.current) {
        contentRef.current.style.transform = `translateY(${window.scrollY * 0.2}px)`;
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    gsap.from(contentRef.current, {
      y: 100,
      opacity: 0,
      duration: 1.5,
      ease: "power3.out",
    });
  }, []);

  const socialLinks = [
    { label: "Facebook", icon: "f" },
    { label: "Twitter", icon: "𝕏" },
    { label: "Instagram", icon: "◆" },
    { label: "LinkedIn", icon: "in" },
  ];

  return (
    <div className="min-h-screen relative overflow-hidden bg-black text-white">
      {/* 3D Background */}
      <Scene3D />

      {/* Animated gradient overlay */}
      <div className="fixed inset-0 -z-5 opacity-30">
        <div className="absolute inset-0 bg-gradient-to-b from-purple-900/20 via-black to-cyan-900/20 animate-pulse"></div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen px-4 py-12">
        <div ref={contentRef} className="text-center max-w-3xl">
          {/* Label */}
          <div className="mb-8 flex justify-center">
            <div className="px-6 py-2 rounded-full border border-cyan-500/50 bg-cyan-500/10 backdrop-blur-sm">
              <span className="text-sm font-semibold text-cyan-400 uppercase tracking-widest">
                ► Welcome to my digital realm
              </span>
            </div>
          </div>

          {/* Main Title with Glitch Effect */}
          <div className="mb-8">
            <p className="text-lg sm:text-xl text-gray-300 mb-4">Hi, I'm</p>
            <GlitchText text="NAIM" />
          </div>

          {/* Animated subtitle */}
          <div className="mb-8">
            <div className="inline-block">
              <div className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-2">
                <span className="bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent animate-pulse">
                  Web Developer & Creative Technologist
                </span>
              </div>
              <div className="h-1 w-full bg-gradient-to-r from-cyan-500 to-pink-500 rounded-full mb-6"></div>
            </div>
          </div>

          {/* Description */}
          <p className="text-base sm:text-lg text-gray-300 mb-12 leading-relaxed max-w-2xl mx-auto">
            Crafting immersive, futuristic digital experiences with cutting-edge
            technology. Building web applications that transcend reality.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-6 justify-center mb-12">
            <button className="group px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-500 text-black font-bold rounded-lg hover:shadow-[0_0_20px_rgba(0,255,255,0.5)] transition-all duration-300 transform hover:scale-110">
              <span className="flex items-center gap-2 justify-center">
                View Portfolio
                <span className="group-hover:translate-x-1 transition-transform">→</span>
              </span>
            </button>

            <button className="group px-8 py-4 border-2 border-cyan-500 text-cyan-400 font-bold rounded-lg hover:bg-cyan-500/10 hover:shadow-[0_0_20px_rgba(0,255,255,0.3)] transition-all duration-300 backdrop-blur-sm">
              <span className="flex items-center gap-2 justify-center">
                ◆ Get In Touch
              </span>
            </button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-6 mb-12 px-4">
            {[
              { num: "50+", label: "Projects" },
              { num: "30+", label: "Clients" },
              { num: "5+", label: "Years Exp" },
            ].map((stat, i) => (
              <div
                key={i}
                className="p-4 rounded-lg border border-cyan-500/30 bg-cyan-500/5 backdrop-blur-sm hover:border-cyan-500/60 hover:bg-cyan-500/10 transition-all duration-300"
              >
                <p className="text-2xl sm:text-3xl font-bold text-cyan-400">
                  {stat.num}
                </p>
                <p className="text-xs sm:text-sm text-gray-400">{stat.label}</p>
              </div>
            ))}
          </div>

          {/* Social Links */}
          <div className="flex justify-center gap-4">
            {socialLinks.map((link, i) => (
              <button
                key={i}
                className="w-12 h-12 rounded-lg border border-cyan-500/40 bg-cyan-500/5 backdrop-blur-sm hover:border-cyan-500 hover:bg-cyan-500/20 hover:shadow-[0_0_20px_rgba(0,255,255,0.4)] transition-all duration-300 flex items-center justify-center text-cyan-400 font-bold hover:text-cyan-200 group"
              >
                <span className="group-hover:scale-125 transition-transform">
                  {link.icon}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Floating Elements */}
      <div className="fixed bottom-12 left-12 w-24 h-24 rounded-full border-2 border-cyan-500/30 animate-spin" style={{ animationDuration: "8s" }}></div>
      <div className="fixed top-32 right-12 w-32 h-32 rounded-full border-2 border-pink-500/20 animate-spin" style={{ animationDuration: "12s", animationDirection: "reverse" }}></div>

      {/* Scroll Indicator */}
      <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-20">
        <div className="flex flex-col items-center gap-2 text-cyan-400 animate-bounce">
          <span className="text-xs font-semibold">Scroll to explore</span>
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </div>
    </div>
  );
};

export default Home;