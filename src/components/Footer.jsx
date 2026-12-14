import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Check, Copy, FileText, MapPin } from 'lucide-react';
import { FaGithub, FaLinkedin, FaWhatsapp } from 'react-icons/fa';
import { portfolioData } from '../data/portfolioData';

const formatLahoreTime = () =>
  new Intl.DateTimeFormat('en-US', {
    timeZone: 'Asia/Karachi',
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  }).format(new Date());

const Footer = () => {
  const { profile } = portfolioData;
  const year = new Date().getFullYear();
  const [localTime, setLocalTime] = useState(formatLahoreTime);
  const [copied, setCopied] = useState(false);
  const [isHovering, setIsHovering] = useState(false);
  const watermarkRef = useRef(null);

  useEffect(() => {
    const interval = setInterval(() => {
      setLocalTime(formatLahoreTime());
    }, 30000);
    return () => clearInterval(interval);
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  const handlePointerMove = (e) => {
    if (!watermarkRef.current) return;
    const rect = watermarkRef.current.getBoundingClientRect();
    watermarkRef.current.style.setProperty('--wx', `${e.clientX - rect.left}px`);
    watermarkRef.current.style.setProperty('--wy', `${e.clientY - rect.top}px`);
    if (!isHovering) setIsHovering(true);
  };

  const handlePointerLeave = () => {
    setIsHovering(false);
  };

  const whatsappUrl = 'https://wa.me/923404110132';

  return (
    <footer
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative overflow-hidden bg-[#070707] pt-16 pb-10"
    >
      {/* Top Electric Blue Hairline */}
      <div className="max-w-[1280px] mx-auto px-[clamp(20px,5vw,64px)]">
        <div className="h-px w-full bg-gradient-to-r from-transparent via-[#2f7bff]/65 to-transparent" />
      </div>

      {/* Subtle Ambient Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-1/2 -translate-x-1/2 w-[min(900px,95vw)] h-[280px] rounded-full bg-[#2f7bff]/[0.07] blur-[110px]"
      />

      {/* Background Low-Visibility Watermark with Localized Hover Color Reveal */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute inset-x-0 bottom-3 flex justify-center overflow-hidden z-0"
      >
        <div
          ref={watermarkRef}
          className="relative inline-block font-display font-bold uppercase text-center whitespace-nowrap leading-[0.85] tracking-[-0.045em] text-[clamp(56px,13vw,190px)]"
        >
          <span className="block bg-gradient-to-b from-[#f4f4f4]/[0.05] via-[#7fc8ff]/[0.035] to-transparent bg-clip-text text-transparent">
            TALHA MUMTAZ
          </span>
          <span
            className={`absolute inset-0 block bg-gradient-to-b from-[#7fc8ff] via-[#2f7bff] to-[#1a56c4] bg-clip-text text-transparent transition-opacity duration-300 ${
              isHovering ? 'opacity-100' : 'opacity-0'
            }`}
            style={{
              maskImage:
                'radial-gradient(145px circle at var(--wx, -9999px) var(--wy, -9999px), black 0%, rgba(0, 0, 0, 0.72) 45%, transparent 100%)',
              WebkitMaskImage:
                'radial-gradient(145px circle at var(--wx, -9999px) var(--wy, -9999px), black 0%, rgba(0, 0, 0, 0.72) 45%, transparent 100%)',
            }}
          >
            TALHA MUMTAZ
          </span>
        </div>
      </div>

      <div className="relative z-10 max-w-[1280px] mx-auto px-[clamp(20px,5vw,64px)] pt-14">
        {/* Top Meta & Direct Connect Row (No Page Buttons) */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start pb-14"
        >
          {/* Left: Identity, Location & Live Time */}
          <div className="lg:col-span-6 space-y-5 text-left">
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border border-[#242424] bg-[#111111] text-[12.5px] text-[#d4d4d8]">
              <span className="w-2 h-2 rounded-full bg-[#2f7bff] shadow-[0_0_10px_#2f7bff]" />
              <span>{profile.availability}</span>
            </div>

            <div className="space-y-1.5">
              <p className="font-display font-semibold text-[22px] sm:text-[26px] text-[#f4f4f4] tracking-[-0.02em] m-0">
                {profile.name}{' '}
                <span className="text-[#979797] font-normal">— {profile.role}</span>
              </p>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[13.5px] text-[#979797]">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin size={13} className="text-[#2f7bff]" />
                  {profile.location}
                </span>
                <span className="text-[#242424]">•</span>
                <span className="font-mono text-[12.5px] text-[#7fc8ff]">
                  {localTime} PKT
                </span>
              </div>
            </div>
          </div>

          {/* Right: Direct Email & Socials (External/Direct Only) */}
          <div className="lg:col-span-6 flex flex-col lg:items-end gap-4">
            <div className="flex flex-wrap items-center gap-2.5">
              <a
                href={`mailto:${profile.email}`}
                className="group inline-flex items-center gap-2.5 px-5 py-3 rounded-full border border-[#242424] hover:border-[#2f7bff] bg-[#111111] text-[#f4f4f4] hover:text-[#7fc8ff] text-[14.5px] font-medium transition-all duration-300"
              >
                <span>{profile.email}</span>
                <ArrowUpRight
                  size={15}
                  className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label="Copy email address"
                className="inline-flex items-center gap-1.5 px-4 py-3 rounded-full border border-[#242424] hover:border-[#2f7bff] bg-[#111111] text-[#979797] hover:text-[#f4f4f4] text-[13px] transition-colors cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check size={14} className="text-[#25D366]" />
                    <span className="text-[#f4f4f4]">Copied</span>
                  </>
                ) : (
                  <>
                    <Copy size={14} />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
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
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#242424] hover:border-[#25D366]/70 bg-[#0b0b0d] text-[#d4d4d8] hover:text-[#f4f4f4] text-[13px] transition-colors"
              >
                <FaWhatsapp size={14} className="text-[#25D366]" />
                <span>WhatsApp</span>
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
          </div>
        </motion.div>

        {/* Bottom Copyright Bar */}
        <div className="pt-6 flex justify-center sm:justify-start items-center text-[13.5px] text-[#979797]">
          <span>
            &copy; {year} {profile.name}. All rights reserved.
          </span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
