import { useRef } from 'react';
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import { Award, Briefcase, GraduationCap, MapPin, ArrowUpRight } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

const ExperienceTimeline = () => {
  const { experiences, education, certifications } = portfolioData;
  const sectionRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  });

  const smooth = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 26,
    mass: 0.45,
  });

  // Vertical scroll drives smooth horizontal career track
  const trackX = useTransform(smooth, [0, 1], ['0%', '-62%']);
  const progressWidth = useTransform(smooth, [0, 1], ['15%', '100%']);

  const handlePointerMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--cx', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--cy', `${e.clientY - rect.top}px`);
  };

  return (
    <section
      ref={sectionRef}
      id="experience"
      className="relative h-[230vh] scroll-mt-4"
    >
      <div className="sticky top-0 h-[100svh] flex flex-col justify-center overflow-hidden pt-20 pb-8">
        {/* Top Header + Horizontal Progress Track */}
        <div className="max-w-[1280px] w-full mx-auto px-[clamp(20px,5vw,64px)] mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="font-display font-semibold text-[clamp(34px,5vw,68px)] leading-none tracking-[-0.035em] text-[#f4f4f4] m-0">
              Experience
            </h2>
            <p className="text-[#979797] text-[15px] sm:text-[16px] mt-2 mb-0">
              AI engineering internships, full-stack delivery &amp; academic credentials.
            </p>
          </div>

          <div className="w-28 sm:w-40 h-1 rounded-full bg-[#242424] overflow-hidden">
            <motion.div
              style={{ width: progressWidth }}
              className="h-full bg-gradient-to-r from-[#3b82ff] to-[#7fc8ff] rounded-full"
            />
          </div>
        </div>

        {/* Horizontal Parallax Career Deck */}
        <div className="w-full overflow-visible pl-[clamp(20px,5vw,64px)]">
          <motion.div
            style={{ x: trackX }}
            className="flex gap-6 w-max will-change-transform pr-[15vw]"
          >
            {experiences.map((exp, idx) => (
              <article
                key={exp.id}
                onPointerMove={handlePointerMove}
                className="cap-card group w-[86vw] sm:w-[520px] lg:w-[580px] shrink-0 p-6 sm:p-8 flex flex-col justify-between min-h-[400px] sm:min-h-[430px]"
              >
                {/* Top Glowing Accent Hairline */}
                <span className="pointer-events-none absolute top-0 left-8 right-8 h-px bg-gradient-to-r from-transparent via-[#3b82ff]/60 to-transparent" />

                {/* Oversized Outlined Number */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none select-none absolute top-3 right-6 font-display font-bold text-[88px] sm:text-[110px] leading-none tracking-[-0.05em] z-0"
                  style={{
                    color: 'transparent',
                    WebkitTextStroke: '1.2px rgba(127, 200, 255, 0.16)',
                  }}
                >
                  {String(idx + 1).padStart(2, '0')}
                </span>

                <div className="relative z-10 space-y-5">
                  {/* Company & Period */}
                  <div className="flex flex-wrap items-center gap-2.5 text-[13px]">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#3b82ff]/15 border border-[#3b82ff]/30 text-[#7fc8ff] font-medium">
                      <Briefcase size={13} />
                      {exp.company}
                    </span>
                    <span className="px-3 py-1 rounded-full border border-[#242424] bg-[#070707]/70 text-[#f4f4f4]">
                      {exp.period}
                    </span>
                    <span className="inline-flex items-center gap-1 text-[#979797]">
                      <MapPin size={12} />
                      {exp.location}
                    </span>
                  </div>

                  {/* Role & Summary */}
                  <div>
                    <h3 className="font-display font-semibold text-[clamp(26px,3vw,36px)] leading-[1.08] tracking-[-0.03em] text-[#f4f4f4] group-hover:text-[#7fc8ff] transition-colors m-0 mb-2">
                      {exp.role}
                    </h3>
                    <p className="text-[15px] text-[#979797] leading-[1.55] m-0">
                      {exp.description}
                    </p>
                  </div>

                  {/* Deliverables */}
                  <ul className="m-0 p-0 list-none space-y-2">
                    {exp.highlights.map((item, hIdx) => (
                      <li
                        key={hIdx}
                        className="flex items-start gap-2.5 text-[14px] text-[#d4d4d8] leading-[1.5]"
                      >
                        <ArrowUpRight
                          size={15}
                          className="text-[#3b82ff] mt-0.5 shrink-0"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Skills Footer */}
                <div className="relative z-10 pt-4 mt-5 border-t border-[#242424] flex flex-wrap gap-2">
                  {exp.skills.map((skill) => (
                    <span
                      key={skill}
                      className="text-[12px] px-3 py-1 rounded-full bg-[#3b82ff]/10 border border-[#3b82ff]/20 text-[#f4f4f4]"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </article>
            ))}

            {/* 4th Card: Education & Certifications */}
            <article
              onPointerMove={handlePointerMove}
              className="cap-card w-[86vw] sm:w-[540px] lg:w-[600px] shrink-0 p-6 sm:p-8 flex flex-col justify-between min-h-[400px] sm:min-h-[430px]"
            >
              <span className="pointer-events-none absolute top-0 left-8 right-8 h-px bg-gradient-to-r from-transparent via-[#7fc8ff]/60 to-transparent" />

              <span
                aria-hidden="true"
                className="pointer-events-none select-none absolute top-3 right-6 font-display font-bold text-[88px] sm:text-[110px] leading-none tracking-[-0.05em] z-0"
                style={{
                  color: 'transparent',
                  WebkitTextStroke: '1.2px rgba(127, 200, 255, 0.16)',
                }}
              >
                04
              </span>

              <div className="relative z-10 space-y-5">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-xl bg-[#3b82ff]/15 border border-[#3b82ff]/30 flex items-center justify-center text-[#7fc8ff]">
                    <GraduationCap size={18} />
                  </div>
                  <h3 className="font-display font-semibold text-[26px] text-[#f4f4f4] m-0">
                    Education &amp; Credentials
                  </h3>
                </div>

                <div className="space-y-3">
                  {education.map((edu) => (
                    <div
                      key={edu.id}
                      className="p-3.5 rounded-2xl border border-[#242424] bg-[#070707]/65 flex flex-wrap items-center justify-between gap-2"
                    >
                      <div>
                        <div className="font-display font-semibold text-[16px] text-[#f4f4f4]">
                          {edu.degree}
                        </div>
                        <div className="text-[13px] text-[#979797]">
                          {edu.institution}
                        </div>
                      </div>
                      <span className="text-[12px] font-mono text-[#7fc8ff]">
                        {edu.period}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {certifications && certifications.length > 0 && (
                <div className="relative z-10 pt-4 mt-4 border-t border-[#242424]">
                  {certifications.map((cert) => (
                    <div
                      key={cert.id}
                      className="p-3.5 rounded-2xl border border-[#3b82ff]/30 bg-[#3b82ff]/10 flex items-center justify-between gap-3"
                    >
                      <div className="flex items-center gap-3">
                        <Award size={18} className="text-[#7fc8ff] shrink-0" />
                        <div>
                          <div className="font-display font-semibold text-[16px] text-[#f4f4f4]">
                            {cert.title}
                          </div>
                          <div className="text-[12px] text-[#979797]">
                            {cert.issuer}
                          </div>
                        </div>
                      </div>
                      <span className="text-[11px] px-2.5 py-1 rounded-full bg-[#3b82ff]/20 text-[#7fc8ff]">
                        Verified
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </article>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ExperienceTimeline;
