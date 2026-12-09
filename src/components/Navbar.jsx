import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, X } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

const navLinks = [
  { name: 'Home', path: 'hero' },
  { name: 'Work', path: 'projects' },
  { name: 'Experience', path: 'experience' },
  { name: 'Skills', path: 'skills' },
  { name: 'Contact', path: 'contact' },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const [hoveredPath, setHoveredPath] = useState(null);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const sections = ['contact', 'skills', 'experience', 'projects', 'hero'];

    const handleScroll = () => {
      const scrollY = window.scrollY;
      setIsScrolled(scrollY > 24);

      if (window.innerHeight + scrollY >= document.documentElement.scrollHeight - 60) {
        setActiveSection('contact');
        return;
      }

      const triggerPoint = scrollY + window.innerHeight * 0.4;
      for (const id of sections) {
        const el = document.getElementById(id);
        if (el && triggerPoint >= el.offsetTop) {
          setActiveSection(id);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleScrollTo = (e, id) => {
    e.preventDefault();
    setActiveSection(id);
    const element = document.getElementById(id);
    if (element) {
      setIsOpen(false);
      element.scrollIntoView({ behavior: 'smooth' });
      window.history.pushState(null, '', `#${id}`);
    }
  };

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : 'unset';
  }, [isOpen]);

  const highlightedPath = hoveredPath || activeSection;

  return (
    <>
      {/* Centered Wide Floating Glassmorphic Pill Navbar */}
      <header className="fixed top-4 sm:top-5 inset-x-0 z-30 flex justify-center px-4 sm:px-6 pointer-events-none">
        <nav
          className={`pointer-events-auto relative flex items-center justify-between gap-4 px-5 sm:px-6 py-2.5 rounded-full border transition-all duration-500 w-full max-w-[380px] md:max-w-[840px] lg:max-w-[920px] ${
            isScrolled
              ? 'bg-[#0a0a0d]/85 border-white/12 shadow-[0_16px_48px_rgba(0,0,0,0.75),0_0_24px_rgba(59,130,255,0.08)]'
              : 'bg-[#0a0a0d]/65 border-[#242424] shadow-[0_12px_36px_rgba(0,0,0,0.55)]'
          } backdrop-blur-xl`}
        >
          {/* Subtle top specular hairline */}
          <span className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-2/3 h-px bg-gradient-to-r from-transparent via-[#3b82ff]/45 to-transparent" />

          {/* Monogram */}
          <a
            href="#hero"
            onClick={(e) => handleScrollTo(e, 'hero')}
            className="pl-2.5 pr-2 font-display font-semibold text-[16px] tracking-[-0.03em] text-[#f4f4f4] hover:text-[#3b82ff] transition-colors cursor-pointer shrink-0"
          >
            {portfolioData.profile.name.split(' ')[0]}
            <span className="text-[#3b82ff]">.</span>
          </a>

          <span className="hidden md:block w-px h-4 bg-[#242424]" />

          {/* Desktop Centered Links with Sliding Pill */}
          <ul
            onMouseLeave={() => setHoveredPath(null)}
            className="hidden md:flex items-center gap-1 list-none m-0 p-0"
          >
            {navLinks.map((link) => {
              const isHighlighted = highlightedPath === link.path;
              const isActive = activeSection === link.path;
              return (
                <li key={link.path}>
                  <a
                    href={`#${link.path}`}
                    onClick={(e) => handleScrollTo(e, link.path)}
                    onMouseEnter={() => setHoveredPath(link.path)}
                    className={`relative block px-4 py-1.5 rounded-full text-[14px] font-medium transition-colors duration-300 cursor-pointer select-none ${
                      isHighlighted ? 'text-[#070707]' : 'text-[#979797] hover:text-[#f4f4f4]'
                    }`}
                  >
                    {isHighlighted && (
                      <motion.span
                        layoutId="centerNavPill"
                        className={`absolute inset-0 rounded-full ${
                          isActive && !hoveredPath
                            ? 'bg-[#f4f4f4]'
                            : 'bg-gradient-to-r from-[#f4f4f4] to-[#dbeafe]'
                        } shadow-[0_2px_14px_rgba(59,130,255,0.28)]`}
                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      />
                    )}
                    <span className="relative z-10">{link.name}</span>
                  </a>
                </li>
              );
            })}
          </ul>

          <span className="hidden md:block w-px h-4 bg-[#242424]" />

          {/* Right CTA Pill */}
          <a
            href="#contact"
            onClick={(e) => handleScrollTo(e, 'contact')}
            className="hidden md:inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#3b82ff]/15 hover:bg-[#3b82ff] text-[#7fc8ff] hover:text-[#070707] border border-[#3b82ff]/35 hover:border-[#3b82ff] text-[13px] font-medium transition-all duration-300 cursor-pointer shrink-0 group"
          >
            <span>Let&apos;s Talk</span>
            <ArrowUpRight
              size={14}
              className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </a>

          {/* Mobile Toggle */}
          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle Menu"
            className="md:hidden p-1.5 rounded-full text-[#f4f4f4] hover:text-[#3b82ff] transition-colors cursor-pointer"
          >
            {isOpen ? (
              <X size={18} />
            ) : (
              <div className="flex flex-col items-end gap-[4px] px-1 py-0.5">
                <span className="block w-5 h-[1.5px] bg-current rounded-full" />
                <span className="block w-3.5 h-[1.5px] bg-[#3b82ff] rounded-full" />
                <span className="block w-5 h-[1.5px] bg-current rounded-full" />
              </div>
            )}
          </button>
        </nav>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.22 }}
            className="fixed top-20 inset-x-4 z-40 md:hidden max-w-[360px] mx-auto rounded-[24px] border border-[#242424] bg-[#111111]/95 backdrop-blur-xl p-4 shadow-2xl"
          >
            <div className="flex flex-col gap-1.5">
              {navLinks.map((link) => {
                const active = activeSection === link.path;
                return (
                  <a
                    key={link.path}
                    href={`#${link.path}`}
                    onClick={(e) => handleScrollTo(e, link.path)}
                    className={`px-4 py-2.5 rounded-full text-[15px] transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#f4f4f4] text-[#070707] font-medium'
                        : 'text-[#979797] hover:text-[#f4f4f4] hover:bg-white/[0.04]'
                    }`}
                  >
                    {link.name}
                  </a>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
