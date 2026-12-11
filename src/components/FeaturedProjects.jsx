import { useRef } from 'react';
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import { ArrowUpRight, Sparkles } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';
import { portfolioData } from '../data/portfolioData';
import '../utils/project-laptop';

const projectMeta = {
  studix: {
    year: '2026',
    tag: 'RAG / EdTech',
    highlights: [
      'Local Qwen LLM + RAG over textbooks & past papers',
      'Past-paper frequency analysis for recurring patterns',
      'Automated test generation, grading & weak-topic detection',
    ],
    previewLines: [
      'pipeline: RAG + Local Qwen',
      'corpus: Textbooks & Past Papers',
      'output: Adaptive Practice Tests',
    ],
  },
  'stock-chatbot': {
    year: '2026',
    tag: 'AI / FinTech',
    highlights: [
      'Locally hosted Qwen LLM for intent detection & NLP',
      'XGBoost directional forecasting & ML predictions',
      'Real-time REST APIs serving live market data',
    ],
  },
  'nlp-sentiment': {
    year: '2026',
    tag: 'NLP / Research',
    highlights: [
      'Fine-tuned DistilBERT transformer classification',
      'Benchmarked against LSTM & GRU recurrent baselines',
      'End-to-end tokenization & evaluation pipeline',
    ],
    previewLines: [
      'models: DistilBERT · LSTM · GRU',
      'task: Multi-class Sentiment',
      'framework: PyTorch + Transformers',
    ],
  },
  mentairo: {
    year: '2025',
    tag: 'Mobile / HealthTech',
    highlights: [
      'End-to-end encrypted real-time video consultations',
      'Live scheduling queues & appointment management',
      'Cross-platform Flutter & Agora RTC architecture',
    ],
  },
  salon: {
    year: '2025',
    tag: 'Full Stack / SaaS',
    highlights: [
      'Real-time service booking & slot management',
      'Secure admin dashboard & analytics hub',
      'Responsive MERN stack web experience',
    ],
  },
};

const getProjectRange = (index, total) => {
  const step = 1 / total;
  const start = index * step;
  const enterEnd = start + step * 0.24;
  const exitStart = start + step * 0.76;
  const end = (index + 1) * step;

  const isFirst = index === 0;
  const isLast = index === total - 1;

  const range = isFirst
    ? [0, exitStart, end]
    : isLast
    ? [start, enterEnd, 1]
    : [start, enterEnd, exitStart, end];

  return { range, isFirst, isLast };
};

const EditorialTextSpread = ({ project, index, total, progress }) => {
  const meta = projectMeta[project.id] || {
    year: '2026',
    tag: 'Project',
    highlights: [],
  };

  const numStr = String(index + 1).padStart(2, '0');
  const { range, isFirst, isLast } = getProjectRange(index, total);

  const spreadOpacity = useTransform(
    progress,
    range,
    isFirst ? [1, 1, 0] : isLast ? [0, 1, 1] : [0, 1, 1, 0]
  );
  const pointerEvents = useTransform(spreadOpacity, (v) => (v > 0.5 ? 'auto' : 'none'));

  const numberX = useTransform(
    progress,
    range,
    isFirst ? ['0%', '0%', '-12%'] : isLast ? ['12%', '0%', '0%'] : ['12%', '0%', '0%', '-12%']
  );
  const numberOpacity = useTransform(
    progress,
    range,
    isFirst ? [1, 1, 0] : isLast ? [0, 1, 1] : [0, 1, 1, 0]
  );

  const titleY = useTransform(
    progress,
    range,
    isFirst ? ['0%', '0%', '-110%'] : isLast ? ['110%', '0%', '0%'] : ['110%', '0%', '0%', '-110%']
  );

  const bodyY = useTransform(
    progress,
    range,
    isFirst ? [0, 0, -28] : isLast ? [28, 0, 0] : [28, 0, 0, -28]
  );

  return (
    <motion.article
      style={{ opacity: spreadOpacity, pointerEvents }}
      className="absolute inset-0 flex items-center"
    >
      {/* Huge Outlined Background Number */}
      <motion.div
        style={{ x: numberX, opacity: numberOpacity }}
        aria-hidden="true"
        className="pointer-events-none select-none absolute -top-6 sm:-top-10 -left-2 sm:-left-4 z-0 font-display font-bold leading-none tracking-[-0.05em] text-[clamp(140px,22vw,270px)]"
      >
        <span
          style={{
            color: 'transparent',
            WebkitTextStroke: '1.5px rgba(127, 200, 255, 0.2)',
          }}
        >
          {numStr}
        </span>
      </motion.div>

      {/* Editorial Copy */}
      <div className="relative z-10 w-full space-y-5">
        <motion.div
          style={{ y: bodyY }}
          className="flex flex-wrap items-center gap-3 text-[13px] font-medium"
        >
          <span className="text-[#7fc8ff] font-display">{numStr}</span>
          <span className="w-6 h-px bg-[#242424]" />
          <span className="text-[#979797] uppercase tracking-wider text-[12px]">
            {meta.tag}
          </span>
          <span className="text-[#242424]">·</span>
          <span className="text-[#979797] text-[12px]">{meta.year}</span>
          {project.status && (
            <span className="px-2.5 py-0.5 rounded-full bg-[#3b82ff]/12 text-[12px] text-[#7fc8ff]">
              {project.status}
            </span>
          )}
        </motion.div>

        {/* Masked Title Reveal */}
        <div className="overflow-hidden py-1">
          <motion.h3
            style={{ y: titleY }}
            className="font-display font-semibold text-[clamp(30px,4vw,52px)] leading-[1.02] tracking-[-0.035em] text-[#f4f4f4] m-0"
          >
            {project.title}
          </motion.h3>
        </div>

        <motion.div style={{ y: bodyY }} className="space-y-4">
          <p className="text-[#979797] text-[15px] sm:text-[17px] leading-[1.6] m-0 max-w-[48ch]">
            {project.description}
          </p>

          {meta.highlights && meta.highlights.length > 0 && (
            <ul className="hidden sm:block m-0 p-0 list-none space-y-1.5">
              {meta.highlights.map((item, i) => (
                <li
                  key={i}
                  className="flex items-start gap-2.5 text-[14px] text-[#d4d4d8]"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-[#3b82ff] mt-2 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          )}

          <div className="pt-3 border-t border-[#242424] flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-1.5">
              {project.tech.map((tech) => (
                <span
                  key={tech}
                  className="text-[12px] px-3 py-1 rounded-full border border-[#242424] bg-[#111111]/80 text-[#979797]"
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="flex items-center gap-2 ml-auto">
              {project.link && (
                <a
                  href={project.link}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#f4f4f4] hover:bg-[#3b82ff] text-[#070707] text-[13px] font-medium transition-colors cursor-pointer"
                >
                  Live <ArrowUpRight size={14} />
                </a>
              )}
              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#f4f4f4] hover:bg-[#3b82ff] text-[#070707] text-[13px] font-medium transition-colors cursor-pointer"
                >
                  <FaGithub size={14} />
                  <span>View Code</span>
                  <ArrowUpRight size={13} />
                </a>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </motion.article>
  );
};

const LaptopScreenSlide = ({ project, index, total, progress }) => {
  const meta = projectMeta[project.id] || {
    year: '2026',
    tag: 'Project',
  };
  const numStr = String(index + 1).padStart(2, '0');
  const { range, isFirst, isLast } = getProjectRange(index, total);

  // Horizontal swipe across the laptop screen as user scrolls
  const screenX = useTransform(
    progress,
    range,
    isFirst ? ['0%', '0%', '-100%'] : isLast ? ['100%', '0%', '0%'] : ['100%', '0%', '0%', '-100%']
  );

  return (
    <motion.div
      style={{ x: screenX }}
      className="absolute inset-0 w-full h-full will-change-transform"
    >
      {project.image ? (
        <img
          src={project.image}
          alt={project.title}
          loading="lazy"
          decoding="async"
          className="w-full h-full object-fill block"
        />
      ) : (
        <div className="w-full h-full p-5 sm:p-6 flex flex-col justify-between bg-[radial-gradient(circle_at_top_right,rgba(59,130,255,0.22),#070707_70%)]">
          <div className="flex items-center justify-between text-[12px] text-[#979797]">
            <span className="inline-flex items-center gap-1.5 text-[#7fc8ff]">
              <Sparkles size={13} />
              {meta.tag}
            </span>
            <span>Issue {numStr}</span>
          </div>

          <div className="space-y-2 font-mono text-[11px] sm:text-[13px] text-[#e4e4e7]">
            {(meta.previewLines || []).map((line) => (
              <div
                key={line}
                className="px-3 py-1.5 rounded-lg bg-[#070707]/85 border border-[#242424] truncate"
              >
                {line}
              </div>
            ))}
          </div>
        </div>
      )}
    </motion.div>
  );
};

const FeaturedProjects = () => {
  const { projects } = portfolioData;
  const containerRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 24,
    mass: 0.45,
  });

  const progressBarScaleX = useTransform(smoothProgress, [0, 1], [0.06, 1]);

  return (
    <section
      ref={containerRef}
      id="projects"
      style={{ height: `${projects.length * 55}vh` }}
      className="relative max-w-[1280px] mx-auto px-[clamp(20px,5vw,64px)] scroll-mt-4"
    >
      {/* Sticky Magazine Viewport */}
      <div className="sticky top-0 h-[100svh] flex flex-col justify-center pt-20 pb-8">
        {/* Top Editorial Bar */}
        <div className="flex items-end justify-between gap-4 pb-5 border-b border-[#242424] mb-6 sm:mb-8">
          <h2 className="font-display font-semibold text-[clamp(28px,4.2vw,54px)] leading-none tracking-[-0.035em] text-[#f4f4f4] m-0">
            Selected work
          </h2>

          <div className="w-24 sm:w-32 h-1 rounded-full bg-[#242424] overflow-hidden">
            <motion.div
              style={{ scaleX: progressBarScaleX, transformOrigin: 'left' }}
              className="w-full h-full bg-[#3b82ff] rounded-full"
            />
          </div>
        </div>

        {/* 2-Column Stage: Left Editorial Text Transitions + Right Stationary Laptop with Swiping Screens */}
        <div className="relative w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* LEFT: Editorial Text Spreads */}
          <div className="lg:col-span-6 relative h-[350px] sm:h-[380px] lg:h-[430px] order-2 lg:order-1">
            {projects.map((project, idx) => (
              <EditorialTextSpread
                key={project.id}
                project={project}
                index={idx}
                total={projects.length}
                progress={smoothProgress}
              />
            ))}
          </div>

          {/* RIGHT: Stationary 3D Laptop (stays fixed once appeared; screen swipes internally) */}
          <div className="lg:col-span-6 order-1 lg:order-2 flex items-center justify-center overflow-visible">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
              className="relative w-full max-w-[440px] lg:max-w-[475px] overflow-visible"
            >
              <project-laptop>
                <div className="relative w-full h-full overflow-hidden">
                  {projects.map((project, idx) => (
                    <LaptopScreenSlide
                      key={project.id}
                      project={project}
                      index={idx}
                      total={projects.length}
                      progress={smoothProgress}
                    />
                  ))}
                </div>
              </project-laptop>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturedProjects;
