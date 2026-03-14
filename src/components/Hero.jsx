import React, { useRef, useEffect, useState } from 'react';
import gsap from 'gsap';
import MatrixRain from './MatrixRain';
import DataStreamBackground from './DataStreamBackground';

/* ─── theme token sets ─────────────────────── */
const DARK = {
  gridLines: '#0d2e1a',
  scan: '#00FF88',
  accentColor: '#00FF88',
  vigBg: 'rgba(0,0,0,',
  h1Color: 'rgba(255,255,255,1)',
  subColor: 'rgba(255,255,255,0.7)',
  outlineBdr: 'rgba(0,255,136,0.3)',
  outlineTxt: '#00FF88',
};

const LIGHT = {
  gridLines: '#0d2e1a',
  scan: '#00FF88',
  accentColor: '#00CC6A',
  vigBg: 'rgba(249,250,251,',
  h1Color: 'rgba(17,24,39,1)',
  subColor: '#4B5563',
  outlineBdr: 'rgba(0,204,106,0.3)',
  outlineTxt: '#00CC6A',
};

function useDarkMode() {
  const [dark, setDark] = useState(
    () => document.documentElement.classList.contains('dark')
  );
  useEffect(() => {
    const obs = new MutationObserver(() =>
      setDark(document.documentElement.classList.contains('dark'))
    );
    obs.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
    return () => obs.disconnect();
  }, []);
  return dark;
}

const terminalLines = [
  "Deploying website...",
  "Running performance tests...",
  "Lighthouse score: 100",
  "Optimizing assets...",
  "Deployment successful"
];

const Hero = ({ loading }) => {
  const wrapRef = useRef(null);
  const contentWrapRef = useRef(null);
  const leftColRef = useRef(null);
  const terminalRef = useRef(null);
  const textLinesRef = useRef([]);
  const cursorRef = useRef(null);
  const animatedRef = useRef(false);

  const isDark = useDarkMode();
  const T = isDark ? DARK : LIGHT;

  useEffect(() => {
    if (loading) return;
    if (animatedRef.current) return;
    animatedRef.current = true;

    const tl = gsap.timeline({ defaults: { ease: 'power2.out' } });

    // Initial state
    const leftElements = Array.from(leftColRef.current.children);
    gsap.set(leftElements, { y: 30, opacity: 0 });
    gsap.set(terminalRef.current, { x: 50, opacity: 0, scale: 0.95 });
    gsap.set(textLinesRef.current, { opacity: 0 });

    // Animate Left Column
    tl.to(leftElements, {
      y: 0,
      opacity: 1,
      duration: 1,
      stagger: 0.15,
      ease: 'back.out(1.7)'
    });

    // Animate Terminal in
    tl.to(terminalRef.current, {
      x: 0,
      opacity: 1,
      scale: 1,
      duration: 1,
      ease: 'expo.out'
    }, "-=0.2");

    // Set Base 3D Rotations for Symmetrical V-Shape Illusion
    // Hinge at the center of the screen
    gsap.set(leftColRef.current, { rotationY: 20, rotationX: 2, transformOrigin: 'right center' });
    gsap.set(terminalRef.current, { rotationY: -20, rotationX: 2, transformOrigin: 'left center' });

    // Continuous 3D Floating Effect for Left Column
    gsap.to(leftColRef.current, {
      y: -10,
      rotationY: 22,
      rotationX: 4,
      duration: 5,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut'
    });

    // Continuous 3D Floating Effect for Right Column (Terminal)
    gsap.to(terminalRef.current, {
      y: -15,
      rotationY: -22,
      rotationX: 4,
      duration: 6,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut'
    });

    // Typewriter effect inside terminal
    terminalLines.forEach((line, index) => {
      const lineEl = textLinesRef.current[index];
      if (!lineEl) return;

      const chars = line.split('');
      lineEl.innerHTML = ''; // Clear initial text
      gsap.set(lineEl, { opacity: 1 });

      const charSpanTl = gsap.timeline({ delay: 1 + (index * 1.5) });

      chars.forEach((char) => {
        const span = document.createElement('span');
        span.textContent = char;
        span.style.opacity = '0';
        lineEl.appendChild(span);

        charSpanTl.to(span, {
          opacity: 1,
          duration: 0.02,
          ease: 'none'
        }, "+=0.03");
      });

      // Move cursor to current line
      tl.add(() => {
        if (cursorRef.current && lineEl) {
          lineEl.appendChild(cursorRef.current);
        }
      }, 1 + (index * 1.5));
    });

  }, [loading]);

  return (
    <section
      ref={wrapRef}
      className={`relative min-h-screen overflow-hidden flex items-center justify-center pt-36 pb-12 transition-colors duration-700 ${isDark ? 'bg-black' : 'bg-primary'}`}
    >
      {/* ── Background Effects ── */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-40">
        <MatrixRain isDark={isDark} color={T.accentColor} />
        <DataStreamBackground color={T.accentColor} />
      </div>

      {/* ── Radial Vignette ── */}
      <div
        className="absolute inset-0 z-[1] pointer-events-none"
        style={{
          background: `radial-gradient(ellipse 80% 80% at 50% 50%, ${T.vigBg}0.1) 0%, ${T.vigBg}0.7) 60%, ${T.vigBg}1) 100%)`
        }}
      />

      <div className="absolute inset-0 z-[2] flex justify-center items-center pointer-events-none opacity-50">
        <div className="w-[80vw] h-[80vh] rounded-full blur-[120px] bg-[#00FF88] opacity-10 dark:opacity-5 mix-blend-screen translate-x-1/4" />
      </div>

      {/* ── Main Content Container ── */}
      <div className="relative z-10 w-full flex flex-col items-center">

        {/* V-Shape Illusion Area */}
        <div className="w-full max-w-7xl px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 md:gap-20 items-center perspective-[2000px] mb-12">

          {/* Left Column: Text (Inside V-Shape) */}
          <div ref={leftColRef} className="flex flex-col items-start text-left" style={{ transformStyle: 'preserve-3d' }}>
            <h1 className="font-heading font-black leading-[1.05] tracking-tight mb-6"
              style={{ fontSize: 'clamp(3.5rem, 6.5vw, 6rem)', color: T.h1Color }}>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00FF88] to-[#00CC6A] drop-shadow-[0_0_20px_rgba(0,255,136,0.3)]">
                Crafting Code
              </span><br />
              for a Better Web
            </h1>

            <p className="max-w-xl font-body text-lg md:text-xl leading-relaxed" style={{ color: T.subColor }}>
              Building powerful, high-performance websites and digital experiences driven by modern architecture and flawless design.
            </p>
          </div>

          {/* Right Column: Terminal Window (Inside V-Shape) */}
          <div className="relative w-full h-[400px] lg:h-[500px]" style={{ transformStyle: 'preserve-3d' }}>
            <div
              ref={terminalRef}
              className="terminal-glass w-full h-full rounded-2xl overflow-hidden flex flex-col relative z-20"
            >
              {/* Terminal Header */}
              <div className="h-12 border-b border-[#00FF88]/20 bg-black/40 flex items-center px-4 backdrop-blur-md">
                <div className="flex gap-2">
                  <div className="w-3 h-3 rounded-full bg-[#FF5F56]" />
                  <div className="w-3 h-3 rounded-full bg-[#FFBD2E]" />
                  <div className="w-3 h-3 rounded-full bg-[#27C93F]" />
                </div>
                <div className="mx-auto text-xs font-mono text-[#00FF88]/70 tracking-widest">
                  bash ~ deploy.sh
                </div>
              </div>

              {/* Terminal Body */}
              <div className="flex-1 p-6 font-mono text-sm md:text-base text-[#00FF88] flex flex-col gap-3 overflow-hidden">
                <div className="text-[#00FF88]/50 mb-2">
                  $ init plasma-engine --production
                </div>
                {terminalLines.map((line, i) => (
                  <div key={i} className="flex">
                    <span className="text-[#00FF88]/50 mr-2">{'>'}</span>
                    <span
                      ref={el => textLinesRef.current[i] = el}
                      className="relative"
                    >
                      {line}
                    </span>
                  </div>
                ))}
                <div ref={cursorRef} className="terminal-cursor" />
              </div>
            </div>

            {/* Glowing Backing behind terminal */}
            <div className="absolute inset-0 bg-[#00FF88]/5 blur-[60px] rounded-full z-10 translate-y-8 pointer-events-none" />
          </div>

        </div> {/* End of V-Shape Area */}

        {/* Flat Bottom Content (Outside V-Shape) */}
        <div className="w-full max-w-7xl px-6 flex flex-col items-start text-left relative z-20">
          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center gap-5 w-full sm:w-auto mb-12">
            <button className="btn-neon w-full sm:w-auto px-8 py-4 font-bold text-[15px] flex items-center justify-center gap-2 rounded-full font-heading tracking-wide bg-[#00FF88] text-black hover:bg-[#00FFB3] shadow-[0_0_20px_rgba(0,255,136,0.3)] hover:scale-105 transition-all">
              Start a Project <span className="text-xl leading-none">›</span>
            </button>
            <button
              className="w-full sm:w-auto px-8 py-4 font-bold text-[15px] rounded-full font-heading tracking-wide transition-all backdrop-blur-sm hover:bg-[#00FF88]/10 hover:shadow-[0_0_15px_rgba(0,255,136,0.15)] hover:scale-105"
              style={{ border: `1px solid ${T.outlineBdr}`, color: T.outlineTxt }}
            >
              View Our Work
            </button>
          </div>

          {/* Trusted By Section */}
          <div className="flex flex-col w-full border-t border-[#00FF88]/10 pt-8 mt-12">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#00FF88]/80 font-heading mb-5">
              Trusted by Industry Leaders
            </p>

          </div>
        </div>

      </div>
    </section>
  );
};

export default Hero;

