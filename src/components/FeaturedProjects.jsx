import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

const projectYears = {
  'stock-chatbot': '2026',
  studix: '2026',
  'nlp-sentiment': '2026',
  mentairo: '2025',
  salon: '2025',
};

const FeaturedProjects = () => {
  const { projects } = portfolioData;
  const [openId, setOpenId] = useState(null);

  const toggleRow = (id) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="projects"
      className="py-[clamp(80px,12vw,160px)] px-[clamp(20px,5vw,64px)] max-w-[1280px] mx-auto scroll-mt-10"
    >
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.8, ease: [0.2, 0.8, 0.2, 1] }}
        className="flex flex-wrap justify-between items-end gap-5 mb-11"
      >
        <h2 className="font-display font-semibold text-[clamp(34px,5.4vw,76px)] leading-none tracking-[-0.035em] text-[#f4f4f4] m-0">
          Selected work
        </h2>
        <span className="text-[#979797] text-[15px]">Hover or tap a project</span>
      </motion.div>

      {/* Expandable Accordion Rows */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.8, delay: 0.08, ease: [0.2, 0.8, 0.2, 1] }}
      >
        {projects.map((project, idx) => {
          const isOpen = openId === project.id;
          const year = projectYears[project.id] || '2026';

          return (
            <article
              key={project.id}
              tabIndex={0}
              onClick={() => toggleRow(project.id)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  toggleRow(project.id);
                }
              }}
              className={`group grid grid-cols-1 md:grid-cols-[1fr_auto] gap-x-10 gap-y-2 py-[34px] border-t border-[#242424] cursor-pointer outline-none ${
                idx === projects.length - 1 ? 'border-b border-[#242424]' : ''
              }`}
            >
              <h3
                className={`font-display font-semibold text-[clamp(30px,4.6vw,64px)] leading-[1.05] tracking-[-0.03em] m-0 transition-all duration-500 ease-[cubic-bezier(.2,.8,.2,1)] ${
                  isOpen
                    ? 'md:translate-x-[18px] text-[#3b82ff]'
                    : 'text-[#f4f4f4] group-hover:md:translate-x-[18px] group-hover:text-[#3b82ff] group-focus-within:md:translate-x-[18px] group-focus-within:text-[#3b82ff]'
                }`}
              >
                {project.title}
              </h3>

              <span className="hidden md:block text-[#979797] self-center text-[17px]">
                {year}
              </span>

              {/* Expandable Details */}
              <div
                className={`col-span-full grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(.2,.8,.2,1)] ${
                  isOpen
                    ? 'grid-rows-[1fr]'
                    : 'grid-rows-[1fr] md:grid-rows-[0fr] md:group-hover:grid-rows-[1fr] md:group-focus-within:grid-rows-[1fr]'
                }`}
              >
                <div className="overflow-hidden flex flex-wrap justify-between items-end gap-x-12 gap-y-4">
                  <p className="mt-3.5 mb-0 max-w-[56ch] text-[#979797] text-[16px] leading-[1.6]">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap items-center gap-2 mt-4">
                    {project.tech.map((tag) => (
                      <span
                        key={tag}
                        className="text-[14px] px-[13px] py-[5px] border border-[#242424] rounded-full text-[#979797]"
                      >
                        {tag}
                      </span>
                    ))}

                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex items-center gap-1 text-[14px] px-[14px] py-[5px] rounded-full border border-[#3b82ff]/40 text-[#7fc8ff] hover:bg-[#3b82ff] hover:text-[#070707] transition-colors"
                      >
                        GitHub <ArrowUpRight size={14} />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </motion.div>
    </section>
  );
};

export default FeaturedProjects;
