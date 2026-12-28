import React from 'react';
import { motion } from 'framer-motion';
import SlideAnimator from '../../utils/SlideAnimator';

const BannerStandalone: React.FC = () => {
  return (
    <SlideAnimator direction="up">
      <section className="bg-gradient-to-r from-primary via-primary-light to-primary-dark py-16 md:py-20 px-6 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-7xl mx-auto text-center"
        >
          <h2 className="font-heading text-white text-2xl md:text-3xl lg:text-4xl font-normal leading-tight mb-3">
            An AI workspace for team members.
          </h2>
          <p className="font-heading text-accent text-xl md:text-2xl lg:text-3xl font-normal leading-tight">
            Teams build. The guardrails come prebuilt.
          </p>
        </motion.div>
      </section>
    </SlideAnimator>
  );
};

export default BannerStandalone;
