import { useEffect, useRef, useState } from 'react';
import {
  ArrowUpRight,
  BrainCircuit,
  Code2,
  Cpu,
  Layers,
  Radio,
  Sparkles,
  Terminal,
} from 'lucide-react';
import { FaGithub } from 'react-icons/fa';
import {
  SiDart,
  SiFastapi,
  SiFlutter,
  SiMongodb,
  SiNodedotjs,
  SiPython,
  SiPytorch,
  SiReact,
  SiTailwindcss,
} from 'react-icons/si';
import { portfolioData } from '../data/portfolioData';
import './ProjectsParticles.css';

const TECH_ICON_MAP = {
  Python: { Icon: SiPython, color: '#3776AB' },
  RAG: { Icon: Layers, color: '#7fc8ff' },
  'Qwen LLM': { Icon: BrainCircuit, color: '#2f7bff' },
  NLP: { Icon: Terminal, color: '#7fc8ff' },
  FastAPI: { Icon: SiFastapi, color: '#009688' },
  React: { Icon: SiReact, color: '#61DAFB' },
  XGBoost: { Icon: Cpu, color: '#2f7bff' },
  'Tailwind CSS': { Icon: SiTailwindcss, color: '#06B6D4' },
  PyTorch: { Icon: SiPytorch, color: '#EE4C2C' },
  DistilBERT: { Icon: Sparkles, color: '#7fc8ff' },
  'LSTM / GRU': { Icon: BrainCircuit, color: '#2f7bff' },
  Flutter: { Icon: SiFlutter, color: '#54C5F8' },
  'Agora SDK': { Icon: Radio, color: '#099DFD' },
  Dart: { Icon: SiDart, color: '#00B4AB' },
  'Node.js': { Icon: SiNodedotjs, color: '#5FA04E' },
  MongoDB: { Icon: SiMongodb, color: '#47A248' },
};

const clamp = (val, min, max) => Math.min(Math.max(val, min), max);

/**
 * Sample filled pixels of the step number rendered on an offscreen canvas.
 * Targets sit in the upper half of the sticky stage.
 */
const sampleNumberTargets = (label, width, height, particleCount) => {
  const offscreen = document.createElement('canvas');
  offscreen.width = width;
  offscreen.height = height;
  const ctx = offscreen.getContext('2d');
  if (!ctx) return [];

  const fontSize = clamp(Math.min(width * 0.22, height * 0.25), 96, 200);
  ctx.clearRect(0, 0, width, height);
  ctx.fillStyle = '#ffffff';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = `700 ${fontSize}px "Bricolage Grotesque", "Helvetica Neue", Arial, sans-serif`;

  const centerX = width * 0.5;
  const centerY = width < 960 ? height * 0.26 : height * 0.3;
  ctx.fillText(label, centerX, centerY);

  const imgData = ctx.getImageData(0, 0, width, height).data;
  const filled = [];
  const step = width < 760 ? 3 : 2;

  for (let y = 0; y < height; y += step) {
    for (let x = 0; x < width; x += step) {
      const alpha = imgData[(y * width + x) * 4 + 3];
      if (alpha > 128) {
        filled.push({ x, y });
      }
    }
  }

  if (filled.length === 0) return [];

  const targets = [];
  for (let i = 0; i < particleCount; i++) {
    const sample = filled[Math.floor((i / particleCount) * filled.length)];
    targets.push({ x: sample.x, y: sample.y });
  }
  return targets;
};

const ProjectsParticles = () => {
  const { projects } = portfolioData;
  const totalSteps = projects.length;

  const sectionRef = useRef(null);
  const canvasRef = useRef(null);
  const progressBarRef = useRef(null);

  const [activeStep, setActiveStep] = useState(0);
  const activeStepRef = useRef(0);

  useEffect(() => {
    const section = sectionRef.current;
    const canvas = canvasRef.current;
    if (!section || !canvas) return undefined;

    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let isInView = false;
    let animId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let particleCount = width < 760 ? 750 : 1800;

    let pointerX = -9999;
    let pointerY = -9999;
    let particles = [];
    let currentTargets = [];
    let currentStepLabel = '01';
    let fontsReady = false;

    const getStepLabel = (step) => String(step + 1).padStart(2, '0');

    const initParticles = (targets) => {
      particles = Array.from({ length: particleCount }, (_, i) => {
        const t = targets[i % Math.max(1, targets.length)] || {
          x: width * 0.5,
          y: height * 0.27,
        };
        return {
          x: reduceMotion ? t.x : width * 0.5 + (Math.random() - 0.5) * width * 0.5,
          y: reduceMotion ? t.y : height * 0.27 + (Math.random() - 0.5) * height * 0.25,
          vx: 0,
          vy: 0,
          tx: t.x,
          ty: t.y,
          color: Math.random() < 0.14 ? '#cfe0ff' : '#2f7bff',
        };
      });
    };

    const assignTargets = (label, burst) => {
      currentStepLabel = label;
      const targets = sampleNumberTargets(label, width, height, particleCount);
      if (targets.length === 0) return;
      currentTargets = targets;

      if (particles.length !== particleCount) {
        initParticles(targets);
        return;
      }

      const cx = width * 0.5;
      const cy = width < 960 ? height * 0.22 : height * 0.27;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        const t = targets[i % targets.length];
        p.tx = t.x;
        p.ty = t.y;

        if (reduceMotion) {
          p.x = t.x;
          p.y = t.y;
          p.vx = 0;
          p.vy = 0;
        } else if (burst) {
          const dx = p.x - cx;
          const dy = p.y - cy;
          const dist = Math.hypot(dx, dy) || 1;
          const impulse = 5 + Math.random() * 9;
          p.vx += (dx / dist) * impulse + (Math.random() - 0.5) * 3;
          p.vy += (dy / dist) * impulse + (Math.random() - 0.5) * 3;
        }
      }
    };

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      particleCount = width < 760 ? 750 : 1800;

      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      if (fontsReady) {
        assignTargets(currentStepLabel, false);
      }
    };

    const onPointerMove = (e) => {
      pointerX = e.clientX;
      pointerY = e.clientY;
    };

    const onTouchMove = (e) => {
      if (e.touches && e.touches[0]) {
        pointerX = e.touches[0].clientX;
        pointerY = e.touches[0].clientY;
      }
    };

    const clearPointer = () => {
      pointerX = -9999;
      pointerY = -9999;
    };

    const drawStaticFrame = () => {
      ctx.globalCompositeOperation = 'source-over';
      ctx.fillStyle = '#070707';
      ctx.fillRect(0, 0, width, height);
      ctx.globalCompositeOperation = 'lighter';
      ctx.globalAlpha = 0.65;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        ctx.fillStyle = p.color;
        ctx.fillRect(p.x, p.y, 1.6, 1.6);
      }
      ctx.globalAlpha = 1;
      ctx.globalCompositeOperation = 'source-over';
    };

    const tick = () => {
      const rect = section.getBoundingClientRect();
      const scrollable = Math.max(1, rect.height - height);
      const p = clamp(-rect.top / scrollable, 0, 1);

      if (progressBarRef.current) {
        progressBarRef.current.style.width = `${(p * 100).toFixed(2)}%`;
      }

      const stepIdx = clamp(Math.round(p * (totalSteps - 1)), 0, totalSteps - 1);
      if (stepIdx !== activeStepRef.current) {
        activeStepRef.current = stepIdx;
        setActiveStep(stepIdx);
        if (fontsReady) {
          assignTargets(getStepLabel(stepIdx), !reduceMotion);
        }
      }

      if (reduceMotion) {
        drawStaticFrame();
      } else {
        ctx.globalCompositeOperation = 'source-over';
        ctx.fillStyle = 'rgba(7, 7, 7, 0.28)';
        ctx.fillRect(0, 0, width, height);

        ctx.globalCompositeOperation = 'lighter';
        ctx.globalAlpha = 0.65;

        const stiffness = 0.012;
        const damping = 0.86;
        const repelRadius = 90;

        for (let i = 0; i < particles.length; i++) {
          const pt = particles[i];
          pt.vx += (pt.tx - pt.x) * stiffness;
          pt.vy += (pt.ty - pt.y) * stiffness;

          pt.vx += (Math.random() - 0.5) * 0.22;
          pt.vy += (Math.random() - 0.5) * 0.22;

          const dx = pt.x - pointerX;
          const dy = pt.y - pointerY;
          const dist = Math.hypot(dx, dy);
          if (dist > 0 && dist < repelRadius) {
            const force = ((repelRadius - dist) / repelRadius) * 2.4;
            pt.vx += (dx / dist) * force;
            pt.vy += (dy / dist) * force;
          }

          pt.vx *= damping;
          pt.vy *= damping;
          pt.x += pt.vx;
          pt.y += pt.vy;

          ctx.fillStyle = pt.color;
          ctx.fillRect(pt.x, pt.y, 1.6, 1.6);
        }

        ctx.globalAlpha = 1;
        ctx.globalCompositeOperation = 'source-over';
      }

      if (isInView) {
        animId = requestAnimationFrame(tick);
      }
    };

    const startCanvas = () => {
      resize();
      if (currentTargets.length === 0) {
        assignTargets(getStepLabel(activeStepRef.current), false);
      }
      if (isInView) {
        cancelAnimationFrame(animId);
        animId = requestAnimationFrame(tick);
      }
    };

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        fontsReady = true;
        startCanvas();
      });
    } else {
      fontsReady = true;
      startCanvas();
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        isInView = entry.isIntersecting;
        if (isInView && fontsReady) {
          cancelAnimationFrame(animId);
          animId = requestAnimationFrame(tick);
        } else {
          cancelAnimationFrame(animId);
        }
      },
      { threshold: 0.01 }
    );

    observer.observe(section);
    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerleave', clearPointer);
    window.addEventListener('touchmove', onTouchMove, { passive: true });
    window.addEventListener('touchend', clearPointer);

    return () => {
      cancelAnimationFrame(animId);
      observer.disconnect();
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerleave', clearPointer);
      window.removeEventListener('touchmove', onTouchMove);
      window.removeEventListener('touchend', clearPointer);
    };
  }, [projects.length, totalSteps]);

  const scrollToProject = (idx) => {
    const section = sectionRef.current;
    if (!section) return;
    const clamped = clamp(idx, 0, totalSteps - 1);
    const scrollable = Math.max(1, section.offsetHeight - window.innerHeight);
    const targetY = section.offsetTop + (clamped / (totalSteps - 1)) * scrollable;
    window.scrollTo({ top: targetY, behavior: 'smooth' });
  };

  return (
    <section
      ref={sectionRef}
      id="projects"
      aria-label="Projects showcase"
      style={{ height: `${projects.length * 55}vh` }}
      className="pp-section"
    >
      <div className="pp-stage">
        {/* Particle Canvas */}
        <canvas ref={canvasRef} className="pp-canvas" aria-hidden="true" />

        {/* Small Top-Left Heading */}
        <h2 className="pp-heading">Projects</h2>

        {/* 3-Column Editorial Stage */}
        <div className="pp-layout">
          {/* LEFT: Title, Description, Live Demo & GitHub Links */}
          <div className="pp-left">
            {projects.map((project, idx) => {
              const isActive = activeStep === idx;
              return (
                <div
                  key={project.id}
                  className={`pp-left-slot ${isActive ? 'is-active' : ''}`}
                  aria-hidden={!isActive}
                >
                  <h3 className="pp-title">{project.title}</h3>
                  <p className="pp-desc">{project.description}</p>

                  <div className="pp-links">
                    {project.link && (
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noreferrer"
                        tabIndex={isActive ? 0 : -1}
                        aria-label={`${project.title} live demo`}
                        className="pp-link"
                      >
                        <span>Live demo</span>
                        <ArrowUpRight size={14} aria-hidden="true" />
                      </a>
                    )}
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noreferrer"
                        tabIndex={isActive ? 0 : -1}
                        aria-label={`${project.title} GitHub repository`}
                        className={`pp-link ${project.link ? 'pp-link-secondary' : ''}`}
                      >
                        <FaGithub size={14} aria-hidden="true" />
                        <span>GitHub</span>
                        <ArrowUpRight size={13} aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {/* CENTER: Bigger Screenshot (opens from center slit below particle number) */}
          <div className="pp-center">
            {projects.map((project, idx) => {
              const isActive = activeStep === idx;
              return (
                <div
                  key={project.id}
                  className={`pp-screen-slot ${isActive ? 'is-active' : ''}`}
                  aria-hidden={!isActive}
                >
                  {project.image ? (
                    <img
                      src={project.image}
                      alt={project.title}
                      loading="lazy"
                      decoding="async"
                    />
                  ) : (
                    <div className="pp-screen-fallback">
                      <span className="pp-meta-label">
                        Project {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span className="font-display text-[22px] font-semibold text-[#f4f4f4]">
                        {project.title}
                      </span>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* RIGHT: Built with (Technology Stack with Icons & Hover) */}
          <div className="pp-right">
            {projects.map((project, idx) => {
              const isActive = activeStep === idx;
              return (
                <div
                  key={project.id}
                  className={`pp-right-slot ${isActive ? 'is-active' : ''}`}
                  aria-hidden={!isActive}
                >
                  <div className="pp-meta-line">
                    <div className="pp-meta-label">Built with</div>
                    <div className="pp-tags">
                      {(project.tech || []).map((t) => {
                        const techMeta = TECH_ICON_MAP[t] || {
                          Icon: Code2,
                          color: '#7fc8ff',
                        };
                        const TechIcon = techMeta.Icon;
                        return (
                          <span key={t} className="pp-tag">
                            <TechIcon
                              size={13}
                              className="pp-tag-icon"
                              style={{ color: techMeta.color }}
                              aria-hidden="true"
                            />
                            <span>{t}</span>
                          </span>
                        );
                      })}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* FAR RIGHT EDGE: 5 Clickable Dots + Project Names */}
        <nav className="pp-rail-dots" aria-label="Jump to project">
          {projects.map((project, idx) => {
            const isActive = activeStep === idx;
            return (
              <button
                key={project.id}
                type="button"
                onClick={() => scrollToProject(idx)}
                aria-label={`Jump to ${project.title}`}
                aria-current={isActive ? 'step' : undefined}
                className={`pp-rail-dot-btn ${isActive ? 'is-active' : ''}`}
              >
                <span className="pp-rail-dot-label">{project.title}</span>
                <span className="pp-rail-dot" aria-hidden="true" />
              </button>
            );
          })}
        </nav>

        {/* Thin Blue Bottom Progress Bar */}
        <div className="pp-progress-track" aria-hidden="true">
          <div ref={progressBarRef} className="pp-progress-fill" />
        </div>
      </div>
    </section>
  );
};

export default ProjectsParticles;
