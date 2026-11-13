import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { Check, Sparkles, ArrowRight, Layers, Zap, HardDrive, Plug, Workflow, MessageSquare } from 'lucide-react';
import CalendlyBtn from '../components/sections/CalendlyBtn';
import { PricingTiers } from '../utils/constants';

const PURCHASE_LICENSE_URL = 'https://devs.ai/signup?ref=sales%40readyai.dev';

const PricingPage: React.FC = () => {
  const { tierId } = useParams<{ tierId: string }>();
  const selectedTier = tierId 
    ? PricingTiers.find(tier => tier.id === tierId) 
    : null;

  React.useEffect(() => {
    document.title = selectedTier
      ? 'Individual Plans - ReadyAI'
      : 'Enterprise Pricing and Plans - ReadyAI';
  }, [selectedTier]);

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <div className="relative bg-gradient-to-br from-primary via-primary-light to-primary-dark overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 right-20 w-72 h-72 bg-white rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 left-20 w-96 h-96 bg-accent rounded-full blur-3xl"></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 sm:pt-32 pb-16 sm:pb-20">
          <div className="text-center">
            <h1 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-normal text-white mb-4 sm:mb-6">
              {selectedTier ? "Individual Plans" : "Enterprise Pricing and Plans"}
            </h1>
            <p className="font-sans text-base sm:text-lg md:text-xl text-white/90 max-w-4xl mx-auto leading-relaxed px-2">
              {selectedTier?.note 
                ? selectedTier.note 
                : "Get started quickly with our flexible pricing designed to enable AI for all organizations—from a small law office to the largest global enterprise. Our plans scale with your use cases while ensuring strict security and governance controls."}
            </p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      {!selectedTier ? (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          {/* Pricing Cards */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-20">
            {/* Pilot Program */}
            <div className="bg-white rounded-2xl shadow-md border border-gray-100 overflow-hidden hover:shadow-xl hover:border-accent/30 transition-all">
              <div className="p-8">
                <h2 className="font-heading text-2xl md:text-3xl font-normal text-primary mb-4">
                  Pilot Program
                </h2>
                <p className="font-sans text-base text-primary-light mb-6 leading-relaxed min-h-[120px]">
                  Try before you buy. Run a low-risk proof of concept with your team, guided by our enterprise AI advisors. 
                  Perfect for validating ROI, testing workflows, and building executive alignment.
                </p>
                <div className="mt-auto">
                  <CalendlyBtn
                    text="Request a Pilot"
                    className="w-full bg-accent hover:bg-accent-dark text-white font-semibold py-3 px-6 rounded-lg transition-colors shadow-md hover:shadow-lg"
                  />
                </div>
              </div>
            </div>

            {/* Executive Evaluation */}
            <div className="bg-white rounded-2xl shadow-md border border-gray-100 overflow-hidden hover:shadow-xl hover:border-accent/30 transition-all">
              <div className="p-8">
                <h2 className="font-heading text-2xl md:text-3xl font-normal text-primary mb-4">
                  Executive Evaluation
                </h2>
                <p className="font-sans text-base text-primary-light mb-6 leading-relaxed min-h-[120px]">
                  Strategy-led evaluation for leaders. Tailored demos and advisory sessions for CIOs, CTOs, and HR leaders. 
                  ReadyAI helps you align with your governance, compliance, and transformation goals.
                </p>
                <div className="mt-auto">
                  <CalendlyBtn
                    text="Book an Executive Session"
                    className="w-full bg-accent hover:bg-accent-dark text-white font-semibold py-3 px-6 rounded-lg transition-colors shadow-md hover:shadow-lg"
                  />
                </div>
              </div>
            </div>

            {/* Enterprise Plan */}
            <div className="bg-white rounded-2xl shadow-md border border-gray-100 overflow-hidden hover:shadow-xl hover:border-accent/30 transition-all">
              <div className="p-8">
                <h2 className="font-heading text-2xl md:text-3xl font-normal text-primary mb-4">
                  Enterprise Plan
                </h2>
                <div className="mb-6">
                  <div className="flex items-baseline gap-2">
                    <span className="font-heading text-5xl font-normal text-accent">$30</span>
                    <span className="font-sans text-base text-primary-light">/seat/month</span>
                  </div>
                  <p className="font-sans text-sm text-primary-light mt-1">Annual billing</p>
                </div>
                <div className="font-sans text-base text-primary-light mb-6 leading-relaxed space-y-2">
                  <p>Scale with confidence.</p>
                  <p>Delivered through an enterprise AI Platform Partner, organizations gain access to all of the major language models within a secure, governed internal AI environment.</p>
                </div>
                
                <div className="mb-6">
                  <p className="font-sans font-semibold text-primary mb-3">Enterprise plan features:</p>
                  <ul className="space-y-2.5">
                    {[
                      'Over 75+ LLMs',
                      '22m tokens/mo/seat',
                      'Governance and compliance tools',
                      'Enterprise-grade security and support',
                      'User permissions and advanced analytics',
                      'All integrations, workflows, and APIs',
                      'Unlimited chat history and 20GB storage'
                    ].map((feature, index) => (
                      <li key={index} className="flex items-start gap-2.5">
                        <Check className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                        <span className="font-sans text-base text-primary-light leading-relaxed">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-auto">
                  <CalendlyBtn
                    text="Speak to an AI Strategy Advisor"
                    className="w-full inline-flex items-center justify-center bg-accent hover:bg-accent-dark text-white rounded-lg font-semibold transition-colors shadow-md hover:shadow-lg py-3 px-6"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Why Enterprises Choose ReadyAI - Removed */}
          {/* <div className="bg-white rounded-2xl shadow-md border border-gray-100 overflow-hidden mb-16">
            <div className="bg-gradient-to-r from-accent2-lightest via-accent2-light to-accent2-lightest px-8 py-8">
              <h2 className="font-heading text-3xl md:text-4xl font-normal text-primary text-center">
                Why Enterprises Choose ReadyAI
              </h2>
            </div>
            <div className="px-8 md:px-12 py-10 space-y-4">
              <p className="font-sans text-base text-primary-light leading-relaxed">
                Buying AI subscriptions separately is costly: <strong className="text-primary">$60</strong> OpenAI + <strong className="text-primary">$60</strong> Anthropic + <strong className="text-primary">$30</strong> Gemini + <strong className="text-primary">$19</strong> Cohere + <strong className="text-primary">$40</strong> Grok + more.
              </p>
              <p className="font-sans text-base text-primary-light leading-relaxed">
                That's over <strong className="text-accent text-xl">$210/seat/month</strong>. With ReadyAI, our enterprise platform includes all AI subscriptions.
                At only <strong className="text-accent text-xl">$30/seat/month</strong>, your employees can access everything in one place.
              </p>
              <p className="font-sans text-base text-primary-light leading-relaxed">
                You also have the added benefits of working with a platform backed by a global partner that specializes 
                in governance, compliance, and enterprise security.
              </p>
            </div>
          </div> */}

          {/* Ready to Get Started? */}
          <div className="bg-gradient-to-br from-accent2-lightest to-white rounded-2xl p-8 md:p-12 mb-16 border border-gray-100 shadow-md">
            <div className="text-center mb-10">
              <h2 className="font-heading text-3xl md:text-4xl font-normal text-primary mb-4">
                Ready to Get Started?
              </h2>
              <p className="font-sans text-base text-primary-light max-w-3xl mx-auto leading-relaxed mb-6">
                Our team is ready to help you find the right approach for your organization. 
                Schedule a conversation to discuss your AI strategy, security requirements, and implementation timeline.
              </p>
              <p className="font-sans text-base text-primary-light max-w-3xl mx-auto leading-relaxed mb-8">
                Or if you're just exploring AI on your own, start small with our <Link to="/plans-and-enterprise-options/individual-starter-plans" className="text-accent font-semibold hover:underline">Personal Plan</Link>.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row flex-wrap gap-4 justify-center">
              <CalendlyBtn
                text="Schedule a Consultation"
                className="inline-flex items-center justify-center px-8 py-3 bg-accent text-white rounded-lg font-semibold hover:bg-accent-dark transition-all shadow-md hover:shadow-lg"
              />
              <Link
                to="/plans-and-enterprise-options/individual-starter-plans"
                className="inline-flex items-center justify-center gap-2 px-8 py-3 bg-white text-primary border-2 border-primary rounded-lg font-semibold hover:bg-primary hover:text-white transition-all shadow-md hover:shadow-lg"
              >
                Purchase a Starter Plan
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </Link>
            </div>
          </div>
        </div>

      ) : (
        /* Individual Starter Plans View */
        <div className="bg-gradient-to-b from-accent2-lightest to-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
            <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 lg:gap-14 items-start">
              {/* Personal Plan card */}
              <div className="lg:col-span-2 lg:sticky lg:top-28">
                <div className="rounded-2xl overflow-hidden shadow-2xl shadow-accent/20 border border-accent/30 bg-white">
                  {/* Gold brand bar */}
                  <div className="h-1.5 bg-gradient-to-r from-accent-dark via-accent to-accent-light"></div>
                  <div className="p-8 sm:p-10">
                    <span className="inline-block font-sans text-xs font-semibold uppercase tracking-widest text-accent-dark bg-accent/10 rounded-full px-3 py-1 mb-5">
                      Personal Plan
                    </span>
                    <div className="flex items-baseline gap-2">
                      <span className="font-heading text-6xl font-normal text-primary">$15</span>
                      <span className="font-sans text-base text-primary-light">/month per seat</span>
                    </div>
                    <p className="font-sans text-sm text-primary-light mt-2">
                      Billed annually &middot; $18/month if month-to-month
                    </p>
                    <p className="font-sans text-base text-primary-light leading-relaxed mt-6 pb-6 border-b border-gray-100">
                      Best for individual professionals and creators who want every leading AI model in one place.
                    </p>
                    <a
                      href={PURCHASE_LICENSE_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-6 w-full inline-flex items-center justify-center gap-2 bg-accent hover:bg-accent-dark text-white font-semibold py-4 px-6 rounded-lg transition-colors shadow-md hover:shadow-lg"
                    >
                      Purchase Starter Plan
                      <ArrowRight className="w-4 h-4" />
                    </a>
                    <p className="font-sans text-sm text-primary-light text-center mt-4">
                      Have questions?{' '}
                      <CalendlyBtn
                        text="Talk to an advisor"
                        className="text-accent-dark font-semibold hover:underline"
                      />
                    </p>
                  </div>
                </div>
              </div>

              {/* What's included */}
              <div className="lg:col-span-3">
                <h2 className="font-heading text-3xl md:text-4xl font-normal text-primary mb-3">
                  Everything included
                </h2>
                <p className="font-sans text-base md:text-lg text-primary-light leading-relaxed mb-8 max-w-2xl">
                  One subscription gives you the leading AI models and the tools to put them to work.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {[
                    { icon: Layers, title: 'Over 75+ LLMs', text: 'Pick the model that fits the task and switch anytime, with no extra subscriptions.' },
                    { icon: Zap, title: '8M tokens per month', text: 'A generous monthly allowance for everyday research, writing, and analysis.' },
                    { icon: HardDrive, title: '10GB storage', text: 'Keep your files and knowledge in one place, ready to use with any model.' },
                    { icon: Plug, title: 'All integrations', text: 'Connect AI to the tools you already work in.' },
                    { icon: Workflow, title: 'Workflows & APIs', text: 'Automate repeat work and build AI into your own processes.' },
                    { icon: MessageSquare, title: 'Unlimited chat history', text: 'Pick up any conversation right where you left off.' },
                  ].map(({ icon: Icon, title, text }) => (
                    <div key={title} className="bg-white rounded-xl border border-gray-100 p-5 shadow-sm hover:shadow-md hover:border-accent/30 transition-all">
                      <div className="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center mb-3">
                        <Icon className="w-5 h-5 text-accent-dark" />
                      </div>
                      <h3 className="font-sans text-base font-semibold text-primary mb-1">{title}</h3>
                      <p className="font-sans text-sm text-primary-light leading-relaxed">{text}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Upgrade Section */}
            <div className="relative mt-20 rounded-2xl overflow-hidden bg-gradient-to-br from-primary via-primary-light to-primary-dark">
              <div className="absolute inset-0 opacity-10">
                <div className="absolute -top-10 right-10 w-72 h-72 bg-accent rounded-full blur-3xl"></div>
              </div>
              <div className="relative grid grid-cols-1 lg:grid-cols-2 gap-10 p-8 sm:p-12 items-center">
                <div>
                  <h2 className="font-heading text-3xl md:text-4xl font-normal text-white mb-4">
                    Ready to Scale?
                  </h2>
                  <p className="font-sans text-base md:text-lg text-white/90 leading-relaxed mb-8">
                    Move to our Enterprise Plan <strong className="text-accent">($30/seat/month)</strong> and
                    gain governance, compliance, advanced analytics, and enterprise-grade support, without
                    losing your work or data.
                  </p>
                  <CalendlyBtn
                    text="Talk to an Advisor"
                    className="inline-flex items-center justify-center px-8 py-3 bg-accent text-white rounded-lg font-semibold hover:bg-accent-dark transition-all shadow-md hover:shadow-lg"
                  />
                </div>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {[
                    'Governance features',
                    'User permissions',
                    'Compliance tools',
                    'Advanced analytics',
                    '22M tokens/mo/seat',
                    '20GB storage',
                  ].map((item) => (
                    <li key={item} className="flex items-center gap-3 bg-white/5 border border-white/10 rounded-lg px-4 py-3">
                      <Check className="w-5 h-5 text-accent flex-shrink-0" />
                      <span className="font-sans text-sm sm:text-base text-white/90">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default PricingPage;
