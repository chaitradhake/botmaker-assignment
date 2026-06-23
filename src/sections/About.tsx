import React from 'react';

export const About: React.FC = () => {
  const pillars = [
    {
      num: '1.',
      title: 'STRUCTURED EVENTS',
      description: 'From one-off local qualifiers to a year-round national competitive sports season.',
    },
    {
      num: '2.',
      title: 'DIGITAL IDENTITY',
      description: 'Your professional robotics legacy, tracked, logged, and verified on our digital leaderboards.',
    },
    {
      num: '3.',
      title: 'NATIONAL RANKING',
      description: 'Benchmark your mechanical, electrical, and coding skills against the best engineers in India.',
    },
    {
      num: '4.',
      title: 'CAREER PATHWAY',
      description: 'Bridge the gap between arena victories and top-tier tech/hardware industry placements.',
    },
  ];

  return (
    <section id="programs" className="relative py-24 bg-bg-dark border-b border-white/5">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Grid: Heading & Pillars */}
          <div className="lg:col-span-8">
            {/* Title */}
            <div className="mb-12">
              <h2 className="font-orbitron font-extrabold text-3xl sm:text-4xl md:text-5xl text-white tracking-widest text-glow uppercase">
                WHAT IS BOTLEAGUE?
              </h2>
              <div className="h-1 w-24 bg-brand-red mt-4 rounded-full" />
            </div>

            {/* Pillars Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 sm:gap-10">
              {pillars.map((item) => (
                <div key={item.num} className="flex flex-col text-left group">
                  <span className="font-orbitron font-extrabold text-4xl text-brand-red mb-3 tracking-widest group-hover:scale-105 transition-transform duration-300">
                    {item.num}
                  </span>
                  <h3 className="font-orbitron font-bold text-lg text-white mb-2 tracking-widest uppercase">
                    {item.title}
                  </h3>
                  <p className="font-roboto text-sm text-white/50 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Visual Enhancer Image */}
          <div className="lg:col-span-4 flex justify-center">
            <div className="relative group max-w-sm sm:max-w-md w-full">
              {/* Outer glowing border */}
              <div className="absolute inset-0 bg-gradient-to-r from-brand-red to-brand-blue/30 rounded-2xl blur-xl opacity-20 group-hover:opacity-30 transition-opacity duration-500" />
              
              <div className="relative bg-bg-card border border-white/10 p-4 rounded-2xl overflow-hidden shadow-2xl">
                <img
                  src="/images/about.png"
                  alt="Robotics Arena Athlete Visual"
                  className="w-full h-auto object-cover rounded-xl transition-transform duration-500 group-hover:scale-[1.02]"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.src = 'https://placehold.co/375x386/1a1919/ff4c4c?text=BOTLEAGUE+VISUAL';
                  }}
                />
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
