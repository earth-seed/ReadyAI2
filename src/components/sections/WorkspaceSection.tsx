import React from 'react';
import { motion } from 'framer-motion';

// Copy is Carol's, verbatim.
const GROUPS = [
  {
    title: 'For your teams',
    items: [
      'Every leading model, no switching between tools',
      "Your company's knowledge in every conversation",
      'Custom assistants built in moments, no coding',
    ],
  },
  {
    title: 'For the business',
    items: [
      'New ideas reach production in days, not quarters',
      'Adoption spreads on its own',
      'A clear view of what AI is returning',
    ],
  },
  {
    title: 'For the people who sign off',
    items: [
      'Sensitive data protected before a prompt ever leaves',
      'Unsanctioned tools brought into view',
      'A record of what happened, ready whenever anyone asks',
    ],
  },
];

/** Homepage: what the AI workspace means for teams, the business, and approvers */
const WorkspaceSection: React.FC = () => (
  <section className="bg-accent2-lightest py-16 md:py-24">
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="max-w-3xl mx-auto text-center mb-12 md:mb-16 space-y-5"
      >
        <p className="font-sans text-lg md:text-xl text-gray-800 leading-relaxed">
          The earliest decisions shape everything that follows. ReadyAI&rsquo;s team brings the experience to identify
          what matters and where to begin, while the platform gives teams a private space to explore, build, and put
          those ideas into practice, with the guardrails pre-built.
        </p>
        <p className="font-heading text-xl md:text-2xl text-primary leading-snug text-balance">
          This is how clients turn possibility into adoption, and adoption into advantage.
        </p>
      </motion.div>

      <div className="grid md:grid-cols-3 gap-5 lg:gap-6">
        {GROUPS.map((group, index) => (
          <motion.div
            key={group.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: index * 0.12 }}
            className="h-full"
          >
            <div className="h-full bg-white rounded-2xl border border-accent/15 shadow-[0_8px_30px_-12px_rgba(31,41,55,0.15)] p-7 lg:p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_16px_40px_-16px_rgba(31,41,55,0.25)]">
              <div className="w-8 h-0.5 rounded-full bg-accent mb-5" aria-hidden="true"></div>
              <h3 className="font-heading text-xl lg:text-2xl font-normal text-primary mb-6">{group.title}</h3>
              <ul className="space-y-4">
                {group.items.map((item) => (
                  <li key={item} className="flex items-start gap-3 font-sans text-base text-gray-700 leading-relaxed">
                    <span className="flex-shrink-0 w-1.5 h-1.5 rounded-full bg-accent mt-2.5" aria-hidden="true"></span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default WorkspaceSection;
