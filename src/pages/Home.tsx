import React from 'react';
import HeroSection from '../components/sections/HeroSection';
import { LeadershipShowcase } from '../components/sections/AboutLeadership';
import BannerStandalone from '../components/sections/BannerStandalone';
import WorkspaceSection from '../components/sections/WorkspaceSection';
import Banner6Section from '../components/sections/Banner6Section';
// import GatedContentSection from '../components/sections/GatedContentSection';
import CtaSection from '../components/sections/CtaSection';
import SocialSection from '../components/sections/SocialSection';

const Home: React.FC = () => {
  // Update the document title
  React.useEffect(() => {
    document.title = 'ReadyAI - AI Solutions for Business';
  }, []);

  return (
    <div>
      <HeroSection />
      <LeadershipShowcase className="bg-accent2-lightest" />
      <Banner6Section />
      <BannerStandalone />
      <WorkspaceSection />
      {/* <GatedContentSection /> */}
      <CtaSection />
      <SocialSection />
    </div>
  );
};

export default Home;