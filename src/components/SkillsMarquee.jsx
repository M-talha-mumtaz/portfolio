import {
  BrainCircuit,
  Bot,
  Database,
  Layers,
  Terminal,
} from 'lucide-react';
import {
  SiPython,
  SiReact,
  SiNodedotjs,
  SiFastapi,
  SiExpress,
  SiPytorch,
  SiTensorflow,
  SiScikitlearn,
  SiMongodb,
  SiPostgresql,
  SiMysql,
  SiTailwindcss,
  SiFlutter,
  SiDart,
  SiGit,
  SiDocker,
} from 'react-icons/si';

const skills = [
  { name: 'LLMs', icon: BrainCircuit, color: '#7fc8ff' },
  { name: 'RAG Pipelines', icon: Layers, color: '#3b82ff' },
  { name: 'Python', icon: SiPython, color: '#3776AB' },
  { name: 'React.js', icon: SiReact, color: '#61DAFB' },
  { name: 'Node.js', icon: SiNodedotjs, color: '#5FA04E' },
  { name: 'FastAPI', icon: SiFastapi, color: '#009688' },
  { name: 'Express.js', icon: SiExpress, color: '#f4f4f4' },
  { name: 'PyTorch', icon: SiPytorch, color: '#EE4C2C' },
  { name: 'TensorFlow', icon: SiTensorflow, color: '#FF6F00' },
  { name: 'Scikit-learn', icon: SiScikitlearn, color: '#F7931E' },
  { name: 'AI Agents', icon: Bot, color: '#7fc8ff' },
  { name: 'NLP', icon: Terminal, color: '#3b82ff' },
  { name: 'MongoDB', icon: SiMongodb, color: '#47A248' },
  { name: 'PostgreSQL', icon: SiPostgresql, color: '#4169E1' },
  { name: 'MySQL', icon: SiMysql, color: '#4479A1' },
  { name: 'Tailwind CSS', icon: SiTailwindcss, color: '#06B6D4' },
  { name: 'Flutter', icon: SiFlutter, color: '#54C5F8' },
  { name: 'Dart', icon: SiDart, color: '#00B4AB' },
  { name: 'REST APIs', icon: Database, color: '#7fc8ff' },
  { name: 'Git', icon: SiGit, color: '#F05032' },
  { name: 'Docker', icon: SiDocker, color: '#2496ED' },
];

const SkillsMarquee = () => {
  const track = [...skills, ...skills];

  return (
    <div
      aria-label="Technical skills carousel"
      className="relative w-full py-8 border-y border-[#242424] bg-[#070707] overflow-hidden select-none"
      style={{
        WebkitMaskImage:
          'linear-gradient(to right, transparent 0%, black 8%, black 92%, transparent 100%)',
        maskImage:
          'linear-gradient(to right, transparent 0%, black 8%, black 92%, transparent 100%)',
      }}
    >
      <div className="animate-marquee gap-5 items-center">
        {track.map((skill, idx) => {
          const Icon = skill.icon;
          return (
            <div
              key={`${skill.name}-${idx}`}
              className="inline-flex items-center gap-3 px-6 py-3.5 rounded-full border border-[#242424] bg-[#111111]/85 transition-colors shrink-0"
            >
              <Icon size={20} style={{ color: skill.color }} className="shrink-0" />
              <span className="font-display font-medium text-[17px] sm:text-[18px] text-[#f4f4f4] whitespace-nowrap">
                {skill.name}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default SkillsMarquee;
