import React from 'react';
import HeroSection from '../components/sections/HeroSection';
import { LeadershipShowcase } from '../components/sections/AboutLeadership';
import Banner1Section from '../components/sections/Banner1Section';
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
      <Banner1Section />
      <BannerStandalone />
      <Banner6Section />
      {/* <GatedContentSection /> */}
      <CtaSection />
      <SocialSection />
    </div>
  );
};

export default Home;