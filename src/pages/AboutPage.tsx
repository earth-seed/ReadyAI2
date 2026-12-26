import React from 'react';
import { ArrowRight } from 'lucide-react';
import { useLocation, useNavigate, Link } from 'react-router-dom';
import { motion, MotionConfig } from 'framer-motion';
import { LEADERSHIP_PATH } from '../components/sections/AboutLeadership';

// All copy on this page is Carol's About text, verbatim and in her order.

type Tone = 'white' | 'cream' | 'dark';

const ToneContext = React.createContext<Tone>('white');

const TONE_BG: Record<Tone, string> = {
  white: 'bg-white',
  cream: 'bg-accent2-lightest',
  dark: 'bg-gradient-to-br from-primary via-primary-light to-primary-dark',
};

const EASE = [0.22, 1, 0.36, 1] as const;

/** Fades and lifts its content in once it scrolls into view; `order` staggers siblings */
const Reveal: React.FC<{ order?: number; className?: string; children: React.ReactNode }> = ({
  order = 0,
  className,
  children,
}) => (
  <motion.div
    className={className}
    initial={{ opacity: 0, y: 24 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: '-60px' }}
    transition={{ duration: 0.7, ease: EASE, delay: order * 0.12 }}
  >
    {children}
  </motion.div>
);

/** Full-width band in one of the page's alternating tones */
const Sheet: React.FC<{ tone: Tone; children: React.ReactNode }> = ({ tone, children }) => (
  <ToneContext.Provider value={tone}>
    <section className={TONE_BG[tone]}>{children}</section>
  </ToneContext.Provider>
);

/** One About section: heading on the left, Carol's text on the right */
const Section: React.FC<{ title: string; tone: Tone; children: React.ReactNode }> = ({
  title,
  tone,
  children,
}) => (
  <Sheet tone={tone}>
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
      <div className="grid lg:grid-cols-12 gap-6 lg:gap-16">
        <div className="lg:col-span-4">
          <motion.div
            className="w-10 h-px bg-accent mb-6 origin-left"
            aria-hidden="true"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: EASE, delay: 0.2 }}
          />
          <Reveal>
            <h2
              className={`font-heading text-2xl sm:text-3xl md:text-4xl font-normal leading-tight ${
                tone === 'dark' ? 'text-white' : 'text-primary'
              }`}
            >
              {title}
            </h2>
          </Reveal>
        </div>
        <div className="lg:col-span-8 space-y-6 lg:pt-10">
          {React.Children.map(children, (child, index) => (
            <Reveal order={index + 1}>{child}</Reveal>
          ))}
        </div>
      </div>
    </div>
  </Sheet>
);

const Body: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const tone = React.useContext(ToneContext);
  return (
    <p
      className={`font-sans text-base md:text-lg leading-relaxed ${
        tone === 'dark' ? 'text-white/80' : 'text-gray-700'
      }`}
    >
      {children}
    </p>
  );
};

/** A single sentence set larger for emphasis, still in reading order */
const Emphasis: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const tone = React.useContext(ToneContext);
  return (
    <p
      className={`font-heading text-xl sm:text-2xl md:text-3xl leading-snug py-2 ${
        tone === 'dark' ? 'text-accent-light' : 'text-primary'
      }`}
    >
      {children}
    </p>
  );
};

const AboutPage: React.FC = () => {
  React.useEffect(() => {
    document.title = 'About ReadyAI';
  }, []);

  // Smooth scroll to the hash on load and whenever it changes
  const { hash } = useLocation();
  const navigate = useNavigate();
  React.useEffect(() => {
    // Leadership moved to its own page; keep old /about-us#leadership links working
    if (hash === '#leadership') {
      navigate(LEADERSHIP_PATH, { replace: true });
      return;
    }
    if (!hash) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    // Wait for page to render
    const timer = setTimeout(() => {
      const element = document.querySelector(hash);
      if (element) {
        const yOffset = -80; // Offset for fixed header
        const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset;
        window.scrollTo({ top: y, behavior: 'smooth' });
      }
    }, 300);
    return () => clearTimeout(timer);
  }, [hash, navigate]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-white">
        {/* Hero Section */}
        <div className="relative bg-gradient-to-br from-primary via-primary-light to-primary-dark overflow-hidden">
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-20 right-20 w-72 h-72 bg-white rounded-full blur-3xl"></div>
            <div className="absolute bottom-20 left-20 w-96 h-96 bg-accent rounded-full blur-3xl"></div>
          </div>

          <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 sm:pt-32 pb-16 sm:pb-24">
            <div className="max-w-4xl">
              <Reveal>
                <p className="font-sans text-accent text-sm md:text-base uppercase tracking-widest mb-5">
                  About ReadyAI
                </p>
              </Reveal>
              <Reveal order={1}>
                <h1 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-normal text-white leading-tight mb-6">
                  A different type of team for a different era of leadership
                </h1>
              </Reveal>
              <Reveal order={2}>
                <p className="font-sans text-base sm:text-lg md:text-xl text-white/90 leading-relaxed max-w-3xl">
                  Highly regulated industries call for a different type of team. Leaders need a clear path to AI
                  adoption that connects business opportunity with the responsibilities of running an enterprise.
                </p>
              </Reveal>
            </div>
          </div>
        </div>

        {/* Opening statement */}
        <Sheet tone="white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 text-center">
            <Reveal>
              <p className="font-heading text-xl sm:text-2xl md:text-3xl text-primary leading-snug">
                ReadyAI brings executive judgment, governance discipline, technical fluency, and operating experience
                together in a practical partnership. Our purpose is to give mid-market organizations the direction,
                capabilities, and ongoing perspective to turn AI opportunity into lasting business value.
              </p>
            </Reveal>
          </div>
        </Sheet>

        <Section title="Enterprise ambition. Mid-market realities." tone="cream">
          <Body>
            Mid-market organizations need to keep pace with nimble startups and resource-rich enterprises while
            managing the time, financial resources, and internal leadership capacity available to them.
          </Body>
          <Body>
            Building a complete AI capability from within can place demands on people and resources already committed
            to running the business. ReadyAI brings together the leadership perspective, methodology, technology, and
            practical support to move forward without requiring clients to assemble every capability on their own.
          </Body>
        </Section>

        <Section title="Governance first. Progress with confidence." tone="dark">
          <Body>
            AI is not a single-purpose technology. Its potential extends across operations, finance, security, legal,
            human resources, and the customer experience. Decisions in one area can affect the entire organization.
          </Body>
          <Body>
            ReadyAI starts with governance: aligning AI priorities with business strategy, bringing the right
            disciplines together, establishing accountability, and defining appropriate safeguards.
          </Body>
          <Emphasis>Governance is not intended to slow innovation.</Emphasis>
          <Body>It gives leaders a clear basis for making decisions and moving with greater speed and confidence.</Body>
          <Body>
            Our methodology connects that foundation to adoption. Together with client leaders, we identify priorities,
            translate them into practical action, and keep governance relevant as the organization learns and its
            needs evolve.
          </Body>
        </Section>

        <Section title="From strategy to sustained value" tone="white">
          <Body>
            A sound direction needs the right capabilities behind it. ReadyAI offers an enterprise AI platform
            alongside supporting tools and complementary capabilities as part of its commercial offering. The platform
            gives organizations a practical way to put AI to work; our methodology and partnership connect its use to
            business priorities, governance, and adoption.
          </Body>
          <Body>
            Together, these capabilities support execution, expansion across the organization, and continued progress
            as opportunities evolve.
          </Body>
          <Emphasis>
            Technology is an essential part of the answer&mdash;not a substitute for leadership, sound decisions, or
            the work of adoption.
          </Emphasis>
        </Section>

        <Section title="Perspective that keeps moving" tone="cream">
          <Body>
            Our team brings firsthand operating experience and an active connection to the decisions shaping AI
            adoption. ReadyAI team members serve on leadership teams, boards, committees, and technology associations.
            Across those roles and relationships, the team proactively engages in conversations multiple times a day
            with leaders and organizations facing similar decisions.
          </Body>
          <Body>
            Those exchanges continually inform our knowledge base. We share relevant, non-confidential patterns and
            lessons with clients, bringing fresh perspective to their decisions as they pursue AI advantage and
            maintain momentum.
          </Body>
          <div className="pt-2">
            <Link
              to={LEADERSHIP_PATH}
              className="group inline-flex items-center gap-2 font-sans text-base font-semibold text-primary border-b border-primary/20 hover:border-accent-dark hover:text-accent-dark pb-1 transition-colors"
            >
              Meet the Leadership
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </Section>

        {/* Partnership with a purpose */}
        <Sheet tone="dark">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 md:py-28 text-center">
            <Reveal>
              <h2 className="font-heading text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-normal text-white mb-6">
                Partnership with a purpose
              </h2>
            </Reveal>
            <Reveal order={1}>
              <p className="font-sans text-base sm:text-lg md:text-xl text-white/90 mb-10 leading-relaxed">
                ReadyAI brings leadership, governance, methodology, and technology together around one purpose: helping
                organizations advance AI with confidence and turn investment into sustained enterprise value.
              </p>
            </Reveal>
            <Reveal order={2}>
              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-accent text-white rounded-lg font-sans font-semibold hover:bg-accent-dark transition-all shadow-lg hover:shadow-xl"
              >
                Meet ReadyAI
                <ArrowRight className="w-5 h-5" />
              </Link>
            </Reveal>
          </div>
        </Sheet>
      </div>
    </MotionConfig>
  );
};

export default AboutPage;
