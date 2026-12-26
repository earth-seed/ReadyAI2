import React from 'react';
import HeroSection from '../components/sections/HeroSection';
import { GovernanceDisciplines, LeadershipShowcase } from '../components/sections/AboutLeadership';
import BannerStandalone from '../components/sections/BannerStandalone';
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
      <GovernanceDisciplines />
      <BannerStandalone />
      {/* <GatedContentSection /> */}
      <CtaSection />
      <SocialSection />
    </div>
  );
};

export default Home;