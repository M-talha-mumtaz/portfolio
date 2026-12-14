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
  Mail,
  FileText,
  ArrowUpRight,
} from 'lucide-react';
import { FaGithub, FaLinkedin, FaWhatsapp } from 'react-icons/fa';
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
      className="min-h-[92svh] flex items-center py-20 px-[clamp(20px,5vw,64px)] max-w-[1280px] mx-auto scroll-mt-4"
    >
      <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        {/* LEFT SIDE: "Have something in mind?" + Direct Channels */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-5 space-y-6 text-left"
        >
          <h2 className="font-display font-semibold text-[clamp(36px,4.6vw,64px)] leading-[1.0] tracking-[-0.035em] text-[#f4f4f4] m-0">
            Have something in mind?{' '}
            <span className="text-[#7fc8ff]">Let&apos;s build it.</span>
          </h2>

          <p className="text-[15.5px] text-[#979797] leading-[1.6] m-0 max-w-[38ch]">
            Answer two quick questions on the right to start a pre-filled WhatsApp
            chat, or reach out directly via email.
          </p>

          {/* Direct Email Pill */}
          <div className="pt-1">
            <a
              href={`mailto:${profile.email}`}
              className="group inline-flex items-center gap-3 px-5 py-3 rounded-full border border-[#242424] hover:border-[#2f7bff] bg-[#111111] text-[#f4f4f4] hover:text-[#7fc8ff] text-[15px] font-medium transition-all duration-300"
            >
              <Mail size={16} className="text-[#2f7bff]" />
              <span>{profile.email}</span>
              <ArrowUpRight
                size={15}
                className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </a>
          </div>

          {/* Social & Resume Links */}
          <div className="flex flex-wrap items-center gap-2.5 pt-1">
            <a
              href={profile.socials.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#242424] hover:border-[#2f7bff] bg-[#0b0b0d] text-[#d4d4d8] hover:text-[#f4f4f4] text-[13px] transition-colors"
            >
              <FaGithub size={14} />
              <span>GitHub</span>
            </a>
            <a
              href={profile.socials.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#242424] hover:border-[#2f7bff] bg-[#0b0b0d] text-[#d4d4d8] hover:text-[#f4f4f4] text-[13px] transition-colors"
            >
              <FaLinkedin size={14} />
              <span>LinkedIn</span>
            </a>
            {profile.cvUrl && (
              <a
                href={profile.cvUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#242424] hover:border-[#2f7bff] bg-[#0b0b0d] text-[#d4d4d8] hover:text-[#f4f4f4] text-[13px] transition-colors"
              >
                <FileText size={14} />
                <span>Resume</span>
              </a>
            )}
          </div>
        </motion.div>

        {/* RIGHT SIDE: Elevated 3-Step Interactive Question Card */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-7 relative overflow-hidden rounded-[26px] border border-[#242424] bg-[#111111] shadow-[0_30px_80px_rgba(0,0,0,0.5)] p-6 sm:p-8 text-left"
        >
          {/* Subtle Top Accent Line */}
          <span className="pointer-events-none absolute top-0 left-8 right-8 h-px bg-gradient-to-r from-transparent via-[#2f7bff]/70 to-transparent" />

          <div className="relative z-10 space-y-5">
            {/* Step Progress Header */}
            <div className="space-y-3 pb-4 border-b border-[#242424]">
              <div className="flex items-center justify-between text-[13px]">
                <div className="flex items-center gap-2">
                  {[1, 2, 3].map((s) => (
                    <span
                      key={s}
                      className={`inline-flex items-center justify-center w-6 h-6 rounded-full text-[11px] font-medium transition-colors ${
                        s === step
                          ? 'bg-[#2f7bff] text-[#f4f4f4]'
                          : s < step
                          ? 'bg-[#2f7bff]/25 text-[#7fc8ff]'
                          : 'bg-[#1a1a1f] text-[#979797]'
                      }`}
                    >
                      {s}
                    </span>
                  ))}
                  <span className="text-[#f4f4f4] font-medium ml-1">
                    Step {step} of {totalSteps}
                  </span>
                </div>
                <span className="text-[#7fc8ff] font-mono text-[12px]">
                  {progressPercent}%
                </span>
              </div>

              <div className="w-full h-1.5 rounded-full bg-[#1b1b20] overflow-hidden">
                <motion.div
                  className="h-full rounded-full bg-gradient-to-r from-[#2f7bff] to-[#7fc8ff]"
                  initial={false}
                  animate={{ width: `${progressPercent}%` }}
                  transition={{ duration: 0.45, ease: [0.2, 0.8, 0.2, 1] }}
                />
              </div>
            </div>

            {/* Question Stage */}
            <div className="min-h-[275px] flex flex-col justify-center">
              <AnimatePresence mode="wait">
                {step === 1 && (
                  <motion.div
                    key="step-1"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.26 }}
                    className="space-y-4"
                  >
                    <div>
                      <h3 className="font-display font-semibold text-[22px] sm:text-[26px] text-[#f4f4f4] m-0">
                        What do you want to make?
                      </h3>
                      <p className="text-[#979797] text-[14px] mt-1 mb-0">
                        Pick a category to tailor your WhatsApp message.
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {projectOptions.map((opt) => {
                        const Icon = opt.icon;
                        const active = selectedOption === opt.label;
                        return (
                          <button
                            key={opt.id}
                            type="button"
                            onClick={() => handleSelectOption(opt.label)}
                            className={`text-left p-3.5 rounded-2xl border transition-all duration-250 cursor-pointer flex items-start gap-3 ${
                              active
                                ? 'bg-[#2f7bff] border-[#2f7bff] text-[#f4f4f4] shadow-[0_8px_24px_rgba(47,123,255,0.3)]'
                                : 'bg-[#070707]/65 border-[#242424] hover:border-[#2f7bff]/60 hover:bg-[#14161d] text-[#f4f4f4]'
                            }`}
                          >
                            <div
                              className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
                                active
                                  ? 'bg-white/20 text-white'
                                  : 'bg-[#2f7bff]/12 text-[#7fc8ff]'
                              }`}
                            >
                              <Icon size={17} />
                            </div>
                            <div className="min-w-0">
                              <div className="font-display font-semibold text-[14.5px] leading-snug">
                                {opt.label}
                              </div>
                              <div
                                className={`text-[12.5px] mt-0.5 ${
                                  active ? 'text-white/80' : 'text-[#979797]'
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
                      <div className="flex flex-col sm:flex-row gap-2.5 pt-1">
                        <input
                          type="text"
                          value={customIdea}
                          onChange={(e) => setCustomIdea(e.target.value)}
                          placeholder="Describe what you want to build..."
                          className="flex-1 px-4 py-2.5 rounded-full bg-[#070707] border border-[#242424] focus:border-[#2f7bff] text-[14px] text-[#f4f4f4] placeholder:text-[#979797] outline-none"
                        />
                        <button
                          type="button"
                          onClick={() => setStep(2)}
                          className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-[#f4f4f4] hover:bg-[#2f7bff] text-[#070707] hover:text-[#f4f4f4] font-medium text-[14px] cursor-pointer transition-colors"
                        >
                          Continue <ArrowRight size={14} />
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
                    transition={{ duration: 0.26 }}
                    className="space-y-5"
                  >
                    <div>
                      <span className="inline-block text-[12.5px] px-3 py-1 rounded-full bg-[#2f7bff]/15 text-[#7fc8ff] mb-3">
                        {chosenProjectText}
                      </span>
                      <h3 className="font-display font-semibold text-[22px] sm:text-[26px] text-[#f4f4f4] m-0">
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
                        className={`w-full px-5 py-3.5 rounded-full bg-[#070707] border text-[15px] text-[#f4f4f4] placeholder:text-[#979797] outline-none transition-colors ${
                          nameError ? 'border-rose-500' : 'border-[#242424] focus:border-[#2f7bff]'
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
                        className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#f4f4f4] hover:bg-[#2f7bff] text-[#070707] hover:text-[#f4f4f4] font-medium text-[14px] cursor-pointer transition-colors"
                      >
                        Continue <ArrowRight size={14} />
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
                    transition={{ duration: 0.26 }}
                    className="space-y-5"
                  >
                    <div>
                      <h3 className="font-display font-semibold text-[22px] sm:text-[26px] text-[#f4f4f4] m-0">
                        Ready to message, {visitorName}.
                      </h3>
                      <p className="text-[#979797] text-[14.5px] mt-1 mb-0">
                        Click below to open WhatsApp directly with your message pre-filled.
                      </p>
                    </div>

                    <div className="p-4 rounded-2xl bg-[#070707]/85 border border-[#242424] text-[14.5px] text-[#f4f4f4]">
                      &ldquo;{whatsappMessage}&rdquo;
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => setStep(2)}
                          className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full border border-[#242424] hover:border-[#f4f4f4] text-[13.5px] text-[#979797] hover:text-[#f4f4f4] cursor-pointer transition-colors"
                        >
                          <ArrowLeft size={14} /> Back
                        </button>
                        <button
                          type="button"
                          onClick={handleReset}
                          className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full border border-[#242424] hover:border-[#f4f4f4] text-[13.5px] text-[#979797] hover:text-[#f4f4f4] cursor-pointer transition-colors"
                        >
                          <RotateCcw size={13} /> Reset
                        </button>
                      </div>

                      <a
                        href={whatsappUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-[#25D366] hover:bg-[#22c35e] text-[#070707] font-semibold text-[14.5px] shadow-[0_8px_24px_rgba(37,211,102,0.28)] transition-all cursor-pointer"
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
        </motion.div>
      </div>
    </section>
  );
};

export default ContactTerminal;
