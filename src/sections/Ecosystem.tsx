import React from 'react';
import { CheckCircle2 } from 'lucide-react';

export const Ecosystem: React.FC = () => {
  const benefits = [
    {
      title: 'NATIONAL RECOGNITION',
      description: 'Your achievements are tracked on central public leaderboards and recognized across colleges and tech firms.',
    },
    {
      title: 'FAIR JUDGING',
      description: 'Standardized rulesets, electronic sensors, and certified referees guarantee objective, unbiased match scoring.',
    },
    {
      title: 'CAREER OPS',
      description: '"Bridge the gap between arena victories and top-tier hardware/software engineering placements."',
    },
    {
      title: 'HIGH-ENERGY ECO',
      description: '"Join a nationwide, highly active community of elite creators, innovators, and robotics athletes."',
    },
  ];

  return (
    <section id="ranks" className="relative py-24 bg-black overflow-hidden border-b border-white/5">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Benefits Content */}
          <div className="lg:col-span-7">
            {/* Header Block */}
            <div className="mb-12">
              <span className="font-orbitron font-bold text-xs sm:text-sm tracking-widest text-brand-red uppercase">
                WHY REGISTER?
              </span>
              <h2 className="font-orbitron font-extrabold text-3xl sm:text-4xl md:text-5xl text-white tracking-widest mt-3 uppercase text-glow">
                THE LEAGUE ADVANTAGE
              </h2>
              <div className="h-1 w-24 bg-brand-red mt-4 rounded-full" />
            </div>

            {/* Benefits List */}
            <div className="flex flex-col gap-8">
              {benefits.map((item) => (
                <div key={item.title} className="flex gap-4 items-start text-left group">
                  <div className="mt-1 flex-shrink-0">
                    <CheckCircle2 size={24} className="text-brand-red group-hover:scale-110 transition-transform duration-300" />
                  </div>
                  <div>
                    <h3 className="font-orbitron font-bold text-lg text-white mb-2 tracking-widest uppercase">
                      {item.title}
                    </h3>
                    <p className="font-roboto text-sm sm:text-base text-white/50 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Illustration Graphic */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative group max-w-sm sm:max-w-md w-full">
              {/* Outer glow overlay */}
              <div className="absolute inset-0 bg-gradient-to-r from-brand-red/10 to-transparent rounded-2xl blur-2xl opacity-40 group-hover:opacity-60 transition-opacity duration-500 pointer-events-none" />
              
              <img
                src="/images/advantage.png"
                alt="League Advantage Graphic"
                className="w-full h-auto object-contain transition-transform duration-500 group-hover:scale-[1.03]"
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  target.src = 'https://placehold.co/500x500/1a1919/ff4c4c?text=LEAGUE+ADVANTAGE';
                }}
              />
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
