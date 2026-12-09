import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  BrainCircuit,
  Bot,
  Globe,
  Smartphone,
  Sparkles,
  ArrowRight,
  ArrowLeft,
  RotateCcw,
} from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';
import { portfolioData } from '../data/portfolioData';

const projectOptions = [
  {
    id: 'ai-rag',
    label: 'AI / LLM & RAG System',
    subtitle: 'Local LLMs, RAG pipelines & NLP',
    icon: BrainCircuit,
  },
  {
    id: 'chatbot',
    label: 'AI Chatbot / Automation',
    subtitle: 'Smart assistants & AI agents',
    icon: Bot,
  },
  {
    id: 'fullstack',
    label: 'Full-Stack Web App',
    subtitle: 'React, FastAPI, Node & MongoDB',
    icon: Globe,
  },
  {
    id: 'mobile',
    label: 'Mobile App (Flutter)',
    subtitle: 'Cross-platform iOS & Android',
    icon: Smartphone,
  },
  {
    id: 'custom',
    label: 'Something Custom',
    subtitle: 'Describe your own idea',
    icon: Sparkles,
  },
];

const WHATSAPP_NUMBER = '923404110132';

const ContactTerminal = () => {
  const { profile } = portfolioData;
  const [step, setStep] = useState(1);
  const [selectedOption, setSelectedOption] = useState('');
  const [customIdea, setCustomIdea] = useState('');
  const [visitorName, setVisitorName] = useState('');
  const [nameError, setNameError] = useState(false);

  const totalSteps = 3;
  const progressPercent = Math.round((step / totalSteps) * 100);

  const chosenProjectText =
    selectedOption === 'Something Custom'
      ? customIdea.trim() || 'a custom project'
      : selectedOption;

  const whatsappMessage = `Hi Talha! I'm ${visitorName.trim()}. I want to build: ${chosenProjectText}.`;
  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    whatsappMessage
  )}`;

  const handleSelectOption = (label) => {
    setSelectedOption(label);
    if (label !== 'Something Custom') {
      setStep(2);
    }
  };

  const handleNextFromStep2 = (e) => {
    if (e) e.preventDefault();
    if (!visitorName.trim()) {
      setNameError(true);
      return;
    }
    setNameError(false);
    setStep(3);
  };

  const handleReset = () => {
    setStep(1);
    setSelectedOption('');
    setCustomIdea('');
    setVisitorName('');
    setNameError(false);
  };

  return (
    <section
      id="contact"
      className="py-[clamp(80px,12vw,160px)] pb-[70px] px-[clamp(20px,5vw,64px)] max-w-[1280px] mx-auto text-center scroll-mt-10"
    >
      <motion.h2
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.8, ease: [0.2, 0.8, 0.2, 1] }}
        className="font-display font-semibold text-[clamp(44px,8.5vw,128px)] leading-[0.95] tracking-[-0.035em] text-[#f4f4f4] mx-auto mb-12 max-w-[12ch]"
      >
        Have something in mind? Let&apos;s build it.
      </motion.h2>

      {/* 3-Step Interactive WhatsApp Card */}
      <div className="cap-card max-w-2xl mx-auto p-6 sm:p-9 text-left mb-12">
        <div className="relative z-10 space-y-6">
          {/* Progress */}
          <div className="space-y-2.5 pb-5 border-b border-[#242424]">
            <div className="flex items-center justify-between text-[13px] text-[#979797]">
              <span className="text-[#f4f4f4] font-medium">
                Step {step} of {totalSteps}
              </span>
              <span>{progressPercent}%</span>
            </div>
            <div className="w-full h-1.5 rounded-full bg-[#242424] overflow-hidden">
              <motion.div
                className="h-full rounded-full bg-[#3b82ff]"
                initial={false}
                animate={{ width: `${progressPercent}%` }}
                transition={{ duration: 0.45, ease: [0.2, 0.8, 0.2, 1] }}
              />
            </div>
          </div>

          <div className="min-h-[260px] flex flex-col justify-center">
            <AnimatePresence mode="wait">
              {step === 1 && (
                <motion.div
                  key="step-1"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.28 }}
                  className="space-y-5"
                >
                  <div>
                    <h3 className="font-display font-semibold text-[24px] sm:text-[28px] text-[#f4f4f4] m-0">
                      What do you want to make?
                    </h3>
                    <p className="text-[#979797] text-[15px] mt-1 mb-0">
                      Pick a category to start your WhatsApp message.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {projectOptions.map((opt) => {
                      const Icon = opt.icon;
                      const active = selectedOption === opt.label;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => handleSelectOption(opt.label)}
                          className={`text-left p-4 rounded-2xl border transition-all duration-300 cursor-pointer flex items-start gap-3 ${
                            active
                              ? 'bg-[#3b82ff] border-[#3b82ff] text-[#070707]'
                              : 'bg-[#070707]/60 border-[#242424] hover:border-[#3b82ff]/60 text-[#f4f4f4]'
                          }`}
                        >
                          <div
                            className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
                              active
                                ? 'bg-[#070707]/15 text-[#070707]'
                                : 'bg-[#3b82ff]/12 text-[#7fc8ff]'
                            }`}
                          >
                            <Icon size={18} />
                          </div>
                          <div>
                            <div className="font-display font-semibold text-[15px]">
                              {opt.label}
                            </div>
                            <div
                              className={`text-[13px] mt-0.5 ${
                                active ? 'text-[#070707]/80' : 'text-[#979797]'
                              }`}
                            >
                              {opt.subtitle}
                            </div>
                          </div>
                        </button>
                      );
                    })}
                  </div>

                  {selectedOption === 'Something Custom' && (
                    <div className="flex flex-col sm:flex-row gap-3 pt-1">
                      <input
                        type="text"
                        value={customIdea}
                        onChange={(e) => setCustomIdea(e.target.value)}
                        placeholder="Describe what you want to build..."
                        className="flex-1 px-4 py-3 rounded-full bg-[#070707] border border-[#242424] focus:border-[#3b82ff] text-[15px] text-[#f4f4f4] placeholder:text-[#979797] outline-none"
                      />
                      <button
                        type="button"
                        onClick={() => setStep(2)}
                        className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#f4f4f4] hover:bg-[#3b82ff] text-[#070707] font-medium text-[15px] cursor-pointer transition-colors"
                      >
                        Continue <ArrowRight size={15} />
                      </button>
                    </div>
                  )}
                </motion.div>
              )}

              {step === 2 && (
                <motion.form
                  key="step-2"
                  onSubmit={handleNextFromStep2}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.28 }}
                  className="space-y-5"
                >
                  <div>
                    <span className="inline-block text-[13px] px-3 py-1 rounded-full bg-[#3b82ff]/15 text-[#7fc8ff] mb-3">
                      {chosenProjectText}
                    </span>
                    <h3 className="font-display font-semibold text-[24px] sm:text-[28px] text-[#f4f4f4] m-0">
                      What&apos;s your name?
                    </h3>
                  </div>

                  <div>
                    <input
                      type="text"
                      autoFocus
                      value={visitorName}
                      onChange={(e) => {
                        setVisitorName(e.target.value);
                        if (nameError) setNameError(false);
                      }}
                      placeholder="Enter your name"
                      className={`w-full px-5 py-3.5 rounded-full bg-[#070707] border text-[16px] text-[#f4f4f4] placeholder:text-[#979797] outline-none transition-colors ${
                        nameError ? 'border-rose-500' : 'border-[#242424] focus:border-[#3b82ff]'
                      }`}
                    />
                    {nameError && (
                      <p className="text-[13px] text-rose-400 mt-2 mb-0">
                        Please enter your name to continue.
                      </p>
                    )}
                  </div>

                  <div className="flex items-center justify-between pt-2">
                    <button
                      type="button"
                      onClick={() => setStep(1)}
                      className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full border border-[#242424] hover:border-[#f4f4f4] text-[14px] text-[#979797] hover:text-[#f4f4f4] cursor-pointer transition-colors"
                    >
                      <ArrowLeft size={14} /> Back
                    </button>
                    <button
                      type="submit"
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#f4f4f4] hover:bg-[#3b82ff] text-[#070707] font-medium text-[15px] cursor-pointer transition-colors"
                    >
                      Continue <ArrowRight size={15} />
                    </button>
                  </div>
                </motion.form>
              )}

              {step === 3 && (
                <motion.div
                  key="step-3"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.28 }}
                  className="space-y-5"
                >
                  <div>
                    <h3 className="font-display font-semibold text-[24px] sm:text-[28px] text-[#f4f4f4] m-0">
                      Ready to message, {visitorName}.
                    </h3>
                    <p className="text-[#979797] text-[15px] mt-1 mb-0">
                      Click below to open WhatsApp directly with your message pre-filled.
                    </p>
                  </div>

                  <div className="p-4 rounded-2xl bg-[#070707]/80 border border-[#242424] text-[15px] text-[#f4f4f4]">
                    &ldquo;{whatsappMessage}&rdquo;
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setStep(2)}
                        className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full border border-[#242424] hover:border-[#f4f4f4] text-[14px] text-[#979797] hover:text-[#f4f4f4] cursor-pointer transition-colors"
                      >
                        <ArrowLeft size={14} /> Back
                      </button>
                      <button
                        type="button"
                        onClick={handleReset}
                        className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full border border-[#242424] hover:border-[#f4f4f4] text-[14px] text-[#979797] hover:text-[#f4f4f4] cursor-pointer transition-colors"
                      >
                        <RotateCcw size={13} /> Reset
                      </button>
                    </div>

                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-[#3b82ff] hover:bg-[#7fc8ff] text-[#070707] font-semibold text-[15px] transition-colors cursor-pointer"
                    >
                      <FaWhatsapp size={18} />
                      Go to WhatsApp
                    </a>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Email Pill & Social Links matching reference */}
      <a
        href={`mailto:${profile.email}`}
        className="inline-block font-display font-medium text-[clamp(18px,3vw,36px)] px-9 py-5 border border-[#242424] rounded-full text-[#f4f4f4] hover:bg-[#3b82ff] hover:text-[#070707] hover:border-[#3b82ff] transition-all duration-300"
      >
        {profile.email}
      </a>

      <div className="flex justify-center gap-7 mt-11 text-[#979797] text-[16px]">
        <a
          href={profile.socials.github}
          target="_blank"
          rel="noreferrer"
          className="hover:text-[#f4f4f4] transition-colors"
        >
          GitHub
        </a>
        <a
          href={profile.socials.linkedin}
          target="_blank"
          rel="noreferrer"
          className="hover:text-[#f4f4f4] transition-colors"
        >
          LinkedIn
        </a>
        {profile.cvUrl && (
          <a
            href={profile.cvUrl}
            target="_blank"
            rel="noreferrer"
            className="hover:text-[#f4f4f4] transition-colors"
          >
            Resume
          </a>
        )}
      </div>
    </section>
  );
};

export default ContactTerminal;
