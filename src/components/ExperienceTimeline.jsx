import { useState } from 'react';
import { motion } from 'framer-motion';
import { portfolioData } from '../data/portfolioData';

const ExperienceTimeline = () => {
  const { experiences, education, certifications } = portfolioData;
  const [openId, setOpenId] = useState(experiences[0]?.id || null);

  const handleCardPointerMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--cx', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--cy', `${e.clientY - rect.top}px`);
  };

  return (
    <section
      id="experience"
      className="py-[clamp(80px,12vw,160px)] px-[clamp(20px,5vw,64px)] max-w-[1280px] mx-auto scroll-mt-10"
    >
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.8, ease: [0.2, 0.8, 0.2, 1] }}
        className="flex flex-wrap justify-between items-end gap-5 mb-11"
      >
        <h2 className="font-display font-semibold text-[clamp(34px,5.4vw,76px)] leading-none tracking-[-0.035em] text-[#f4f4f4] m-0">
          Experience
        </h2>
        <span className="text-[#979797] text-[15px]">Hover or tap a role</span>
      </motion.div>

      {/* Experience Accordion Rows */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.8, delay: 0.08, ease: [0.2, 0.8, 0.2, 1] }}
        className="mb-16"
      >
        {experiences.map((exp, idx) => {
          const isOpen = openId === exp.id;
          return (
            <article
              key={exp.id}
              tabIndex={0}
              onClick={() => setOpenId((prev) => (prev === exp.id ? null : exp.id))}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setOpenId((prev) => (prev === exp.id ? null : exp.id));
                }
              }}
              className={`group grid grid-cols-1 md:grid-cols-[1fr_auto] gap-x-10 gap-y-2 py-[30px] border-t border-[#242424] cursor-pointer outline-none ${
                idx === experiences.length - 1 ? 'border-b border-[#242424]' : ''
              }`}
            >
              <div>
                <h3
                  className={`font-display font-semibold text-[clamp(26px,3.8vw,48px)] leading-[1.08] tracking-[-0.03em] m-0 transition-all duration-500 ease-[cubic-bezier(.2,.8,.2,1)] ${
                    isOpen
                      ? 'md:translate-x-[18px] text-[#3b82ff]'
                      : 'text-[#f4f4f4] group-hover:md:translate-x-[18px] group-hover:text-[#3b82ff]'
                  }`}
                >
                  {exp.role}{' '}
                  <span className="text-[#979797] font-normal">· {exp.company}</span>
                </h3>
              </div>

              <span className="hidden md:block text-[#979797] self-center text-[16px]">
                {exp.period}
              </span>

              <div
                className={`col-span-full grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(.2,.8,.2,1)] ${
                  isOpen
                    ? 'grid-rows-[1fr]'
                    : 'grid-rows-[1fr] md:grid-rows-[0fr] md:group-hover:grid-rows-[1fr]'
                }`}
              >
                <div className="overflow-hidden flex flex-wrap justify-between items-end gap-x-12 gap-y-4">
                  <div className="mt-3.5 max-w-[60ch] space-y-2 text-[#979797] text-[16px] leading-[1.6]">
                    {exp.highlights.map((item, hIdx) => (
                      <p key={hIdx} className="m-0">
                        • {item}
                      </p>
                    ))}
                  </div>

                  <div className="flex flex-wrap gap-2 mt-4">
                    {exp.skills.map((skill) => (
                      <span
                        key={skill}
                        className="text-[14px] px-[13px] py-[5px] border border-[#242424] rounded-full text-[#979797]"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </motion.div>

      {/* Education & Certifications Spotlight Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div
          onPointerMove={handleCardPointerMove}
          className="cap-card p-[34px]"
        >
          <h3 className="font-display font-semibold text-[28px] leading-[1.1] tracking-[-0.02em] text-[#f4f4f4] m-0 mb-5">
            Education
          </h3>
          <div className="space-y-4">
            {education.map((edu) => (
              <div
                key={edu.id}
                className="pb-4 last:pb-0 border-b last:border-b-0 border-[#242424]"
              >
                <div className="flex flex-wrap justify-between gap-2 text-[14px] text-[#7fc8ff]">
                  <span>{edu.period}</span>
                  <span className="text-[#979797]">{edu.institution}</span>
                </div>
                <div className="font-display font-medium text-[18px] text-[#f4f4f4] mt-1">
                  {edu.degree}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div
          onPointerMove={handleCardPointerMove}
          className="cap-card p-[34px] flex flex-col justify-between"
        >
          <div>
            <h3 className="font-display font-semibold text-[28px] leading-[1.1] tracking-[-0.02em] text-[#f4f4f4] m-0 mb-3">
              Certifications &amp; Focus
            </h3>
            <p className="text-[#979797] text-[16px] m-0 mb-6">
              Specialized in local LLM deployment, Retrieval-Augmented Generation (RAG),
              and full-stack web architecture.
            </p>
          </div>

          {certifications && certifications.length > 0 && (
            <div className="space-y-3">
              {certifications.map((cert) => (
                <div
                  key={cert.id}
                  className="p-4 rounded-2xl border border-[#242424] bg-[#070707]/60 flex items-center justify-between gap-4"
                >
                  <div>
                    <div className="font-display font-semibold text-[18px] text-[#f4f4f4]">
                      {cert.title}
                    </div>
                    <div className="text-[14px] text-[#979797]">{cert.issuer}</div>
                  </div>
                  <span className="text-[13px] px-3 py-1 rounded-full bg-[#3b82ff]/15 text-[#7fc8ff]">
                    Verified
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default ExperienceTimeline;
