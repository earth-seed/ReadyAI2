import React, { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowRight, Linkedin } from 'lucide-react';

export const LEADERSHIP_PATH = '/about-us/leadership';

export type Leader = {
  id: string;
  name: React.ReactNode;
  title: React.ReactNode;
  image: string;
  /** Tailwind object-position class for photos that crop badly from the top */
  imagePosition?: string;
  alt: string;
  bio: React.ReactNode[];
};

export const CEO = {
  name: 'Carol Eastman',
  title: 'Chief Executive Officer',
  image: '/assets/images/readyai-carol-eastman.jpeg',
  linkedin: 'https://www.linkedin.com/in/carol-eastman/',
  bio: [
    <>Carol Eastman is the CEO of ReadyAI.dev, leading the company with a clear focus on enterprise AI governance, security, and executive readiness.</>,
    <>Her leadership is defined by the caliber of the team she has assembled and the operating discipline she brings to execution. Carol has built an organization grounded in accountability, strategic clarity, and enterprise trust.</>,
    <>Carol brings a global CEO perspective to one of the most important business transitions of this era. She understands that AI adoption is not simply a technology decision; it is a leadership requirement&mdash;demanding governance, data protection, risk management, and operational alignment.</>,
    <>She has also built and successfully exited two highly regulated technology companies, bringing firsthand experience in scaling organizations where security, compliance, and trust are essential.</>,
    <>Under Carol&rsquo;s direction, ReadyAI.dev is positioned at the intersection of AI innovation, enterprise security, and executive control.</>,
  ],
};

// Leadership team shown below Carol, in display order
export const LEADERS: Leader[] = [
  {
    id: 'ash-rangan',
    name: <>Ashwin &ldquo;Ash&rdquo; Rangan</>,
    title: <>Executive Board Member</>,
    image: '/assets/images/readyai-ash-rangan.jpg',
    alt: 'Ashwin “Ash” Rangan',
    bio: [
      <>Ashwin &ldquo;Ash&rdquo; Rangan serves as Executive Board Member at ReadyAI, bringing nearly four decades of global enterprise technology leadership, boardroom judgment, and AI governance expertise. A former senior executive at ICANN, Ash helped lead technology, engineering, security, infrastructure, and digital transformation for an organization central to the stability and resiliency of the global Internet.</>,
      <>His executive experience spans some of the world&rsquo;s most complex organizations, including CIO of Walmart, Bank of America, Edwards Lifesciences, and Rockwell International. As co-author of <em>Governance in the Age of GenAI</em>, keynote speaker, Board Director, and advisor on cybersecurity, AI, quantum computing, and generative AI, Ash helps ReadyAI clients separate signal from noise and move forward with clarity, discipline, and executive-level confidence.</>,
    ],
  },
  {
    id: 'peter-moore',
    name: <>Peter Moore</>,
    title: <>Senior Strategic Advisor</>,
    image: '/assets/images/readyai-peter-moore.jpg',
    alt: 'Peter Moore',
    bio: [
      <>Peter Moore serves as Senior Strategic Advisor at ReadyAI, bringing decades of global executive advisory experience across business strategy, digital transformation, enterprise technology, and growth. He has worked as an advisor to senior leaders at many of the world&rsquo;s most recognized organizations, including Citigroup, Johnson &amp; Johnson, Microsoft, Amgen, FedEx, ICANN, SAP, SAS Institute, SpaceX, Splunk, Uber, VMware, and others.</>,
      <>Peter, whose brother is acclaimed business author Geoffrey Moore, helps companies compete through periods of digital disruption by developing new business models, competitive strategies, and technology initiatives. He has also built a network of senior advisors with deep experience across the technology sector. Earlier in his career, he served as Senior Vice President of Corporate Relations at the New York Stock Exchange, overseeing strategic planning, corporate marketing, media relations, government relations, and research.</>,
      <>He brings guidance, deep experience and insights to the clients of ReadyAI who are searching for answers in AI adoption that only years in market can provide.</>,
    ],
  },
  {
    id: 'susan-tweedy',
    name: <>Susan Tweedy</>,
    title: <>Sr Consulting Partner</>,
    image: '/assets/images/readyai-susan-tweedy.jpg',
    alt: 'Susan Tweedy',
    bio: [
      <>Susan Tweedy, Sr Consulting Partner at ReadyAI.dev, brings the perspective of a former bank CIO to the organization. She advises executives where AI can create value, assess organizational readiness, and sustain results.</>,
      <>AI adoption requires more than technology; it demands alignment, readiness, discipline, and change leadership.</>,
      <>For more than 25 years, Susan has led companies through business and technology change, drawing on a career that began as a CPA and expanded into Big 4 consulting and executive leadership. Her financial and strategic background helps her identify opportunities across people, process, technology, and leadership decisions, then turn that insight into action.</>,
    ],
  },
  {
    id: 'ajit-narang',
    name: <>Ajit Narang</>,
    title: <>Principal Legal &amp; Compliance Advisor</>,
    image: '/assets/images/readyai-ajit-narang.jpg',
    alt: 'Ajit Narang',
    bio: [
      <>Ajit Narang serves as Principal Legal &amp; Compliance Advisor at ReadyAI, bringing more than two decades of senior legal, regulatory, and compliance leadership to organizations navigating AI adoption. Having spent his career inside complex, heavily regulated enterprises, he understands firsthand how leadership teams manage risk, protect confidentiality, and implement new technology under scrutiny.</>,
      <>Most recently Vice President and Associate General Counsel for Solventum&rsquo;s $5 billion MedSurg segment following its spin-off from 3M, Ajit previously held senior legal roles across multiple divisions at Medtronic, overseeing litigation, intellectual property, healthcare compliance, and strategic transactions. With that perspective, he helps ReadyAI clients move from cautious exploration to structured, defensible AI deployment that delivers operational value without compromising governance or risk standards.</>,
    ],
  },
  {
    id: 'gary-eisenberger',
    name: <>Gary Eisenberger</>,
    title: <>Strategic Partnership &amp; Alliance Advisor</>,
    image: '/assets/images/readyai-gary-eisenberger.jpg',
    alt: 'Gary Eisenberger',
    bio: [
      <>Gary Eisenberger joins ReadyAI.dev as a Strategic Partnership and Alliance advisor. His role helps strengthen market positioning and support long-term growth through our channel partner program.</>,
      <>He previously led and has served as CEO in technology and channel organizations. His focus is building scalable partner ecosystems and executive relationships in several different verticals, formalizing alliance frameworks, and translating strategy into measurable business outcomes.</>,
    ],
  },
  {
    id: 'john-de-los-reyes',
    name: <>John De Los Reyes</>,
    title: <>Vice President, Commercial Sales</>,
    image: '/assets/images/john.jpg',
    imagePosition: 'object-center',
    alt: 'John De Los Reyes',
    bio: [
      <>John De Los Reyes "JDLR" is an enterprise technology and go-to-market executive with 15+ years of experience helping global organizations adopt transformational technologies and turn them into measurable business outcomes.</>,
      <>His background spans AI and machine learning, cybersecurity, SaaS, and enterprise digital transformation. Most recently as VP of Customer Success, Americas at Zimperium, John partnered with CIOs and CISOs to drive AI adoption, value realization, and enterprise-wide scale. Previously at FICO, he worked with AI and machine learning platforms alongside AWS and other strategic partners to help enterprises harness data-driven intelligence for smarter, faster decision-making.</>,
      <>John is a proven enterprise AI leader who turns executive vision into scalable, revenue-driving outcomes — bridging strategy, technology, and growth.</>,
    ],
  },
];

// Organizations named in the leadership bios
const EXPERIENCE = [
  'Walmart',
  'Bank of America',
  'New York Stock Exchange',
  'ICANN',
  'Medtronic',
  'Solventum',
  'FICO',
  'Zimperium',
];

/** Strip of organizations the leadership team has led or advised */
export const ExperienceStrip: React.FC = () => (
  <div className="bg-white border-b border-gray-100">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
      <p className="font-sans text-center text-xs sm:text-sm uppercase tracking-widest text-gray-500 mb-5">
        Our leadership brings experience from
      </p>
      <div className="flex flex-wrap justify-center gap-x-8 gap-y-3 sm:gap-x-12">
        {EXPERIENCE.map((org) => (
          <span key={org} className="font-heading text-lg sm:text-xl text-primary/70">
            {org}
          </span>
        ))}
      </div>
    </div>
  </div>
);

const LeaderCard: React.FC<{ leader: Leader }> = ({ leader }) => (
  <article
    id={leader.id}
    className="bg-white rounded-2xl shadow-md hover:shadow-lg transition-shadow overflow-hidden flex flex-col scroll-mt-28"
  >
    <div className="relative aspect-[16/10] overflow-hidden">
      <img
        src={leader.image}
        alt={leader.alt}
        className={`absolute inset-0 w-full h-full object-cover ${leader.imagePosition ?? 'object-top'}`}
      />
    </div>
    <div className="p-5 sm:p-6 flex flex-col flex-grow">
      <div className="pb-4 mb-4 border-b border-gray-100">
        <h3 className="font-heading text-2xl sm:text-3xl font-medium text-primary leading-tight">{leader.name}</h3>
        <p className="font-sans text-sm sm:text-base text-accent-dark font-semibold mt-1">{leader.title}</p>
      </div>
      {/* Full bio in a fixed-height area; longer bios scroll */}
      <div className="relative">
        <div
          tabIndex={0}
          aria-label={`${leader.alt} biography`}
          className="h-64 overflow-y-auto pr-3 space-y-3 [scrollbar-width:thin] [scrollbar-color:#D4B36A_transparent] focus:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded"
        >
          {leader.bio.map((paragraph, index) => (
            <p key={index} className="font-sans text-sm text-gray-700 leading-relaxed">
              {paragraph}
            </p>
          ))}
          <div className="h-6" aria-hidden="true"></div>
        </div>
        <div className="pointer-events-none absolute bottom-0 left-0 right-3 h-10 bg-gradient-to-t from-white to-transparent"></div>
      </div>
    </div>
  </article>
);

/** Featured CEO card plus the team grid */
export const LeadershipSection: React.FC = () => {
  const { hash } = useLocation();

  // Deep links (e.g. /about-us/leadership#ajit-narang) scroll to that person
  useEffect(() => {
    const id = hash.replace('#', '');
    if (!id) return;
    const timer = setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 300);
    return () => clearTimeout(timer);
  }, [hash]);

  return (
    <section className="bg-gradient-to-b from-accent2-lightest to-white py-16 md:py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Featured: CEO */}
        <div id="carol-eastman" className="bg-white rounded-2xl shadow-lg overflow-hidden grid md:grid-cols-12 mb-10 md:mb-12 scroll-mt-28">
          <div className="md:col-span-4 relative min-h-[280px] sm:min-h-[320px]">
            <img
              src={CEO.image}
              alt={`${CEO.name} - CEO of ReadyAI`}
              className="absolute inset-0 w-full h-full object-cover object-top"
            />
                      </div>
          <div className="md:col-span-8 p-6 sm:p-8 lg:p-10 flex flex-col">
            <div className="h-1 w-12 bg-gradient-to-r from-accent-dark to-accent-light rounded-full mb-5"></div>
            <p className="font-sans text-xs sm:text-sm uppercase tracking-widest text-accent-dark font-semibold mb-2">
              {CEO.title}
            </p>
            <h3 className="font-heading text-2xl sm:text-3xl md:text-4xl font-medium text-primary mb-4">{CEO.name}</h3>
            <p className="font-heading text-base sm:text-lg md:text-xl font-normal text-primary leading-snug mb-4">
              {CEO.bio[0]}
            </p>
            <div className="space-y-3 mb-6">
              {CEO.bio.slice(1).map((paragraph, index) => (
                <p key={index} className="font-sans text-gray-700 text-sm sm:text-base leading-relaxed">
                  {paragraph}
                </p>
              ))}
            </div>
            <a
              href={CEO.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-auto inline-flex items-center gap-2 self-start font-sans text-sm font-semibold text-primary hover:text-accent-dark transition-colors"
            >
              <Linkedin className="w-5 h-5" />
              Connect on LinkedIn
            </a>
          </div>
        </div>

        {/* Team */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {LEADERS.map((leader) => (
            <LeaderCard key={leader.id} leader={leader} />
          ))}
        </div>
      </div>
    </section>
  );
};

/** Large portraits of the whole team, each linking to their bio (Home and About pages) */
export const LeadershipShowcase: React.FC<{ className?: string }> = ({ className = 'bg-white' }) => {
  const people = [
    { id: 'carol-eastman', name: CEO.name, title: 'CEO', image: CEO.image, imagePosition: undefined },
    ...LEADERS.map((leader) => ({
      id: leader.id,
      name: leader.alt,
      title: leader.title,
      image: leader.image,
      imagePosition: leader.imagePosition,
    })),
  ];

  return (
    <section className={`${className} py-16 md:py-24`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-10 md:mb-12">
          <div className="max-w-2xl">
            <p className="font-sans text-accent text-sm md:text-base uppercase tracking-widest mb-4">Leadership</p>
            <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-normal text-primary mb-4">
              Led by Experienced Enterprise Executives
            </h2>
            <p className="font-sans text-base md:text-lg text-gray-700 leading-relaxed">
              Former CIOs, general counsel, and executives from some of the world&rsquo;s most regulated organizations.
            </p>
          </div>
          <Link
            to={LEADERSHIP_PATH}
            className="self-start md:self-auto flex-shrink-0 inline-flex items-center gap-2 px-6 py-3 bg-accent text-white rounded-lg font-sans font-semibold hover:bg-accent-dark transition-all shadow-md hover:shadow-lg"
          >
            Meet the Leadership
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-x-3 gap-y-6 sm:gap-x-4">
          {people.map((person, index) => (
            <Link
              key={person.id}
              to={`${LEADERSHIP_PATH}#${person.id}`}
              className={`group block ${index === 0 ? 'col-span-2 sm:col-span-1' : ''}`}
            >
              <div
                className={`relative rounded-xl overflow-hidden shadow-md group-hover:shadow-xl transition-shadow ${
                  index === 0 ? 'aspect-[4/3] sm:aspect-[3/4]' : 'aspect-[3/4]'
                }`}
              >
                <img
                  src={person.image}
                  alt={person.name}
                  className={`absolute inset-0 w-full h-full object-cover ${person.imagePosition ?? 'object-top'} transition-transform duration-500 group-hover:scale-105`}
                />
              </div>
              <p className="font-heading text-sm sm:text-base font-medium text-primary leading-tight mt-3 group-hover:text-accent-dark transition-colors">
                {person.name}
              </p>
              <p className="font-sans text-xs text-accent-dark mt-1 leading-snug">{person.title}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};
