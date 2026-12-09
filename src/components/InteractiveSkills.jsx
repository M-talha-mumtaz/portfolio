import { motion } from 'framer-motion';

const capabilityCards = [
  {
    title: 'AI & Machine Learning',
    description:
      'Local LLM deployment (Qwen), RAG pipelines, NLP, AI agents, and ML models.',
    items: [
      'Python',
      'Qwen LLM',
      'RAG',
      'NLP',
      'PyTorch',
      'TensorFlow',
      'Scikit-learn',
      'Pandas',
      'NumPy',
    ],
  },
  {
    title: 'Web & Backend',
    description:
      'Fast, responsive front ends backed by scalable REST APIs and microservices.',
    items: [
      'React.js',
      'FastAPI',
      'Node.js',
      'Express.js',
      'Tailwind CSS',
      'REST APIs',
      'Swagger',
    ],
  },
  {
    title: 'Databases & Mobile',
    description:
      'Relational and document persistence, plus cross-platform mobile apps.',
    items: [
      'MongoDB',
      'PostgreSQL',
      'MySQL',
      'Flutter',
      'Dart',
      'Git',
      'GitHub',
    ],
  },
];

const InteractiveSkills = () => {
  const handlePointerMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--cx', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--cy', `${e.clientY - rect.top}px`);
  };

  return (
    <section
      id="skills"
      className="py-[clamp(80px,12vw,160px)] px-[clamp(20px,5vw,64px)] max-w-[1280px] mx-auto scroll-mt-10"
    >
      <motion.h2
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.8, ease: [0.2, 0.8, 0.2, 1] }}
        className="font-display font-semibold text-[clamp(34px,5.4vw,76px)] leading-none tracking-[-0.035em] text-[#f4f4f4] m-0 mb-10 max-w-[16ch]"
      >
        What I work with
      </motion.h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {capabilityCards.map((card, idx) => (
          <motion.div
            key={card.title}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{
              duration: 0.75,
              delay: idx * 0.08,
              ease: [0.2, 0.8, 0.2, 1],
            }}
            onPointerMove={handlePointerMove}
            className="cap-card p-[34px]"
          >
            <h3 className="font-display font-semibold text-[28px] leading-[1.1] tracking-[-0.02em] text-[#f4f4f4] m-0 mb-3 relative z-10">
              {card.title}
            </h3>
            <p className="text-[#979797] text-[16px] m-0 mb-[22px] relative z-10">
              {card.description}
            </p>
            <ul className="m-0 p-0 list-none flex flex-wrap gap-2 relative z-10">
              {card.items.map((item) => (
                <li
                  key={item}
                  className="text-[14px] px-[13px] py-[5px] rounded-full bg-[#3b82ff]/12 text-[#f4f4f4]"
                >
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default InteractiveSkills;
