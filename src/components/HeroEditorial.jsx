import { useEffect, useRef } from 'react';
import {
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import { Download } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import pfpImage from '../assets/pfp.webp';

const firstName = 'Talha'.split('');
const lastName = 'Mumtaz'.split('');

const letterContainerVariants = {
  hidden: {},
  visible: (delayOffset = 0) => ({
    transition: {
      staggerChildren: 0.07,
      delayChildren: delayOffset,
    },
  }),
};

const letterDropVariants = {
  hidden: {
    opacity: 0,
    y: -26,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.55,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const HeroEditorial = () => {
  const { profile } = portfolioData;
  const sectionRef = useRef(null);
  const canvasRef = useRef(null);

  // Scroll-linked reversible dissolve on portrait & backdrop text
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 26,
    mass: 0.4,
  });

  const portraitScale = useTransform(smoothProgress, [0.05, 0.85], [1, 1.12]);
  const portraitScrollY = useTransform(smoothProgress, [0.05, 0.85], [0, -60]);
  const portraitOpacity = useTransform(smoothProgress, [0.08, 0.82], [1, 0]);
  const portraitBlur = useTransform(
    smoothProgress,
    [0.08, 0.82],
    ['blur(0px)', 'blur(14px)']
  );
  const leftWordX = useTransform(smoothProgress, [0, 0.85], ['0%', '-10%']);
  const rightWordX = useTransform(smoothProgress, [0, 0.85], ['0%', '10%']);
  const wordsOpacity = useTransform(smoothProgress, [0.05, 0.78], [1, 0]);

  // Subtle magnetic 3D cursor depth on portrait
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const smoothX = useSpring(pointerX, { stiffness: 120, damping: 24, mass: 0.8 });
  const smoothY = useSpring(pointerY, { stiffness: 120, damping: 24, mass: 0.8 });

  const portraitX = useTransform(smoothX, [-0.5, 0.5], [-10, 10]);
  const portraitY = useTransform(smoothY, [-0.5, 0.5], [-6, 6]);
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-4, 4]);
  const rotateX = useTransform(smoothY, [-0.5, 0.5], [4, -4]);

  const handlePointerMove = (e) => {
    if (!sectionRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    pointerX.set((e.clientX - rect.left) / rect.width - 0.5);
    pointerY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handlePointerLeave = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  // Interactive neural mesh canvas matching the reference HTML
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const accent = '#3b82ff';
    const warm = '#7fc8ff';

    let width = 0;
    let height = 0;
    let points = [];
    let animId = 0;
    let mx = window.innerWidth * 0.5;
    let my = window.innerHeight * 0.35;

    const initSize = () => {
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = Math.min(34, Math.max(12, Math.floor((width * height) / 50000)));
      points = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.28,
        vy: (Math.random() - 0.5) * 0.28,
      }));
    };

    const onPointerMove = (e) => {
      mx = e.clientX;
      my = e.clientY;
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      const rect = canvas.getBoundingClientRect();
      const px = mx - rect.left;
      const py = my - rect.top;

      for (let i = 0; i < points.length; i++) {
        const p = points[i];
        if (!reduceMotion) {
          p.x += p.vx;
          p.y += p.vy;
          if (p.x < 0 || p.x > width) p.vx *= -1;
          if (p.y < 0 || p.y > height) p.vy *= -1;

          const dx = p.x - px;
          const dy = p.y - py;
          const dist = Math.hypot(dx, dy);
          if (dist > 0 && dist < 170) {
            p.x += (dx / dist) * (170 - dist) * 0.02;
            p.y += (dy / dist) * (170 - dist) * 0.02;
          }
        }

        for (let j = i + 1; j < points.length; j++) {
          const q = points[j];
          const dd = Math.hypot(p.x - q.x, p.y - q.y);
          if (dd < 130) {
            ctx.globalAlpha = (1 - dd / 130) * 0.35;
            ctx.strokeStyle = accent;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.stroke();
          }
        }

        const near = Math.hypot(p.x - px, p.y - py) < 150;
        ctx.globalAlpha = near ? 0.9 : 0.35;
        ctx.fillStyle = near ? warm : accent;
        ctx.beginPath();
        ctx.arc(p.x, p.y, near ? 3 : 1.8, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.globalAlpha = 1;
      if (!reduceMotion) {
        animId = requestAnimationFrame(draw);
      }
    };

    initSize();
    draw();

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('resize', initSize);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('resize', initSize);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="hero"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative min-h-[100svh] flex flex-col justify-center pt-22 sm:pt-24 pb-8 px-[clamp(20px,5vw,64px)] overflow-hidden"
    >
      {/* Top atmospheric glow */}
      <div className="hero-ambient absolute inset-0 pointer-events-none" />

      {/* Neural Mesh Canvas */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="absolute inset-0 w-full h-full pointer-events-none"
      />

      {/* Top Role Pill */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="relative z-20 max-w-[1320px] mx-auto w-full flex justify-center mb-3 sm:mb-4"
      >
        <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#242424] bg-[#111111]/75 backdrop-blur-md text-[13px] text-[#979797]">
          <span className="w-2 h-2 rounded-full bg-[#3b82ff] animate-pulse" />
          <span className="text-[#f4f4f4] font-medium">{profile.role}</span>
          <span className="text-[#242424]">·</span>
          <span>{profile.availability}</span>
        </span>
      </motion.div>

      {/* Main Hero Stage: Split Name (Upward) + Center Portrait + Flanking Content */}
      <div className="relative z-10 max-w-[1320px] mx-auto w-full flex flex-col items-center justify-center perspective-stage">
        {/* LAYER 1: "TALHA" (Left) & "MUMTAZ" (Right) — letter-by-letter drop from above + matching gradient */}
        <motion.div
          style={{ opacity: wordsOpacity }}
          className="md:absolute md:inset-x-0 md:top-[22%] lg:top-[24%] flex flex-row md:grid md:grid-cols-2 items-center justify-center gap-4 md:gap-0 pointer-events-none select-none z-0 mb-2 md:mb-0"
        >
          <motion.div
            variants={letterContainerVariants}
            initial="hidden"
            animate="visible"
            custom={0.1}
            style={{ x: leftWordX }}
            className="font-display font-bold uppercase tracking-[-0.045em] leading-[0.88] text-[clamp(40px,8vw,116px)] flex justify-center md:justify-end md:pr-[140px] lg:pr-[170px]"
          >
            {firstName.map((char, idx) => (
              <motion.span
                key={`t-${idx}`}
                variants={letterDropVariants}
                className="inline-block text-gradient-flow"
              >
                {char}
              </motion.span>
            ))}
          </motion.div>

          <motion.div
            variants={letterContainerVariants}
            initial="hidden"
            animate="visible"
            custom={0.72}
            style={{ x: rightWordX }}
            className="font-display font-bold uppercase tracking-[-0.045em] leading-[0.88] text-[clamp(40px,8vw,116px)] flex justify-center md:justify-start md:pl-[122px] lg:pl-[148px]"
          >
            {lastName.map((char, idx) => (
              <motion.span
                key={`m-${idx}`}
                variants={letterDropVariants}
                className="inline-block text-gradient-flow"
              >
                {char}
              </motion.span>
            ))}
          </motion.div>
        </motion.div>

        {/* LAYER 2: 3-Column Hero Content Grid (Left Copy, Center Portrait, Right CTAs) */}
        <div className="relative z-20 w-full grid grid-cols-1 md:grid-cols-12 items-end gap-6 md:gap-4 pt-2 md:pt-8">
          {/* Left Copy (Inside Hero, below TALHA) */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.35 }}
            className="md:col-span-4 order-2 md:order-1 text-center md:text-left pb-2 md:pb-8"
          >
            <p className="text-[#979797] text-[15px] sm:text-[16px] leading-[1.6] m-0 max-w-[36ch] mx-auto md:mx-0">
              <strong className="text-[#f4f4f4] font-medium">
                I turn AI models into products people can actually use
              </strong>{' '}
              — locally hosted LLMs, RAG pipelines &amp; full-stack systems.
            </p>
          </motion.div>

          {/* Center Portrait */}
          <div className="md:col-span-4 order-1 md:order-2 flex justify-center items-end">
            <motion.div
              style={{
                y: portraitScrollY,
                scale: portraitScale,
                opacity: portraitOpacity,
                filter: portraitBlur,
                rotateX,
                rotateY,
                transformStyle: 'preserve-3d',
              }}
              className="relative w-[240px] sm:w-[300px] lg:w-[350px] flex justify-center items-end select-none will-change-transform"
            >
              {/* Electric-Blue & Ice Ambient Rim Halo behind Silhouette */}
              <motion.div
                animate={{
                  scale: [1, 1.06, 1],
                  opacity: [0.45, 0.68, 0.45],
                }}
                transition={{
                  duration: 5.5,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
                className="absolute bottom-6 inset-x-4 h-[76%] rounded-full bg-[radial-gradient(circle_at_center,rgba(59,130,255,0.28)_0%,rgba(127,200,255,0.08)_45%,transparent_72%)] blur-2xl pointer-events-none"
              />

              {/* Stop-Motion Stepped Entrance + Tactile 5fps Cutout Frame Loop */}
              <motion.div
                initial={{ opacity: 0, y: 56, rotate: -4, scale: 0.9 }}
                animate={{
                  opacity: [0, 1, 1, 1, 1, 1],
                  y: [56, 36, 20, 8, -3, 0],
                  rotate: [-4, 2.5, -1.8, 1, -0.5, 0],
                  scale: [0.9, 0.94, 0.97, 1.01, 0.995, 1],
                }}
                transition={{
                  duration: 0.9,
                  delay: 0.2,
                  times: [0, 0.2, 0.4, 0.6, 0.8, 1],
                  ease: (t) => Math.floor(t * 5) / 5,
                }}
                style={{ x: portraitX, y: portraitY }}
                className="relative w-full flex justify-center"
              >
                <motion.img
                  animate={{
                    rotate: [0, -0.6, 0.5, -0.4, 0.3, 0],
                    x: [0, 1.5, -1.5, 1, -1, 0],
                    y: [0, -1.5, 1, -1, 1.5, 0],
                  }}
                  transition={{
                    duration: 1.2,
                    delay: 1.15,
                    repeat: Infinity,
                    ease: (t) => Math.floor(t * 6) / 6,
                  }}
                  src={pfpImage}
                  alt={profile.name}
                  loading="eager"
                  fetchPriority="high"
                  decoding="async"
                  className="relative z-20 w-full h-auto max-h-[340px] sm:max-h-[410px] lg:max-h-[460px] object-contain object-bottom drop-shadow-[0_0_1px_rgba(244,244,244,0.4)] drop-shadow-[0_24px_55px_rgba(0,0,0,0.9)]"
                  style={{
                    WebkitMaskImage:
                      'linear-gradient(to bottom, black 78%, transparent 100%)',
                    maskImage:
                      'linear-gradient(to bottom, black 78%, transparent 100%)',
                  }}
                />
              </motion.div>
            </motion.div>
          </div>

          {/* Right CTAs (Inside Hero, below MUMTAZ) */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.45 }}
            className="md:col-span-4 order-3 flex flex-wrap items-center justify-center md:justify-end gap-3 pb-2 md:pb-8"
          >
            <a
              href="#projects"
              className="group inline-flex items-center gap-3 px-6 py-3.5 rounded-full bg-[#f4f4f4] hover:bg-[#3b82ff] text-[#070707] font-medium text-[15px] transition-all duration-300 cursor-pointer"
            >
              <span>See my work</span>
              <svg
                width="18"
                height="12"
                viewBox="0 0 18 12"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                className="transition-transform duration-300 group-hover:translate-x-[5px]"
              >
                <path d="M1 6h15M11 1l5 5-5 5" />
              </svg>
            </a>

            {profile.cvUrl && (
              <a
                href={profile.cvUrl}
                download="Talha_Resume.pdf"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-full border border-[#242424] hover:border-[#3b82ff] text-[#f4f4f4] hover:text-[#7fc8ff] text-[15px] font-medium transition-colors cursor-pointer"
              >
                <Download size={15} />
                <span>Resume</span>
              </a>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HeroEditorial;
