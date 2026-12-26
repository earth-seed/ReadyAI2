import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import SlideAnimator from '../../utils/SlideAnimator';

const NEXT_STEPS = [
  { title: 'Set the direction', text: 'Align AI priorities with strategy and business value.' },
  { title: 'Coordinate disciplines', text: 'Bring security, finance, legal, HR, and IT into a shared approach.' },
  { title: 'Advance adoption', text: 'Translate strategy into disciplined profitable execution with the right AI capabilities.' },
];

const CtaSection: React.FC = () => {
  return (
    <SlideAnimator direction="left">
      <div className="bg-white">
        <div className="max-w-7xl mx-auto py-16 px-4 sm:px-6 lg:py-24 lg:px-8">
          <div className="lg:grid lg:grid-cols-12 lg:gap-16 lg:items-center">
            <div className="lg:col-span-6">
              <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-normal text-primary mb-5">
                Let&rsquo;s take the next step
              </h2>
              <p className="font-heading text-xl md:text-2xl italic text-accent-dark mb-6">
                Highly regulated industries call for a different kind of team
              </p>
              <p className="font-sans text-base md:text-lg text-gray-700 leading-relaxed mb-8">
                ReadyAI brings executive governance and technical expertise together to navigate complex requirements,
                protect operations, and turn AI investment into competitive advantage and enterprise value.
              </p>
              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-accent text-white rounded-lg font-sans font-semibold hover:bg-accent-dark transition-all shadow-lg hover:shadow-xl"
              >
                Meet ReadyAI
                <ArrowRight className="w-5 h-5" />
              </Link>
            </div>

            <div className="lg:col-span-6 mt-12 lg:mt-0">
              <h3 className="font-sans text-accent-dark text-sm font-semibold uppercase tracking-widest mb-5">Next steps</h3>
              <ol className="space-y-4">
                {NEXT_STEPS.map((step, index) => (
                  <li
                    key={step.title}
                    className="flex gap-5 rounded-xl border border-accent/10 bg-accent2-lightest p-5 sm:p-6"
                  >
                    <span className="font-heading text-2xl text-accent leading-none pt-0.5">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <div>
                      <p className="font-sans font-semibold text-primary mb-1">{step.title}</p>
                      <p className="font-sans text-sm sm:text-base text-gray-600 leading-relaxed">{step.text}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </div>
    </SlideAnimator>
  );
};

export default CtaSection;
