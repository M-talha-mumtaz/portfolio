import PageTransition from '../components/PageTransition';

import HeroEditorial from '../components/HeroEditorial';
import SkillsMarquee from '../components/SkillsMarquee';
import ProjectsParticles from '../components/ProjectsParticles';
import ExperienceTimeline from '../components/ExperienceTimeline';
import InteractiveSkills from '../components/InteractiveSkills';
import ContactTerminal from '../components/ContactTerminal';

const Home = () => {
  return (
    <PageTransition>
      <div>
        <HeroEditorial />
        <SkillsMarquee />
        <ProjectsParticles />
        <ExperienceTimeline />
        <InteractiveSkills />
        <ContactTerminal />
      </div>
    </PageTransition>
  );
};

export default Home;
