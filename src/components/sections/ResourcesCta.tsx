import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

/** Closing banner shared by the Insights, Videos and Announcements pages */
const ResourcesCta: React.FC = () => (
  <div className="bg-gradient-to-br from-primary via-primary-light to-primary-dark py-16">
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
      <h2 className="font-heading text-3xl md:text-4xl font-medium text-white mb-6">
        Ready to Transform Your AI Strategy?
      </h2>
      <p className="font-sans text-lg text-white/90 mb-8 leading-relaxed">
        Highly regulated industries call for a different type of team.
      </p>
      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <Link
          to="/contact"
          className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-accent text-white rounded-lg font-sans font-semibold hover:bg-accent-dark transition-all shadow-lg hover:shadow-xl"
        >
          Meet ReadyAI
          <ArrowRight className="w-5 h-5" />
        </Link>
      </div>
    </div>
  </div>
);

export default ResourcesCta;
