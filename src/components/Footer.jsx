import { portfolioData } from '../data/portfolioData';

const Footer = () => {
  const year = new Date().getFullYear();

  const handleScrollToTop = (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="max-w-[1280px] w-full mx-auto px-[clamp(20px,5vw,64px)] pb-10">
      <div className="border-t border-[#242424] pt-6 flex justify-between items-center text-[14px] text-[#979797]">
        <span>
          &copy; {year} {portfolioData.profile.name}
        </span>
        <a
          href="#hero"
          onClick={handleScrollToTop}
          className="hover:text-[#f4f4f4] transition-colors cursor-pointer"
        >
          Back to top
        </a>
      </div>
    </footer>
  );
};

export default Footer;
