import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

const HeroSection: React.FC = () => {
  return (
    <div className="relative bg-white overflow-hidden">
      {/* Background: warm glow behind the graphic */}
      <div className="hidden xl:block absolute top-1/2 right-[8%] -translate-y-1/2 w-[520px] h-[520px] rounded-full bg-accent/15 blur-3xl" aria-hidden="true"></div>
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="pt-20 pb-16 sm:pt-28 sm:pb-20 md:pt-40 md:pb-28">
          <div className="grid xl:grid-cols-[minmax(0,1fr)_340px] gap-12 items-center">
            {/* Left side - Text content */}
            <div className="max-w-3xl xl:max-w-none mx-auto xl:mx-0">
              {/* Line breaks are set by hand so no line is a single word:
                  desktop  "The demo impressed everyone." / "Governance asked for" / "the other slides."
                  smaller  "The demo" / "impressed everyone." / "Governance asked for" / "the other slides." */}
              <h1 className="font-heading text-[clamp(1.75rem,8.5vw,2.125rem)] sm:text-5xl lg:text-6xl xl:text-[3.25rem] font-normal tracking-tight text-primary leading-[1.08] mb-8 animate-fade-in-up">
                <span className="block">
                  The demo <br className="xl:hidden" />
                  impressed everyone.
                </span>
                <span className="block bg-gradient-to-r from-accent-dark via-accent to-accent-dark bg-clip-text text-transparent">
                  Governance asked for
                </span>
                <span className="block bg-gradient-to-r from-accent-dark via-accent to-accent-dark bg-clip-text text-transparent pb-1">
                  the other slides.
                </span>
              </h1>

              <p className="font-sans text-lg text-gray-600 leading-relaxed text-pretty max-w-2xl mb-8 animate-fade-in-up-delay">
                <span className="font-semibold text-primary">ReadyAI built the deck.</span>{' '}
                Executive judgment and technical expertise turn AI decisions into business value.
              </p>

              <Link
                to="/about-us"
                className="group inline-flex items-center gap-2 font-sans text-base font-semibold text-primary border-b border-primary/20 hover:border-accent-dark hover:text-accent-dark pb-1 transition-colors animate-fade-in-up-delay-2"
              >
                Learn more
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>

            {/* Right side - Stacked layers animation */}
            <div className="hidden xl:flex justify-center items-center">
              <div className="relative w-[500px] h-[440px] flex items-start justify-center pt-6 scale-[0.68] origin-center" style={{ perspective: '2000px', perspectiveOrigin: '50% 50%' }}>
                {/* Layer 1 - Bottom */}
                <div 
                  className="absolute w-96 h-64 shadow-2xl"
                  style={{
                    animation: 'stackLayer1 1s ease-out forwards, pulse 3s ease-in-out 1s infinite',
                    opacity: 0,
                    clipPath: 'polygon(50% 0%, 100% 25%, 50% 50%, 0% 25%)',
                    background: 'linear-gradient(135deg, #1F2937 0%, #374151 50%, #1F2937 100%)',
                    boxShadow: '0 30px 80px rgba(0,0,0,0.5), inset 0 2px 0 rgba(255,255,255,0.15), inset 0 -2px 10px rgba(0,0,0,0.3), 0 0 40px rgba(31,41,55,0.4)',
                    border: '1px solid rgba(255,255,255,0.1)',
                    transformStyle: 'preserve-3d'
                  }}
                />
                
                {/* Layer 2 */}
                <div 
                  className="absolute w-96 h-64 shadow-2xl"
                  style={{
                    animation: 'stackLayer2 1s ease-out 0.15s forwards, pulse 3s ease-in-out 1.15s infinite',
                    opacity: 0,
                    clipPath: 'polygon(50% 0%, 100% 25%, 50% 50%, 0% 25%)',
                    background: 'linear-gradient(135deg, #594d35 0%, #f7e8c8 50%, #594d35 100%)',
                    boxShadow: '0 30px 80px rgba(0,0,0,0.5), inset 0 2px 0 rgba(255,255,255,0.25), inset 0 -2px 10px rgba(0,0,0,0.2), 0 0 40px rgba(212,179,106,0.3)',
                    border: '1px solid rgba(255,255,255,0.2)',
                    transformStyle: 'preserve-3d'
                  }}
                />
                
                {/* Layer 3 */}
                <div 
                  className="absolute w-96 h-64 shadow-2xl"
                  style={{
                    animation: 'stackLayer3 1s ease-out 0.3s forwards, pulse 3s ease-in-out 1.3s infinite',
                    opacity: 0,
                    clipPath: 'polygon(50% 0%, 100% 25%, 50% 50%, 0% 25%)',
                    background: 'linear-gradient(135deg, #a6863f 0%, #D4B36A 50%, #a6863f 100%)',
                    boxShadow: '0 30px 80px rgba(0,0,0,0.5), inset 0 2px 0 rgba(255,255,255,0.35), inset 0 -2px 10px rgba(0,0,0,0.2), 0 0 45px rgba(212,179,106,0.5)',
                    border: '1px solid rgba(255,255,255,0.25)',
                    transformStyle: 'preserve-3d'
                  }}
                />
                
                {/* Layer 4 */}
                <div 
                  className="absolute w-96 h-64 shadow-2xl"
                  style={{
                    animation: 'stackLayer4 1s ease-out 0.45s forwards, pulse 3s ease-in-out 1.45s infinite',
                    opacity: 0,
                    clipPath: 'polygon(50% 0%, 100% 25%, 50% 50%, 0% 25%)',
                    background: 'linear-gradient(135deg, #E2C788 0%, #f7e8c8 50%, #E2C788 100%)',
                    boxShadow: '0 30px 80px rgba(0,0,0,0.5), inset 0 2px 0 rgba(255,255,255,0.4), inset 0 -2px 10px rgba(0,0,0,0.15), 0 0 45px rgba(226,199,136,0.4)',
                    border: '1px solid rgba(255,255,255,0.3)',
                    transformStyle: 'preserve-3d'
                  }}
                />
                
                {/* Layer 5 */}
                <div 
                  className="absolute w-96 h-64 shadow-2xl"
                  style={{
                    animation: 'stackLayer5 1s ease-out 0.6s forwards, pulse 3s ease-in-out 1.6s infinite',
                    opacity: 0,
                    clipPath: 'polygon(50% 0%, 100% 25%, 50% 50%, 0% 25%)',
                    background: 'linear-gradient(135deg, #374151 0%, #594d35 50%, #374151 100%)',
                    boxShadow: '0 30px 80px rgba(0,0,0,0.5), inset 0 2px 0 rgba(255,255,255,0.2), inset 0 -2px 10px rgba(0,0,0,0.3), 0 0 40px rgba(55,65,81,0.4)',
                    border: '1px solid rgba(255,255,255,0.2)',
                    transformStyle: 'preserve-3d'
                  }}
                />
                
                {/* Layer 6 - Top */}
                <div 
                  className="absolute w-96 h-64 shadow-2xl"
                  style={{
                    animation: 'stackLayer6 1s ease-out 0.75s forwards, pulse 3s ease-in-out 1.75s infinite',
                    opacity: 0,
                    clipPath: 'polygon(50% 0%, 100% 25%, 50% 50%, 0% 25%)',
                    background: 'linear-gradient(135deg, #D4B36A 0%, #E2C788 50%, #D4B36A 100%)',
                    boxShadow: '0 35px 90px rgba(0,0,0,0.6), inset 0 3px 0 rgba(255,255,255,0.5), inset 0 -2px 10px rgba(0,0,0,0.2), 0 0 50px rgba(212,179,106,0.6)',
                    border: '1px solid rgba(255,255,255,0.35)',
                    transformStyle: 'preserve-3d'
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes stackLayer1 {
          0% {
            transform: translateY(350px) translateZ(-200px) scale(0.5) rotateX(25deg) rotateY(-5deg);
            opacity: 0;
          }
          100% {
            transform: translateY(250px) translateZ(-50px) scale(1) rotateX(8deg) rotateY(-3deg);
            opacity: 0.9;
          }
        }

        @keyframes stackLayer2 {
          0% {
            transform: translateY(330px) translateZ(-180px) scale(0.5) rotateX(25deg) rotateY(-5deg);
            opacity: 0;
          }
          100% {
            transform: translateY(200px) translateZ(-40px) scale(1) rotateX(8deg) rotateY(-3deg);
            opacity: 0.92;
          }
        }

        @keyframes stackLayer3 {
          0% {
            transform: translateY(310px) translateZ(-160px) scale(0.5) rotateX(25deg) rotateY(-5deg);
            opacity: 0;
          }
          100% {
            transform: translateY(150px) translateZ(-30px) scale(1) rotateX(8deg) rotateY(-3deg);
            opacity: 0.94;
          }
        }

        @keyframes stackLayer4 {
          0% {
            transform: translateY(290px) translateZ(-140px) scale(0.5) rotateX(25deg) rotateY(-5deg);
            opacity: 0;
          }
          100% {
            transform: translateY(100px) translateZ(-20px) scale(1) rotateX(8deg) rotateY(-3deg);
            opacity: 0.96;
          }
        }

        @keyframes stackLayer5 {
          0% {
            transform: translateY(270px) translateZ(-120px) scale(0.5) rotateX(25deg) rotateY(-5deg);
            opacity: 0;
          }
          100% {
            transform: translateY(50px) translateZ(-10px) scale(1) rotateX(8deg) rotateY(-3deg);
            opacity: 0.98;
          }
        }

        @keyframes stackLayer6 {
          0% {
            transform: translateY(250px) translateZ(-100px) scale(0.5) rotateX(25deg) rotateY(-5deg);
            opacity: 0;
          }
          100% {
            transform: translateY(0px) translateZ(0px) scale(1) rotateX(8deg) rotateY(-3deg);
            opacity: 1;
          }
        }

        @keyframes pulse {
          0%, 100% {
            filter: brightness(1) drop-shadow(0 25px 70px rgba(0,0,0,0.5));
          }
          50% {
            filter: brightness(1.08) drop-shadow(0 30px 80px rgba(0,0,0,0.55));
          }
        }

        @keyframes fadeInUp {
          0% {
            opacity: 0;
            transform: translateY(30px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-fade-in-up {
          animation: fadeInUp 0.8s ease-out forwards;
        }

        .animate-fade-in-up-delay {
          opacity: 0;
          animation: fadeInUp 0.8s ease-out 0.2s forwards;
        }

        .animate-fade-in-up-delay-2 {
          opacity: 0;
          animation: fadeInUp 0.8s ease-out 0.4s forwards;
        }

        .animate-fade-in-up-delay-3 {
          opacity: 0;
          animation: fadeInUp 0.8s ease-out 0.6s forwards;
        }
      `}</style>
    </div>
  );
};

export default HeroSection;