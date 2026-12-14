import { useEffect, useMemo, useRef, useState } from 'react';
import { FaGithub } from 'react-icons/fa';
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  BrainCircuit,
  Code2,
  Cpu,
  Layers,
  Radio,
  Sparkles,
  Terminal,
} from 'lucide-react';
import {
  SiPython,
  SiFastapi,
  SiReact,
  SiTailwindcss,
  SiPytorch,
  SiFlutter,
  SiDart,
  SiNodedotjs,
  SiMongodb,
} from 'react-icons/si';
import { portfolioData } from '../data/portfolioData';
import './ProjectsOrbit.css';

const TECH_ICON_MAP = {
  Python: { Icon: SiPython, color: '#3776AB' },
  RAG: { Icon: Layers, color: '#7fc8ff' },
  'Qwen LLM': { Icon: BrainCircuit, color: '#3b82ff' },
  NLP: { Icon: Terminal, color: '#7fc8ff' },
  FastAPI: { Icon: SiFastapi, color: '#009688' },
  React: { Icon: SiReact, color: '#61DAFB' },
  XGBoost: { Icon: Cpu, color: '#3b82ff' },
  'Tailwind CSS': { Icon: SiTailwindcss, color: '#06B6D4' },
  PyTorch: { Icon: SiPytorch, color: '#EE4C2C' },
  DistilBERT: { Icon: Sparkles, color: '#7fc8ff' },
  'LSTM / GRU': { Icon: BrainCircuit, color: '#3b82ff' },
  Flutter: { Icon: SiFlutter, color: '#54C5F8' },
  'Agora SDK': { Icon: Radio, color: '#099DFD' },
  Dart: { Icon: SiDart, color: '#00B4AB' },
  'Node.js': { Icon: SiNodedotjs, color: '#5FA04E' },
  MongoDB: { Icon: SiMongodb, color: '#47A248' },
};

/**
 * Toggle any of the circular / interactive effects independently.
 */
const DEFAULT_ORBIT_CONFIG = {
  orbitingLights: true,
  rotatingTextRing: true,
  sonarRings: false,
  progressRing: true,
  ambientColorShift: true,
  cursorTilt: true,
};

/**
 * Map portfolioData.projects into the orbit card shape (supports any N >= 3).
 */
const DEFAULT_ORBIT_PROJECTS = portfolioData.projects.map((p) => ({
  title: p.title,
  description: p.description,
  tags: p.tech || [],
  link: p.link || p.github || '#',
  image: p.image || '',
}));

const PROJECT_HUES = [215, 248, 192];
const PROGRESS_CIRCUMFERENCE = 213.6; // 2 * PI * 34

const clamp = (val, min, max) => Math.min(Math.max(val, min), max);
const frac = (val) => val - Math.floor(val);

const interpolateHue = (cc, hues) => {
  const count = hues.length;
  const idx = clamp(Math.floor(cc), 0, count - 1);
  const nextIdx = clamp(idx + 1, 0, count - 1);
  const t = clamp(cc - idx, 0, 1);
  return hues[idx] + (hues[nextIdx] - hues[idx]) * t;
};

const ProjectsOrbit = ({
  projects = DEFAULT_ORBIT_PROJECTS,
  config = DEFAULT_ORBIT_CONFIG,
}) => {
  const mergedConfig = useMemo(
    () => ({ ...DEFAULT_ORBIT_CONFIG, ...config }),
    [config]
  );

  const safeProjects = projects.length >= 3 ? projects : DEFAULT_ORBIT_PROJECTS;
  const N = safeProjects.length;

  const sectionRef = useRef(null);
  const cardRefs = useRef([]);
  const previewRefs = useRef([]);
  const dotRefs = useRef([]);
  const outerRingRef = useRef(null);
  const innerRingRef = useRef(null);
  const textRingRef = useRef(null);
  const sonarRefs = useRef([]);
  const progressCircleRef = useRef(null);
  const progressNumRef = useRef(null);
  const ambientRef = useRef(null);

  const [frontIndex, setFrontIndex] = useState(0);
  const frontIndexRef = useRef(0);

  // Repeated circular text path string
  const ringText = useMemo(() => {
    const titles = safeProjects.map((p) => p.title.toUpperCase()).join(' • ');
    const unit = `SELECTED WORK • ${titles} • `;
    return unit.repeat(3);
  }, [safeProjects]);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return undefined;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const lerpFactor = reduceMotion ? 1.0 : 0.1;

    let cc = 0;
    let tiltX = 0;
    let tiltY = 0;
    let targetTiltX = 0;
    let targetTiltY = 0;
    let isInView = false;
    let animId = 0;
    const startTime = performance.now();

    const handlePointerMove = (e) => {
      if (reduceMotion || !mergedConfig.cursorTilt) return;
      const activeIdx = frontIndexRef.current;
      const previewEl = previewRefs.current[activeIdx];
      if (!previewEl) return;

      const rect = previewEl.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      const nx = clamp(((e.clientX - rect.left) / rect.width - 0.5) * 2, -1, 1);
      const ny = clamp(((e.clientY - rect.top) / rect.height - 0.5) * 2, -1, 1);
      targetTiltY = nx * 9;
      targetTiltX = -ny * 7;
    };

    const handlePointerLeave = () => {
      targetTiltX = 0;
      targetTiltY = 0;
    };

    const tick = (now) => {
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const isMobile = vw < 760;

      // Single layout read per frame
      const sectionRect = section.getBoundingClientRect();
      const scrollable = Math.max(1, sectionRect.height - vh);
      const p = clamp(-sectionRect.top / scrollable, 0, 1);
      const target = p * (N - 1);

      cc += (target - cc) * lerpFactor;

      // Orbit radii (reduced on mobile <760px)
      const baseOX = Math.min(vw * 0.34, 480);
      const baseOY = Math.min(vh * 0.13, 110);
      const OX = isMobile ? baseOX * 0.62 : baseOX;
      const OY = isMobile ? baseOY * 0.6 : baseOY;

      let closestIdx = 0;
      let closestDist = Infinity;

      // Update each project card
      for (let i = 0; i < N; i++) {
        const card = cardRefs.current[i];
        if (!card) continue;

        const d = i - cc;
        const absD = Math.abs(d);
        if (absD < closestDist) {
          closestDist = absD;
          closestIdx = i;
        }

        if (reduceMotion) {
          const isFront = absD < 0.5;
          card.style.transform = 'translate(-50%, -50%)';
          card.style.opacity = isFront ? '1' : '0';
          card.style.filter = 'none';
          card.style.zIndex = isFront ? '9' : '1';
          card.style.pointerEvents = isFront ? 'auto' : 'none';
          continue;
        }

        const theta = d * ((2 * Math.PI) / N);
        const z = Math.cos(theta);
        const zn = (z + 1) / 2;
        const x = Math.sin(theta) * OX;
        const y = -(1 - z) * OY;
        const scale = 0.55 + 0.45 * zn;
        const opacity = 0.3 + 0.7 * zn;
        const blurPx = (1 - zn) * 3;
        const zIndex = Math.round(5 + z * 4);
        const isFront = absD < 0.5;

        card.style.transform = `translate(-50%, -50%) translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0) scale(${scale.toFixed(4)})`;
        card.style.opacity = opacity.toFixed(3);
        card.style.filter = blurPx > 0.05 ? `blur(${blurPx.toFixed(2)}px)` : 'none';
        card.style.zIndex = String(zIndex);
        card.style.pointerEvents = 'auto';
        card.style.cursor = isFront ? 'default' : 'pointer';

        // Diagonal light streak on preview
        const preview = previewRefs.current[i];
        if (preview) {
          preview.style.setProperty('--streak-x', `${(-d * 110).toFixed(1)}%`);
        }
      }

      if (closestIdx !== frontIndexRef.current) {
        frontIndexRef.current = closestIdx;
        setFrontIndex(closestIdx);
      }

      // 6. Cursor tilt on the front card preview
      if (!reduceMotion && mergedConfig.cursorTilt && !isMobile) {
        tiltX += (targetTiltX - tiltX) * 0.08;
        tiltY += (targetTiltY - tiltY) * 0.08;
        for (let i = 0; i < N; i++) {
          const preview = previewRefs.current[i];
          if (!preview) continue;
          if (i === closestIdx) {
            preview.style.transform = `perspective(900px) rotateX(${tiltX.toFixed(2)}deg) rotateY(${tiltY.toFixed(2)}deg)`;
          } else {
            preview.style.transform = 'perspective(900px) rotateX(0deg) rotateY(0deg)';
          }
        }
      }

      // 1. Orbiting lights & dashed ellipses
      if (!reduceMotion && mergedConfig.orbitingLights) {
        const time = (now - startTime) * 0.001;
        const rxOuter = OX * 1.0;
        const ryOuter = OY * 2.4;
        const rxInner = rxOuter * 0.76;
        const ryInner = ryOuter * 0.76;

        if (outerRingRef.current) {
          outerRingRef.current.style.width = `${(rxOuter * 2).toFixed(1)}px`;
          outerRingRef.current.style.height = `${(ryOuter * 2).toFixed(1)}px`;
        }
        if (innerRingRef.current) {
          innerRingRef.current.style.width = `${(rxInner * 2).toFixed(1)}px`;
          innerRingRef.current.style.height = `${(ryInner * 2).toFixed(1)}px`;
        }

        const dotCount = isMobile ? 1 : 2;
        for (let k = 0; k < 2; k++) {
          const dot = dotRefs.current[k];
          if (!dot) continue;
          if (k >= dotCount) {
            dot.style.opacity = '0';
            continue;
          }
          dot.style.opacity = '1';
          const dir = k % 2 === 0 ? 1 : -1;
          const angle = dir * (time * (0.45 + k * 0.16) + k * 2.1 + cc * 1.4);
          const dx = Math.cos(angle) * rxOuter;
          const dy = Math.sin(angle) * ryOuter;
          dot.style.transform = `translate3d(${dx.toFixed(2)}px, ${dy.toFixed(2)}px, 0)`;
        }
      }

      // 2. Rotating text ring
      if (!reduceMotion && mergedConfig.rotatingTextRing && textRingRef.current && !isMobile) {
        textRingRef.current.style.transform = `translate(-50%, -50%) rotate(${(cc * 140).toFixed(2)}deg)`;
      }

      // 3. Sonar rings (scroll-driven)
      if (!reduceMotion && mergedConfig.sonarRings && !isMobile) {
        for (let k = 0; k < 4; k++) {
          const ring = sonarRefs.current[k];
          if (!ring) continue;
          const s = frac(cc * 0.8 + k / 4);
          const scale = 0.15 + s * 1.1;
          const opacity = (1 - s) * 0.45;
          ring.style.transform = `scale(${scale.toFixed(3)})`;
          ring.style.opacity = opacity.toFixed(3);
        }
      }

      // 4. Progress ring
      if (mergedConfig.progressRing) {
        if (progressCircleRef.current) {
          progressCircleRef.current.style.strokeDashoffset = (
            PROGRESS_CIRCUMFERENCE * (1 - p)
          ).toFixed(2);
        }
        if (progressNumRef.current) {
          progressNumRef.current.textContent = String(closestIdx + 1).padStart(2, '0');
        }
      }

      // 5. Ambient color shift
      if (mergedConfig.ambientColorShift && ambientRef.current) {
        const hue = interpolateHue(cc, PROJECT_HUES);
        ambientRef.current.style.background = `
          radial-gradient(520px circle at 25% 30%, hsla(${hue.toFixed(1)}, 90%, 58%, 0.14), transparent 70%),
          radial-gradient(480px circle at 78% 72%, hsla(${(hue + 18).toFixed(1)}, 85%, 64%, 0.1), transparent 70%)
        `;
      }

      if (isInView) {
        animId = requestAnimationFrame(tick);
      }
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        isInView = entry.isIntersecting;
        if (isInView) {
          cancelAnimationFrame(animId);
          animId = requestAnimationFrame(tick);
        } else {
          cancelAnimationFrame(animId);
        }
      },
      { threshold: 0.01 }
    );

    observer.observe(section);
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    section.addEventListener('pointerleave', handlePointerLeave);

    return () => {
      cancelAnimationFrame(animId);
      observer.disconnect();
      window.removeEventListener('pointermove', handlePointerMove);
      section.removeEventListener('pointerleave', handlePointerLeave);
    };
  }, [N, mergedConfig]);

  const scrollToProject = (targetIndex) => {
    const section = sectionRef.current;
    if (!section) return;
    const clamped = clamp(targetIndex, 0, N - 1);
    const scrollable = Math.max(1, section.offsetHeight - window.innerHeight);
    const targetScrollY = section.offsetTop + (clamped / (N - 1)) * scrollable;
    window.scrollTo({ top: targetScrollY, behavior: 'smooth' });
  };

  return (
    <section
      ref={sectionRef}
      id="projects"
      aria-label="Projects orbit"
      style={{ height: `${(N + 0.6) * 100}vh` }}
      className="projects-orbit-section"
    >
      <div className="projects-orbit-stage">
        {/* Top Left-Aligned Heading (matches Experience) + Scroll Hint + Progress Ring */}
        <div className="projects-orbit-header">
          <h2 className="projects-orbit-heading">Projects</h2>

          <div className="projects-orbit-header-right">
            <span className="projects-orbit-hint">
              <ArrowDown size={13} className="text-[#3b82ff]" aria-hidden="true" />
              <span>Scroll down or click the Project</span>
            </span>

            {mergedConfig.progressRing && (
              <div className="projects-orbit-progress" aria-hidden="true">
                <svg width="58" height="58" viewBox="0 0 80 80">
                  <circle
                    cx="40"
                    cy="40"
                    r="34"
                    fill="none"
                    stroke="#242424"
                    strokeWidth="2"
                  />
                  <circle
                    ref={progressCircleRef}
                    cx="40"
                    cy="40"
                    r="34"
                    fill="none"
                    stroke="#3b82ff"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeDasharray={PROGRESS_CIRCUMFERENCE}
                    strokeDashoffset={PROGRESS_CIRCUMFERENCE}
                    transform="rotate(-90 40 40)"
                  />
                </svg>
                <span ref={progressNumRef} className="projects-orbit-progress-num">
                  01
                </span>
              </div>
            )}
          </div>
        </div>

        {/* 5. Ambient Color Shift Layer */}
        {mergedConfig.ambientColorShift && (
          <div
            ref={ambientRef}
            aria-hidden="true"
            className="projects-orbit-ambient"
          />
        )}

        {/* 2. Rotating Text Ring */}
        {mergedConfig.rotatingTextRing && (
          <svg
            ref={textRingRef}
            aria-hidden="true"
            viewBox="0 0 500 500"
            className="projects-orbit-text-ring"
          >
            <defs>
              <path
                id="orbitTextCirclePath"
                d="M 250, 250 m -215, 0 a 215,215 0 1,1 430,0 a 215,215 0 1,1 -430,0"
              />
            </defs>
            <text>
              <textPath href="#orbitTextCirclePath" startOffset="0%">
                {ringText}
              </textPath>
            </text>
          </svg>
        )}

        {/* 3. Concentric Sonar Rings */}
        {mergedConfig.sonarRings && (
          <div className="projects-orbit-sonar-layer" aria-hidden="true">
            {[0, 1, 2, 3].map((k) => (
              <div
                key={k}
                ref={(el) => (sonarRefs.current[k] = el)}
                className="projects-orbit-sonar-ring"
              />
            ))}
          </div>
        )}

        {/* 1. Orbiting Lights & Single Clean Dashed Elliptical Ring */}
        {mergedConfig.orbitingLights && (
          <div className="projects-orbit-ellipses" aria-hidden="true">
            <div ref={outerRingRef} className="projects-orbit-ellipse-path" />
            {[0, 1].map((k) => (
              <div
                key={k}
                ref={(el) => (dotRefs.current[k] = el)}
                className="projects-orbit-dot"
              />
            ))}
          </div>
        )}

        {/* Orbiting Project Cards */}
        <div className="projects-orbit-cards-layer">
          {safeProjects.map((project, i) => {
            const isFront = i === frontIndex;
            return (
              <article
                key={project.title}
                ref={(el) => (cardRefs.current[i] = el)}
                onClick={() => {
                  if (!isFront) scrollToProject(i);
                }}
                aria-label={`${project.title}: ${project.description}`}
                aria-hidden={!isFront}
                className="projects-orbit-card"
              >
                <div
                  ref={(el) => (previewRefs.current[i] = el)}
                  className="projects-orbit-preview"
                >
                  {project.image ? (
                    <img
                      src={project.image}
                      alt={project.title}
                      loading="lazy"
                      decoding="async"
                    />
                  ) : (
                    <div className="projects-orbit-preview-fallback">
                      <span className="text-[12px] tracking-[0.2em] uppercase text-[#7fc8ff]">
                        Project {String(i + 1).padStart(2, '0')}
                      </span>
                      <span className="font-display text-[22px] font-semibold text-[#f4f4f4]">
                        {project.title}
                      </span>
                    </div>
                  )}
                </div>

                <h3 className="projects-orbit-card-title">{project.title}</h3>
                <p className="projects-orbit-card-desc">{project.description}</p>

                <div className="projects-orbit-tags">
                  {project.tags.map((tag) => {
                    const techMeta = TECH_ICON_MAP[tag] || {
                      Icon: Code2,
                      color: '#7fc8ff',
                    };
                    const TechIcon = techMeta.Icon;
                    return (
                      <span key={tag} className="projects-orbit-tag">
                        <TechIcon
                          size={12}
                          className="projects-orbit-tag-icon"
                          style={{ color: techMeta.color }}
                          aria-hidden="true"
                        />
                        <span>{tag}</span>
                      </span>
                    );
                  })}
                </div>

                <a
                  href={project.link || '#'}
                  target={project.link && project.link !== '#' ? '_blank' : undefined}
                  rel={project.link && project.link !== '#' ? 'noreferrer' : undefined}
                  onClick={(e) => e.stopPropagation()}
                  tabIndex={isFront ? 0 : -1}
                  aria-label={`View project ${project.title} on GitHub`}
                  className="projects-orbit-cta"
                >
                  <FaGithub size={15} aria-hidden="true" />
                  <span>View project</span>
                  <span aria-hidden="true">→</span>
                </a>
              </article>
            );
          })}
        </div>

        {/* Bottom Orbit Stepper Controls */}
        <div className="projects-orbit-controls" aria-label="Project navigation">
          <button
            type="button"
            onClick={() => scrollToProject(frontIndex - 1)}
            disabled={frontIndex === 0}
            aria-label="Previous project"
            className="projects-orbit-nav-btn"
          >
            <ArrowLeft size={14} />
          </button>

          <div className="projects-orbit-dots">
            {safeProjects.map((project, idx) => (
              <button
                key={project.title}
                type="button"
                onClick={() => scrollToProject(idx)}
                aria-label={`Go to ${project.title}`}
                className={`projects-orbit-step-dot ${
                  idx === frontIndex ? 'active' : ''
                }`}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={() => scrollToProject(frontIndex + 1)}
            disabled={frontIndex === N - 1}
            aria-label="Next project"
            className="projects-orbit-nav-btn"
          >
            <ArrowRight size={14} />
          </button>
        </div>
      </div>
    </section>
  );
};

export default ProjectsOrbit;
