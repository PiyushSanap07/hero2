import React, { useRef, useEffect } from 'react';
import gsap from 'gsap';

const CODE_FRAGMENTS = [
  "0x8F32A91",
  "Initializing Kernel Modules...",
  "> Deploying service instance-[8942]",
  "Connection established: TCP_PORT:8080",
  "SYS_ERROR: Stack overflow detected",
  "Resolving dependencies: [plasma-ui]",
  "const engine = new WebAppEngine()",
  "import { gsap } from 'gsap'",
  "function optimizeAssets() { return true; }",
  "// Compiling vertex shaders...",
  "Status: OK [200]",
  "Awaiting user input...",
  "10010101 01011010",
  "0xFF00FF 0x00FF88",
  "root@plasma-dev:~# tail -f /var/log/syslog"
];

const DataStreamBackground = ({ color = '#00FF88' }) => {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const streams = Array.from(container.children);
    
    // Set random initial positions, opacities, and blurs
    streams.forEach((stream) => {
      const top = Math.random() * 100; // 0-100%
      const blur = Math.random() * 8 + 1; // 1-9px blur
      const opacity = Math.random() * 0.25 + 0.05; // 0.05 - 0.3
      const scale = Math.random() * 0.5 + 0.5; // 0.5x - 1x
      const speedOffset = (Math.random() - 0.5) * 20;

      gsap.set(stream, {
        top: `${top}%`,
        left: `${Math.random() * 100}%`,
        filter: `blur(${blur}px)`,
        opacity: opacity,
        scale: scale,
        color: color
      });

      // Continuous horizontal drift
      gsap.to(stream, {
        x: `+=${window.innerWidth * 0.5 + speedOffset}`,
        duration: Math.random() * 40 + 60, // 60-100 seconds
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        delay: Math.random() * -60 // Start randomly in timeline
      });
      
      // Subtle pulse to opacity
      gsap.to(stream, {
        opacity: opacity * 1.5,
        duration: Math.random() * 5 + 3,
        repeat: -1,
        yoyo: true,
        ease: 'power1.inOut',
        delay: Math.random() * -10
      });
    });

  }, [color]);

  return (
    <div 
      ref={containerRef} 
      className="absolute inset-0 overflow-hidden pointer-events-none z-0"
      aria-hidden="true"
    >
      {[...Array(25)].map((_, i) => (
        <div 
          key={i} 
          className="absolute whitespace-nowrap font-mono text-sm md:text-base font-bold tracking-widest select-none"
        >
          {CODE_FRAGMENTS[Math.floor(Math.random() * CODE_FRAGMENTS.length)]}
        </div>
      ))}
    </div>
  );
};

export default DataStreamBackground;
