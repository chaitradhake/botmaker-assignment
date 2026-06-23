import React from 'react';
import { Wrench, MapPin, Trophy, Users } from 'lucide-react';
import { Badge } from '../components/Badge';

export const UserJourney: React.FC = () => {
  const steps = [
    {
      step: 'STEP 1',
      title: 'BUILD YOUR TEAM',
      description: 'Assemble your crew of engineers, designers, and programmers.',
      icon: <Wrench size={36} className="text-white" />,
    },
    {
      step: 'STEP 2',
      title: 'COMPETE ACROSS INDIA',
      description: 'Register for regional matches and climb through local brackets.',
      icon: <MapPin size={36} className="text-white" />,
    },
    {
      step: 'STEP 3',
      title: 'EARN NATIONAL RANKING',
      description: 'Gain points from every victory to establish your official rank.',
      icon: <Trophy size={36} className="text-white" />,
    },
    {
      step: 'STEP 4',
      title: 'JOIN THE LEAGUE',
      description: 'Qualify for the national championship and professional arena.',
      icon: <Users size={36} className="text-white" />,
    },
  ];

  return (
    <section id="journey" className="relative py-24 bg-black overflow-hidden border-b border-white/5">
      {/* Visual glowing grids or highlights */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[300px] bg-brand-blue/5 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Header Block */}
        <div className="text-center mb-20">
          <span className="font-orbitron font-bold text-xs sm:text-sm tracking-widest text-brand-red uppercase">
            USER JOURNEY
          </span>
          <h2 className="font-orbitron font-extrabold text-3xl sm:text-4xl md:text-5xl text-white tracking-widest mt-3 uppercase text-glow">
            YOUR PATH TO THE LEAGUE
          </h2>
          <p className="font-roboto text-sm sm:text-base text-white/50 max-w-md mx-auto mt-4 leading-relaxed">
            Four structured steps to transition your robotics creations from garage prototypes into national arena victories.
          </p>
        </div>

        {/* Steps Flow Grid */}
        <div className="relative">
          {/* Horizontal connecting line (Desktop only) */}
          <div className="hidden lg:block absolute top-[90px] left-[12%] right-[12%] h-1 bg-brand-blue/30 z-0" />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
            {steps.map((item, index) => (
              <div key={item.step} className="flex flex-col items-center text-center relative group">
                
                {/* Node Circles */}
                <div className="relative mb-6 z-10">
                  {/* Outer Orbit */}
                  <div className="w-[180px] h-[180px] rounded-full bg-bg-card flex items-center justify-center border border-white/10 group-hover:border-brand-red/40 transition-all duration-500 shadow-xl group-hover:shadow-brand-red/10">
                    {/* Inner Orbit with Blue Stroke */}
                    <div className="w-[140px] h-[140px] rounded-full bg-black/60 flex items-center justify-center border-4 border-brand-blue shadow-inner group-hover:border-brand-red transition-colors duration-500">
                      {/* Icon */}
                      <div className="transition-transform duration-500 group-hover:scale-110">
                        {item.icon}
                      </div>
                    </div>
                  </div>

                  {/* Step Connector Line (Mobile / Tablet only) */}
                  {index < steps.length - 1 && (
                    <div className="lg:hidden absolute left-1/2 -translate-x-1/2 bottom-[-48px] w-0.5 h-12 bg-brand-blue/30" />
                  )}
                </div>

                {/* Badge & Text details */}
                <Badge variant="red" className="mb-4">
                  {item.step}
                </Badge>
                <h3 className="font-orbitron font-bold text-lg text-white mb-2 tracking-widest uppercase">
                  {item.title}
                </h3>
                <p className="font-roboto text-sm text-white/50 px-4 leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
};
