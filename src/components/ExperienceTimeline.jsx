import { useEffect, useRef, useState } from 'react';
import { portfolioData } from '../data/portfolioData';
import './ExperienceTimeline.css';

const STRAND_COUNT = 14;

const ExperienceTimeline = () => {
  const { experiences } = portfolioData;

  const sectionRef = useRef(null);
  const canvasRef = useRef(null);
  const rowRefs = useRef([]);

  const prefersReduced =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const [revealed, setRevealed] = useState(() =>
    experiences.map(() => prefersReduced)
  );
  const revealedRef = useRef(experiences.map(() => prefersReduced));
  const ringTimesRef = useRef(experiences.map(() => -1));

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

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth || window.innerWidth;
      height = canvas.clientHeight || window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const getWaveX = (baseX, y, strandIdx, time, scrollPhase) => {
      const freq1 = 0.0085 + strandIdx * 0.00045;
      const freq2 = 0.016 - strandIdx * 0.0003;
      const amp1 = 14 + (strandIdx % 4) * 5;
      const amp2 = 8 + (strandIdx % 3) * 4;
      const phase = strandIdx * 0.55 + time * (0.45 + (strandIdx % 5) * 0.08) + scrollPhase;
      return (
        baseX +
        Math.sin(y * freq1 + phase) * amp1 +
        Math.cos(y * freq2 - phase * 0.72 + strandIdx) * amp2
      );
    };

    const draw = (now) => {
      const time = reduceMotion ? 0 : now * 0.001;
      const sectionRect = section.getBoundingClientRect();
      const scrollPhase = -sectionRect.top * 0.0045;

      // Sticky canvas aligns to viewport top while inside section
      const stickyTop = Math.max(0, -sectionRect.top);
      const maxSticky = Math.max(0, sectionRect.height - height);
      const clampedSticky = Math.min(stickyTop, maxSticky);
      const canvasViewportTop = sectionRect.top + clampedSticky;

      // Edge fade near top & bottom of section
      const topProgress = Math.min(1, Math.max(0, (height - sectionRect.top) / (height * 0.4)));
      const bottomProgress = Math.min(1, Math.max(0, sectionRect.bottom / (height * 0.45)));
      const sectionFade = Math.min(topProgress, bottomProgress);

      const isMobile = width < 640;
      const centerX = isMobile ? 28 : width * 0.5;
      const headY = height * 0.6;

      ctx.clearRect(0, 0, width, height);
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';

      // Bright vertical gradient from top down to head (60% viewport height)
      const brightGrad = ctx.createLinearGradient(0, 0, 0, headY);
      brightGrad.addColorStop(0, `rgba(47, 123, 255, ${0.02 * sectionFade})`);
      brightGrad.addColorStop(0.45, `rgba(47, 123, 255, ${0.55 * sectionFade})`);
      brightGrad.addColorStop(0.85, `rgba(165, 208, 255, ${0.78 * sectionFade})`);
      brightGrad.addColorStop(1, `rgba(232, 242, 255, ${0.95 * sectionFade})`);

      const faintColor = `rgba(47, 123, 255, ${0.07 * sectionFade})`;

      for (let s = 0; s < STRAND_COUNT; s++) {
        const isThick = s % 5 === 0;
        ctx.lineWidth = isThick ? 1.85 : 0.85;

        // Upper bright section (0 -> headY)
        ctx.strokeStyle = brightGrad;
        ctx.beginPath();
        for (let y = 0; y <= headY; y += 8) {
          const x = getWaveX(centerX, y, s, time, scrollPhase);
          if (y === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();

        // Lower faint section (headY -> height)
        ctx.strokeStyle = faintColor;
        ctx.beginPath();
        for (let y = headY; y <= height; y += 10) {
          const x = getWaveX(centerX, y, s, time, scrollPhase);
          if (y === headY) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }

      // Soft ~90px radial glow at the head
      const headX = getWaveX(centerX, headY, 0, time, scrollPhase);
      const glow = ctx.createRadialGradient(headX, headY, 2, headX, headY, 90);
      glow.addColorStop(0, `rgba(225, 240, 255, ${0.72 * sectionFade})`);
      glow.addColorStop(0.35, `rgba(47, 123, 255, ${0.32 * sectionFade})`);
      glow.addColorStop(1, 'rgba(47, 123, 255, 0)');
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(headX, headY, 90, 0, Math.PI * 2);
      ctx.fill();

      // Check role centers against the 60% head & draw dots + expanding rings
      let changed = false;
      const nextRevealed = [...revealedRef.current];

      for (let i = 0; i < experiences.length; i++) {
        const rowEl = rowRefs.current[i];
        if (!rowEl) continue;

        const rowRect = rowEl.getBoundingClientRect();
        const roleCenterViewportY = rowRect.top + rowRect.height * 0.5;
        const roleLocalY = roleCenterViewportY - canvasViewportTop;

        const shouldReveal = reduceMotion || roleCenterViewportY <= sectionRect.top + clampedSticky + headY;

        if (shouldReveal !== nextRevealed[i]) {
          nextRevealed[i] = shouldReveal;
          changed = true;
          if (shouldReveal && !reduceMotion) {
            ringTimesRef.current[i] = time;
          } else if (!shouldReveal) {
            ringTimesRef.current[i] = -1;
          }
        }

        if (shouldReveal && roleLocalY >= -20 && roleLocalY <= height + 20) {
          const dotX = getWaveX(centerX, roleLocalY, 0, time, scrollPhase);

          // White dot on the trail
          ctx.fillStyle = `rgba(244, 244, 244, ${0.95 * sectionFade})`;
          ctx.beginPath();
          ctx.arc(dotX, roleLocalY, 4.5, 0, Math.PI * 2);
          ctx.fill();

          // Expanding, fading blue ring
          const triggeredAt = ringTimesRef.current[i];
          if (triggeredAt >= 0 && !reduceMotion) {
            const elapsed = time - triggeredAt;
            const duration = 1.1;
            if (elapsed >= 0 && elapsed < duration) {
              const t = elapsed / duration;
              const radius = 6 + t * 34;
              const alpha = (1 - t) * 0.85 * sectionFade;
              ctx.strokeStyle = `rgba(47, 123, 255, ${alpha})`;
              ctx.lineWidth = 1.6;
              ctx.beginPath();
              ctx.arc(dotX, roleLocalY, radius, 0, Math.PI * 2);
              ctx.stroke();
            }
          }
        }
      }

      if (changed) {
        revealedRef.current = nextRevealed;
        setRevealed(nextRevealed);
      }

      ctx.restore();

      if (isInView && !reduceMotion) {
        animId = requestAnimationFrame(draw);
      }
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        isInView = entry.isIntersecting;
        if (isInView) {
          cancelAnimationFrame(animId);
          animId = requestAnimationFrame(draw);
        } else {
          cancelAnimationFrame(animId);
        }
      },
      { threshold: 0.01 }
    );

    resize();
    observer.observe(section);
    window.addEventListener('resize', resize);

    return () => {
      cancelAnimationFrame(animId);
      observer.disconnect();
      window.removeEventListener('resize', resize);
    };
  }, [experiences]);

  return (
    <section
      ref={sectionRef}
      id="experience"
      aria-label="Experience"
      className="exp-silk-section scroll-mt-4"
    >
      {/* Sticky Canvas confined to this section only */}
      <div className="exp-silk-sticky" aria-hidden="true">
        <canvas ref={canvasRef} className="exp-silk-canvas" />
      </div>

      {/* Alternating Role Content */}
      <div className="exp-silk-content">
        <h2 className="exp-silk-heading">Experience</h2>

        <div className="exp-silk-list">
          {experiences.map((exp, idx) => {
            const isLeft = idx % 2 === 0;
            const isRevealed = revealed[idx];

            return (
              <div
                key={exp.id}
                ref={(el) => (rowRefs.current[idx] = el)}
                className="exp-silk-row"
              >
                <article
                  className={`exp-silk-block ${isLeft ? 'is-left' : 'is-right'} ${
                    isRevealed ? 'is-revealed' : ''
                  }`}
                >
                  <h3 className="exp-silk-line exp-silk-role">{exp.role}</h3>
                  <p className="exp-silk-line exp-silk-meta">
                    {exp.company} <span>· {exp.period}</span>
                  </p>
                  <p className="exp-silk-line exp-silk-summary">
                    {exp.description}
                  </p>
                  <ul className="exp-silk-line exp-silk-bullets">
                    {exp.highlights.map((item, hIdx) => (
                      <li key={hIdx}>{item}</li>
                    ))}
                  </ul>
                </article>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ExperienceTimeline;
