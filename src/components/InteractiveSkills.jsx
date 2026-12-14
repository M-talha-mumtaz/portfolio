import { useEffect, useRef, useState } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import {
  Bot,
  BrainCircuit,
  Code2,
  Cpu,
  Database,
  Layers,
  Server,
  Sparkles,
  Terminal,
} from 'lucide-react';
import {
  SiCss,
  SiDart,
  SiExpress,
  SiFastapi,
  SiFlutter,
  SiGit,
  SiHtml5,
  SiJavascript,
  SiMongodb,
  SiMysql,
  SiNodedotjs,
  SiNumpy,
  SiPandas,
  SiPostgresql,
  SiPython,
  SiPytorch,
  SiReact,
  SiScikitlearn,
  SiSwagger,
  SiTailwindcss,
  SiTensorflow,
} from 'react-icons/si';
import './InteractiveSkills.css';

const RESUME_SKILLS = [
  // AI
  { name: 'Gen AI', category: 'AI', color: '#cfe0ff', iconColor: '#A78BFA', Icon: Sparkles },
  { name: 'LLMs', category: 'AI', color: '#cfe0ff', iconColor: '#38BDF8', Icon: BrainCircuit },
  { name: 'RAG', category: 'AI', color: '#cfe0ff', iconColor: '#2f7bff', Icon: Layers },
  { name: 'NLP', category: 'AI', color: '#cfe0ff', iconColor: '#34D399', Icon: Terminal },
  { name: 'AI Agents', category: 'AI', color: '#cfe0ff', iconColor: '#60A5FA', Icon: Bot },
  { name: 'Prompt Eng.', category: 'AI', color: '#cfe0ff', iconColor: '#FBBF24', Icon: Sparkles },
  { name: 'Sentiment AI', category: 'AI', color: '#cfe0ff', iconColor: '#F472B6', Icon: Cpu },
  { name: 'PyTorch', category: 'AI', color: '#cfe0ff', iconColor: '#EE4C2C', Icon: SiPytorch },
  { name: 'TensorFlow', category: 'AI', color: '#cfe0ff', iconColor: '#FF6F00', Icon: SiTensorflow },
  { name: 'Scikit-learn', category: 'AI', color: '#cfe0ff', iconColor: '#F7931E', Icon: SiScikitlearn },
  { name: 'Pandas', category: 'AI', color: '#cfe0ff', iconColor: '#E70488', Icon: SiPandas },
  { name: 'NumPy', category: 'AI', color: '#cfe0ff', iconColor: '#4DABCF', Icon: SiNumpy },

  // Backend
  { name: 'Python', category: 'BACKEND', color: '#d4d4d8', iconColor: '#3776AB', Icon: SiPython },
  { name: 'FastAPI', category: 'BACKEND', color: '#d4d4d8', iconColor: '#009688', Icon: SiFastapi },
  { name: 'Node.js', category: 'BACKEND', color: '#d4d4d8', iconColor: '#5FA04E', Icon: SiNodedotjs },
  { name: 'Express.js', category: 'BACKEND', color: '#d4d4d8', iconColor: '#f4f4f4', Icon: SiExpress },
  { name: 'REST APIs', category: 'BACKEND', color: '#d4d4d8', iconColor: '#7fc8ff', Icon: Server },
  { name: 'MongoDB', category: 'BACKEND', color: '#d4d4d8', iconColor: '#47A248', Icon: SiMongodb },
  { name: 'PostgreSQL', category: 'BACKEND', color: '#d4d4d8', iconColor: '#4169E1', Icon: SiPostgresql },
  { name: 'MySQL', category: 'BACKEND', color: '#d4d4d8', iconColor: '#4479A1', Icon: SiMysql },
  { name: 'SQL', category: 'BACKEND', color: '#d4d4d8', iconColor: '#38BDF8', Icon: Database },
  { name: 'Swagger', category: 'BACKEND', color: '#d4d4d8', iconColor: '#85EA2D', Icon: SiSwagger },
  { name: 'Git & GitHub', category: 'BACKEND', color: '#d4d4d8', iconColor: '#F05032', Icon: SiGit },

  // Frontend
  { name: 'React.js', category: 'FRONTEND', color: '#f4f4f4', iconColor: '#61DAFB', Icon: SiReact },
  { name: 'JavaScript', category: 'FRONTEND', color: '#f4f4f4', iconColor: '#F7DF1E', Icon: SiJavascript },
  { name: 'Tailwind CSS', category: 'FRONTEND', color: '#f4f4f4', iconColor: '#06B6D4', Icon: SiTailwindcss },
  { name: 'HTML5', category: 'FRONTEND', color: '#f4f4f4', iconColor: '#E34F26', Icon: SiHtml5 },
  { name: 'CSS3', category: 'FRONTEND', color: '#f4f4f4', iconColor: '#1572B6', Icon: SiCss },
  { name: 'MERN Stack', category: 'FRONTEND', color: '#f4f4f4', iconColor: '#2f7bff', Icon: Code2 },
  { name: 'Flutter', category: 'FRONTEND', color: '#f4f4f4', iconColor: '#54C5F8', Icon: SiFlutter },
  { name: 'Dart', category: 'FRONTEND', color: '#f4f4f4', iconColor: '#00B4AB', Icon: SiDart },
];

const buildFibonacciPoints = (skills) => {
  const n = skills.length;
  const goldenAngle = Math.PI * (3 - Math.sqrt(5));
  return skills.map((skill, i) => {
    const y = 1 - (i / (n - 1)) * 2;
    const radiusAtY = Math.sqrt(Math.max(0, 1 - y * y));
    const theta = goldenAngle * i;
    return {
      ...skill,
      bx: Math.cos(theta) * radiusAtY,
      by: y,
      bz: Math.sin(theta) * radiusAtY,
    };
  });
};

const createIconBitmap = (IconComponent, color) => {
  const svgMarkup = renderToStaticMarkup(
    <IconComponent size={32} color={color} strokeWidth={1.9} />
  );
  const img = new Image();
  img.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svgMarkup)}`;
  return img;
};

const InteractiveSkills = () => {
  const sectionRef = useRef(null);
  const canvasRef = useRef(null);

  const [activeCaption, setActiveCaption] = useState(null);
  const [isDraggingUI, setIsDraggingUI] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    const canvas = canvasRef.current;
    if (!section || !canvas) return undefined;

    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const nodes = buildFibonacciPoints(RESUME_SKILLS).map((node) => ({
      ...node,
      iconImg: createIconBitmap(node.Icon, node.iconColor),
      iconWhiteImg: createIconBitmap(node.Icon, '#ffffff'),
    }));

    let isInView = false;
    let fontsReady = false;
    let animId = 0;

    let width = 0;
    let height = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let radius = 200;

    const baseTiltX = 0.22;
    let rotX = baseTiltX;
    let rotY = 0;
    let velX = 0;
    let velY = reduceMotion ? 0 : 0.0032;
    let focusTarget = null;

    let dragging = false;
    let movedDistance = 0;
    let lastX = 0;
    let lastY = 0;
    let hoverX = -9999;
    let hoverY = -9999;
    let hoveredIndex = -1;
    let selectedIndex = -1;
    let lastProjected = [];

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      width = rect.width || 600;
      height = rect.height || 480;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const isMobile = width < 640;
      radius = isMobile
        ? Math.min(width * 0.43, height * 0.4)
        : Math.min(width * 0.41, height * 0.43);
    };

    const projectPoints = () => {
      const cosX = Math.cos(rotX);
      const sinX = Math.sin(rotX);
      const cosY = Math.cos(rotY);
      const sinY = Math.sin(rotY);
      const cx = width * 0.5;
      const cy = height * 0.5;
      const spreadX = width < 640 ? 1.05 : 1.18;

      return nodes.map((node, index) => {
        const x1 = node.bx * cosY - node.bz * sinY;
        const z1 = node.bx * sinY + node.bz * cosY;
        const y2 = node.by * cosX - z1 * sinX;
        const z2 = node.by * sinX + z1 * cosX;

        const zn = (z2 + 1) / 2;
        const sx = cx + x1 * radius * spreadX;
        const sy = cy + y2 * radius * 0.94;
        const fontSize = Math.max(11, 11 + 8 * zn);

        return {
          index,
          node,
          sx,
          sy,
          z: z2,
          zn,
          fontSize,
        };
      });
    };

    const findHitSkill = (px, py) => {
      let bestIdx = -1;
      let bestZ = -Infinity;

      for (let i = 0; i < lastProjected.length; i++) {
        const item = lastProjected[i];
        if (item.zn < 0.48) continue;
        const approxHalfW = item.node.name.length * item.fontSize * 0.32 + 18;
        const approxHalfH = item.fontSize * 0.8 + 8;

        if (
          Math.abs(px - item.sx) <= approxHalfW &&
          Math.abs(py - item.sy) <= approxHalfH &&
          item.z > bestZ
        ) {
          bestZ = item.z;
          bestIdx = item.index;
        }
      }
      return bestIdx;
    };

    const rotateSkillToFront = (idx) => {
      const n = nodes[idx];
      if (!n) return;
      const targetY = -Math.atan2(n.bx, n.bz);
      const zAfterY = Math.hypot(n.bx, n.bz);
      const targetX = Math.atan2(n.by, zAfterY);

      const twoPi = Math.PI * 2;
      const diffY = ((targetY - rotY + Math.PI) % twoPi + twoPi) % twoPi - Math.PI;
      focusTarget = {
        rotX: targetX,
        rotY: rotY + diffY,
      };
      velX = 0;
      velY = 0;
      selectedIndex = idx;
      setActiveCaption({ name: n.name, category: n.category });
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      if (!dragging) {
        if (focusTarget) {
          const lerp = reduceMotion ? 1 : 0.1;
          rotX += (focusTarget.rotX - rotX) * lerp;
          rotY += (focusTarget.rotY - rotY) * lerp;
          if (
            Math.abs(focusTarget.rotX - rotX) < 0.002 &&
            Math.abs(focusTarget.rotY - rotY) < 0.002
          ) {
            focusTarget = null;
          }
        } else if (!reduceMotion) {
          rotX += velX;
          rotY += velY;
          velX *= 0.94;
          velY += (0.0032 - velY) * 0.03;
          rotX += (baseTiltX - rotX) * 0.015;
        }
      }

      lastProjected = projectPoints();
      const sorted = [...lastProjected].sort((a, b) => a.z - b.z);

      if (!dragging && hoverX > -5000) {
        const hit = findHitSkill(hoverX, hoverY);
        if (hit !== hoveredIndex) {
          hoveredIndex = hit;
          if (hit >= 0) {
            const n = nodes[hit];
            setActiveCaption({ name: n.name, category: n.category });
          } else if (selectedIndex >= 0) {
            const n = nodes[selectedIndex];
            setActiveCaption({ name: n.name, category: n.category });
          } else {
            setActiveCaption(null);
          }
        }
      }

      const activeHighlight = hoveredIndex >= 0 ? hoveredIndex : selectedIndex;
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';

      for (let i = 0; i < sorted.length; i++) {
        const item = sorted[i];
        const isHighlighted = item.index === activeHighlight;
        let alpha = 0.25 + 0.75 * item.zn;
        if (hoveredIndex >= 0 && !isHighlighted) {
          alpha *= 0.55;
        }

        const size = isHighlighted ? item.fontSize + 3 : item.fontSize;
        const iconSize = size * 1.05;
        const gap = 6;

        ctx.font = `${isHighlighted ? 600 : 500} ${size.toFixed(1)}px "Inter Tight", "Helvetica Neue", Arial, sans-serif`;
        const textWidth = ctx.measureText(item.node.name).width;
        const totalWidth = iconSize + gap + textWidth;
        const startX = item.sx - totalWidth * 0.5;

        ctx.globalAlpha = Math.max(0.15, Math.min(1, alpha));
        ctx.fillStyle = isHighlighted ? '#ffffff' : item.node.color;

        if (isHighlighted) {
          ctx.shadowColor = '#2f7bff';
          ctx.shadowBlur = 14;
        } else {
          ctx.shadowBlur = 0;
        }

        const img = isHighlighted ? item.node.iconWhiteImg : item.node.iconImg;
        if (img && img.complete && img.naturalWidth > 0) {
          ctx.drawImage(img, startX, item.sy - iconSize * 0.5, iconSize, iconSize);
        }

        ctx.fillText(item.node.name, startX + iconSize + gap, item.sy);
      }

      ctx.shadowBlur = 0;
      ctx.globalAlpha = 1;

      if (isInView) {
        animId = requestAnimationFrame(draw);
      }
    };

    const getCanvasCoords = (clientX, clientY) => {
      const rect = canvas.getBoundingClientRect();
      return { x: clientX - rect.left, y: clientY - rect.top };
    };

    const onPointerDown = (e) => {
      dragging = true;
      focusTarget = null;
      movedDistance = 0;
      lastX = e.clientX;
      lastY = e.clientY;
      setIsDraggingUI(true);
      if (canvas.setPointerCapture) {
        try {
          canvas.setPointerCapture(e.pointerId);
        } catch {
          // Ignore capture errors on synthetic events
        }
      }
    };

    const onPointerMove = (e) => {
      const coords = getCanvasCoords(e.clientX, e.clientY);
      hoverX = coords.x;
      hoverY = coords.y;

      if (!dragging) return;
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      movedDistance += Math.hypot(dx, dy);
      lastX = e.clientX;
      lastY = e.clientY;

      velY = dx * 0.0055;
      velX = dy * 0.0055;
      rotY += velY;
      rotX += velX;
    };

    const onPointerUp = (e) => {
      if (!dragging) return;
      dragging = false;
      setIsDraggingUI(false);

      if (movedDistance < 6) {
        const coords = getCanvasCoords(e.clientX, e.clientY);
        const hit = findHitSkill(coords.x, coords.y);
        if (hit >= 0) {
          rotateSkillToFront(hit);
        }
      }
    };

    const onPointerLeave = () => {
      hoverX = -9999;
      hoverY = -9999;
      hoveredIndex = -1;
      if (!dragging && selectedIndex < 0) {
        setActiveCaption(null);
      }
    };

    const startGlobe = () => {
      resize();
      if (isInView) {
        cancelAnimationFrame(animId);
        animId = requestAnimationFrame(draw);
      }
    };

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        fontsReady = true;
        startGlobe();
      });
    } else {
      fontsReady = true;
      startGlobe();
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        isInView = entry.isIntersecting;
        if (isInView && fontsReady) {
          cancelAnimationFrame(animId);
          animId = requestAnimationFrame(draw);
        } else {
          cancelAnimationFrame(animId);
        }
      },
      { threshold: 0.01 }
    );

    observer.observe(section);
    window.addEventListener('resize', resize);
    canvas.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerup', onPointerUp);
    canvas.addEventListener('pointerleave', onPointerLeave);

    return () => {
      cancelAnimationFrame(animId);
      observer.disconnect();
      window.removeEventListener('resize', resize);
      canvas.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      canvas.removeEventListener('pointerleave', onPointerLeave);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="skills"
      aria-label="Skills globe"
      className="skills-globe-section scroll-mt-4"
    >
      <div className="skills-globe-header">
        <h2 className="skills-globe-heading">Skills</h2>
      </div>

      <div className="skills-globe-stage">
        <canvas
          ref={canvasRef}
          className={`skills-globe-canvas ${isDraggingUI ? 'is-dragging' : ''}`}
          aria-hidden="true"
        />
      </div>

      <div className="skills-globe-caption" aria-live="polite">
        {activeCaption ? (
          <>
            <span className="skills-globe-caption-name">{activeCaption.name}</span>
            <span className="skills-globe-caption-cat">{activeCaption.category}</span>
          </>
        ) : (
          <span className="skills-globe-caption-idle">
            Drag to spin or click a skill
          </span>
        )}
      </div>

      <ul className="skills-sr-only">
        {RESUME_SKILLS.map((skill) => (
          <li key={skill.name}>
            {skill.name} ({skill.category})
          </li>
        ))}
      </ul>
    </section>
  );
};

export default InteractiveSkills;
