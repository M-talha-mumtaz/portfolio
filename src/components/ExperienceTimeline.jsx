import { useRef } from 'react';
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import { Award, Briefcase, GraduationCap, MapPin } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

const PerspectiveExperienceCard = ({ exp, index }) => {
  const cardRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ['start end', 'center center'],
  });

  const smooth = useSpring(scrollYProgress, {
    stiffness: 95,
    damping: 22,
    mass: 0.6,
  });

  const rotateX = useTransform(smooth, [0, 1], [12, 0]);
  const y = useTransform(smooth, [0, 1], [52, 0]);
  const scale = useTransform(smooth, [0, 1], [0.94, 1]);
  const opacity = useTransform(smooth, [0, 0.55, 1], [0.2, 0.85, 1]);

  const handlePointerMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--cx', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--cy', `${e.clientY - rect.top}px`);
  };

  return (
    <div ref={cardRef} className="perspective-stage">
      <motion.article
        style={{
          rotateX,
          y,
          scale,
          opacity,
          transformOrigin: 'top center',
        }}
        onPointerMove={handlePointerMove}
        className="cap-card p-6 sm:p-8 will-change-transform"
      >
        <div className="relative z-10 space-y-5">
          {/* Top Metadata */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="inline-flex items-center gap-2 text-[13px] font-medium text-[#7fc8ff]">
              <Briefcase size={14} />
              <span>{exp.company}</span>
            </span>

            <div className="flex items-center gap-2 text-[13px] text-[#979797]">
              <span className="inline-flex items-center gap-1">
                <MapPin size={12} />
                {exp.location}
              </span>
              <span className="text-[#242424]">·</span>
              <span className="px-2.5 py-0.5 rounded-full border border-[#242424] bg-[#070707]/70 text-[#f4f4f4]">
                {exp.period}
              </span>
            </div>
          </div>

          {/* Role Title */}
          <div>
            <div className="text-[12px] font-mono text-[#979797] mb-1">
              ROLE {String(index + 1).padStart(2, '0')}
            </div>
            <h3 className="font-display font-semibold text-[clamp(24px,3vw,34px)] leading-[1.1] tracking-[-0.03em] text-[#f4f4f4] m-0">
              {exp.role}
            </h3>
          </div>

          {/* Highlights */}
          <ul className="m-0 p-0 list-none space-y-2.5">
            {exp.highlights.map((item, idx) => (
              <li
                key={idx}
                className="flex items-start gap-2.5 text-[15px] text-[#d4d4d8] leading-[1.6]"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-[#3b82ff] mt-2.5 shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          {/* Skills */}
          <div className="pt-3 border-t border-[#242424] flex flex-wrap gap-2">
            {exp.skills.map((skill) => (
              <span
                key={skill}
                className="text-[13px] px-3 py-1 rounded-full bg-[#3b82ff]/12 text-[#f4f4f4]"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      </motion.article>
    </div>
  );
};

const PerspectiveCredentialsCard = ({ education, certifications }) => {
  const cardRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ['start end', 'center center'],
  });

  const smooth = useSpring(scrollYProgress, {
    stiffness: 95,
    damping: 22,
    mass: 0.6,
  });

  const rotateX = useTransform(smooth, [0, 1], [12, 0]);
  const y = useTransform(smooth, [0, 1], [52, 0]);
  const scale = useTransform(smooth, [0, 1], [0.94, 1]);
  const opacity = useTransform(smooth, [0, 0.55, 1], [0.2, 0.85, 1]);

  const handlePointerMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--cx', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--cy', `${e.clientY - rect.top}px`);
  };

  return (
    <div ref={cardRef} className="perspective-stage">
      <motion.div
        style={{
          rotateX,
          y,
          scale,
          opacity,
          transformOrigin: 'top center',
        }}
        onPointerMove={handlePointerMove}
        className="cap-card p-6 sm:p-8 will-change-transform"
      >
        <div className="relative z-10 space-y-6">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-[#3b82ff]/15 border border-[#3b82ff]/30 flex items-center justify-center text-[#7fc8ff]">
              <GraduationCap size={18} />
            </div>
            <h3 className="font-display font-semibold text-[24px] text-[#f4f4f4] m-0">
              Education &amp; Credentials
            </h3>
          </div>

          <div className="space-y-4">
            {education.map((edu) => (
              <div
                key={edu.id}
                className="pb-4 last:pb-0 border-b last:border-b-0 border-[#242424]"
              >
                <div className="flex flex-wrap justify-between gap-2 text-[13px] text-[#7fc8ff]">
                  <span>{edu.period}</span>
                  <span className="text-[#979797]">{edu.institution}</span>
                </div>
                <div className="font-display font-medium text-[18px] text-[#f4f4f4] mt-1">
                  {edu.degree}
                </div>
              </div>
            ))}
          </div>

          {certifications && certifications.length > 0 && (
            <div className="pt-4 border-t border-[#242424]">
              <div className="flex items-center gap-2 text-[13px] text-[#979797] mb-3">
                <Award size={14} className="text-[#3b82ff]" />
                <span>Certifications</span>
              </div>
              <div className="space-y-2.5">
                {certifications.map((cert) => (
                  <div
                    key={cert.id}
                    className="p-4 rounded-2xl border border-[#242424] bg-[#070707]/65 flex items-center justify-between gap-4"
                  >
                    <div>
                      <div className="font-display font-semibold text-[17px] text-[#f4f4f4]">
                        {cert.title}
                      </div>
                      <div className="text-[13px] text-[#979797]">{cert.issuer}</div>
                    </div>
                    <span className="text-[12px] px-3 py-1 rounded-full bg-[#3b82ff]/15 text-[#7fc8ff]">
                      Verified
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </motion.div>
    </div>
  );
};

const ExperienceTimeline = () => {
  const { experiences, education, certifications } = portfolioData;
  const sectionRef = useRef(null);

  // Live vertical laser progress along the sticky left rail
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start center', 'end end'],
  });

  const railProgress = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 26,
    mass: 0.4,
  });

  const milestones = [
    ...experiences.map((e) => ({
      id: e.id,
      title: e.company,
      subtitle: e.role,
      period: e.period,
    })),
    {
      id: 'education',
      title: 'Education & Certifications',
      subtitle: 'BS CS · HCCDA-AI (Huawei)',
      period: '2021 – 2027',
    },
  ];

  return (
    <section
      ref={sectionRef}
      id="experience"
      className="py-[clamp(80px,12vw,160px)] px-[clamp(20px,5vw,64px)] max-w-[1280px] mx-auto scroll-mt-10"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
        {/* LEFT STICKY TIMELINE RAIL */}
        <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-8">
          <div>
            <h2 className="font-display font-semibold text-[clamp(34px,5.2vw,68px)] leading-none tracking-[-0.035em] text-[#f4f4f4] m-0">
              Experience
            </h2>
            <p className="text-[#979797] text-[16px] mt-4 mb-0 max-w-[36ch] leading-[1.6]">
              Hands-on AI engineering internships, production full-stack delivery,
              and academic foundations.
            </p>
          </div>

          {/* Vertical Laser Timeline */}
          <div className="relative pl-7 space-y-6">
            {/* Background track */}
            <div className="absolute left-[7px] top-2 bottom-2 w-[2px] bg-[#242424] rounded-full" />

            {/* Live Filling Electric-Blue Beam */}
            <motion.div
              style={{ scaleY: railProgress, transformOrigin: 'top' }}
              className="absolute left-[7px] top-2 bottom-2 w-[2px] bg-gradient-to-b from-[#7fc8ff] via-[#3b82ff] to-[#3b82ff] rounded-full shadow-[0_0_12px_rgba(59,130,255,0.7)]"
            />

            {milestones.map((item) => (
              <div key={item.id} className="relative">
                <span className="absolute -left-[25px] top-1.5 w-3 h-3 rounded-full bg-[#070707] border-2 border-[#3b82ff]" />
                <div className="text-[12px] text-[#7fc8ff]">{item.period}</div>
                <div className="font-display font-semibold text-[18px] text-[#f4f4f4]">
                  {item.title}
                </div>
                <div className="text-[14px] text-[#979797]">{item.subtitle}</div>
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT SCROLLING 3D PERSPECTIVE CARDS */}
        <div className="lg:col-span-7 space-y-8 sm:space-y-10">
          {experiences.map((exp, idx) => (
            <PerspectiveExperienceCard key={exp.id} exp={exp} index={idx} />
          ))}

          <PerspectiveCredentialsCard
            education={education}
            certifications={certifications}
          />
        </div>
      </div>
    </section>
  );
};

export default ExperienceTimeline;
