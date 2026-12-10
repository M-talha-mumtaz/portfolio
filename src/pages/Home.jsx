import PageTransition from '../components/PageTransition';

import HeroEditorial from '../components/HeroEditorial';
import SkillsMarquee from '../components/SkillsMarquee';
import FeaturedProjects from '../components/FeaturedProjects';
import ExperienceTimeline from '../components/ExperienceTimeline';
import InteractiveSkills from '../components/InteractiveSkills';
import ContactTerminal from '../components/ContactTerminal';

const Home = () => {
  return (
    <PageTransition>
      <div>
        <HeroEditorial />
        <SkillsMarquee />
        <FeaturedProjects />
        <ExperienceTimeline />
        <InteractiveSkills />
        <ContactTerminal />
      </div>
    </PageTransition>
  );
};

export default Home;
