import React from 'react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ExperienceStrip, GovernanceDisciplines, LeadershipSection } from '../components/sections/AboutLeadership';

const LeadershipPage: React.FC = () => {
  React.useEffect(() => {
    document.title = 'Leadership - ReadyAI';
    window.scrollTo({ top: 0 });
  }, []);

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <div className="relative bg-gradient-to-br from-primary via-primary-light to-primary-dark overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 right-20 w-72 h-72 bg-white rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 left-20 w-96 h-96 bg-accent rounded-full blur-3xl"></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 sm:pt-32 pb-16 sm:pb-20">
          <div className="text-center max-w-4xl mx-auto">
            <p className="font-sans text-accent text-sm md:text-base uppercase tracking-widest mb-5">
              Leadership
            </p>
            <h1 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-normal text-white mb-5">
              Meet the Leaders Behind ReadyAI
            </h1>
            <p className="font-sans text-sm sm:text-base md:text-lg text-white/90 leading-relaxed max-w-3xl mx-auto">
              CEOs, General Counsel, CPAs, CIOs, board members and executives from some of the world&rsquo;s most
              regulated organizations, accelerating AI into competitive advantage, margin expansion, and measurable
              growth.
            </p>
          </div>
        </div>
      </div>

      <ExperienceStrip />

      <LeadershipSection />

      <GovernanceDisciplines />

      {/* CTA Section */}
      <div className="bg-gradient-to-br from-primary via-primary-light to-primary-dark py-16 sm:py-20 md:py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-heading text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-normal text-white mb-4 sm:mb-6">
            Begin the Conversation With Our Leadership Team
          </h2>
          <p className="font-sans text-base sm:text-lg md:text-xl text-white/90 mb-8 sm:mb-10 leading-relaxed">
            Explore what AI can unlock for your business, from where you stand today.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-accent text-white rounded-lg font-sans font-semibold hover:bg-accent-dark transition-all shadow-lg hover:shadow-xl"
            >
              Meet ReadyAI
              <ArrowRight className="w-5 h-5" />
            </Link>
            <Link
              to="/about-us"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 border-2 border-white/30 text-white rounded-lg font-sans font-semibold hover:bg-white/10 transition-all"
            >
              About ReadyAI
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LeadershipPage;
