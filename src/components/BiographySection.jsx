import { motion } from 'framer-motion';
import {
  MapPin,
  BrainCircuit,
  Code2,
  Smartphone,
  ArrowUpRight,
} from 'lucide-react';
import {
  SiPython,
  SiFastapi,
  SiPytorch,
  SiReact,
  SiNodedotjs,
  SiMongodb,
  SiFlutter,
  SiDart,
} from 'react-icons/si';
import { portfolioData } from '../data/portfolioData';

const pillars = [
  {
    id: 'aiml',
    title: 'Software Engineer',
    badge: 'LLM & RAG',
    icon: BrainCircuit,
    description:
      'Deploying locally hosted Qwen LLMs, RAG pipelines over custom corpora, and NLP/ML inference systems with FastAPI and PyTorch.',
    techs: [
      { name: 'Python', icon: SiPython, color: '#387EB8' },
      { name: 'FastAPI', icon: SiFastapi, color: '#009688' },
      { name: 'PyTorch', icon: SiPytorch, color: '#EE4C2C' },
    ],
  },
  {
    id: 'fullstack',
    title: 'Full Stack Web',
    badge: 'MERN & REST',
    icon: Code2,
    description:
      'Architecting responsive React interfaces and Node.js/Express APIs backed by MongoDB and PostgreSQL for real-time applications.',
    techs: [
      { name: 'React', icon: SiReact, color: '#61DAFB' },
      { name: 'Node.js', icon: SiNodedotjs, color: '#5FA04E' },
      { name: 'MongoDB', icon: SiMongodb, color: '#47A248' },
    ],
  },
  {
    id: 'mobile',
    title: 'Mobile Systems',
    badge: 'CROSS-PLATFORM',
    icon: Smartphone,
    description:
      'Building smooth 60fps cross-platform mobile apps with Flutter, Dart, and real-time Agora RTC video/audio channels.',
    techs: [
      { name: 'Flutter', icon: SiFlutter, color: '#54C5F8' },
      { name: 'Dart', icon: SiDart, color: '#00B4AB' },
    ],
  },
];

const BiographySection = () => {
  const { profile } = portfolioData;

  return (
    <section
      id="about"
      className="py-24 px-5 sm:px-8 lg:px-14 relative overflow-hidden bg-[#08080a] scroll-mt-16"
    >
      <div className="max-w-7xl mx-auto relative z-10 space-y-10">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <span className="text-xs font-mono uppercase tracking-[0.25em] text-zinc-500 block mb-2">
              01 — About
            </span>
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-white tracking-tight">
              Engineering intelligent systems.
            </h2>
          </div>

          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#101014] border border-white/[0.08] text-xs font-mono text-zinc-400 self-start sm:self-auto">
            <MapPin size={13} className="text-zinc-300" />
            <span>{profile.location}</span>
          </div>
        </div>

        {/* Top Row: Narrative + Core Specs */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-8 rounded-3xl bg-[#101014] border border-white/[0.08] p-7 sm:p-9 flex flex-col justify-between gap-6"
          >
            <p className="text-base sm:text-xl text-zinc-300 leading-relaxed font-normal">
              I am a <span className="text-white font-semibold">Software Engineer</span> and
              final-year Computer Science student with hands-on experience building{' '}
              <span className="text-white font-semibold">LLM applications</span>,{' '}
              <span className="text-white font-semibold">RAG pipelines</span>, and
              full-stack web systems using Python, FastAPI, and the MERN stack. From
              deploying locally hosted Qwen models at{' '}
              <span className="text-white font-medium">NETSOL Technologies</span> to
              building Studix at{' '}
              <span className="text-white font-medium">NCAI, UET</span>, I craft
              resilient, production-ready AI products.
            </p>

            <div className="pt-5 border-t border-white/[0.06] flex flex-wrap items-center justify-between gap-4 text-xs font-mono text-zinc-500">
              <span>Python · FastAPI · Qwen · RAG · MERN</span>
              <a
                href="#experience"
                className="inline-flex items-center gap-1 text-zinc-200 hover:text-white transition-colors cursor-pointer"
              >
                View Experience <ArrowUpRight size={14} />
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.6, delay: 0.08 }}
            className="lg:col-span-4 rounded-3xl bg-[#101014] border border-white/[0.08] p-7 flex flex-col justify-between"
          >
            <div className="flex items-center justify-between pb-4 border-b border-white/[0.06]">
              <span className="text-xs font-mono uppercase tracking-widest text-zinc-400">
                Core Stack
              </span>
              <span className="text-[10px] font-mono text-zinc-500">2026</span>
            </div>

            <div className="space-y-3.5 py-4 font-mono text-xs">
              <div className="flex justify-between gap-2">
                <span className="text-zinc-500">Focus</span>
                <span className="text-white font-medium text-right">AI Engineering & LLMs</span>
              </div>
              <div className="flex justify-between gap-2">
                <span className="text-zinc-500">AI / ML</span>
                <span className="text-zinc-300 text-right">Qwen · RAG · PyTorch</span>
              </div>
              <div className="flex justify-between gap-2">
                <span className="text-zinc-500">Backend</span>
                <span className="text-zinc-300 text-right">FastAPI · Node · Express</span>
              </div>
              <div className="flex justify-between gap-2">
                <span className="text-zinc-500">Frontend</span>
                <span className="text-zinc-300 text-right">React · Tailwind · Flutter</span>
              </div>
              <div className="flex justify-between gap-2">
                <span className="text-zinc-500">Databases</span>
                <span className="text-zinc-300 text-right">MongoDB · PostgreSQL · MySQL</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Bottom Row: 3 Capabilities */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {pillars.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <motion.div
                key={pillar.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className="group rounded-3xl bg-[#101014] border border-white/[0.08] hover:border-white/20 p-6 sm:p-7 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-11 h-11 rounded-2xl bg-white/[0.04] border border-white/10 flex items-center justify-center text-zinc-200 group-hover:bg-white group-hover:text-zinc-950 transition-colors duration-300">
                      <Icon size={19} />
                    </div>
                    <span className="text-[10px] font-mono uppercase tracking-wider text-zinc-500">
                      {pillar.badge}
                    </span>
                  </div>

                  <h3 className="text-lg font-display font-bold text-white mb-2">
                    {pillar.title}
                  </h3>
                  <p className="text-sm text-zinc-400 leading-relaxed mb-6">
                    {pillar.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-white/[0.06] flex flex-wrap gap-2">
                  {pillar.techs.map((tech) => {
                    const TechIcon = tech.icon;
                    return (
                      <span
                        key={tech.name}
                        className="inline-flex items-center gap-1.5 text-[11px] font-mono px-2.5 py-1 rounded-lg bg-white/[0.03] border border-white/[0.06] text-zinc-300"
                      >
                        <TechIcon className="w-3.5 h-3.5" style={{ color: tech.color }} />
                        {tech.name}
                      </span>
                    );
                  })}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default BiographySection;
