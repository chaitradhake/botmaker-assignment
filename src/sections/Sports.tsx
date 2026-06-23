import React from 'react';
import { useToast } from '../components/Toast';

export const Sports: React.FC = () => {
  const { showToast } = useToast();

  const handleDisciplineClick = (disciplineName: string) => {
    showToast(`Discipline guidelines for ${disciplineName} are not implemented in this demo.`, 'info');
  };

  const disciplines = [
    {
      name: 'Robo Race',
      image: '/images/robo_race.png',
    },
    {
      name: 'Line Follower',
      image: '/images/line_follower.png',
    },
    {
      name: 'RC Racing',
      image: '/images/rc_racing.png',
    },
    {
      name: 'FPV Drone Racing & Aeromodelling',
      image: '/images/fpv_drone.png',
    },
    {
      name: 'Robo Hockey',
      image: '/images/robo_hockey.png',
    },
    {
      name: 'Robo War',
      image: '/images/robo_war.png',
    },
  ];

  return (
    <section className="relative py-24 bg-bg-dark overflow-hidden border-b border-white/5">
      {/* Decorative Blur Backgrounds */}
      <div className="absolute left-[-200px] top-1/4 w-[600px] h-[600px] bg-brand-red/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Header Block */}
        <div className="mb-16">
          <span className="font-orbitron font-bold text-xs sm:text-sm tracking-widest text-brand-red uppercase">
            SPORTS
          </span>
          <h2 className="font-orbitron font-extrabold text-3xl sm:text-4xl md:text-5xl text-white tracking-widest mt-3 uppercase text-glow">
            COMPETITION DISCIPLINES
          </h2>
          <div className="h-1 w-24 bg-brand-red mt-4 rounded-full" />
        </div>

        {/* Disciplines Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 relative z-20">
          {disciplines.map((item) => (
            <div
              key={item.name}
              onClick={() => handleDisciplineClick(item.name)}
              className="bg-white/[0.03] border border-white/10 hover:border-brand-red/40 rounded-2xl overflow-hidden h-[340px] flex flex-col justify-between group cursor-pointer transition-all duration-300 shadow-2xl relative"
            >
              {/* Card Image Container */}
              <div className="h-[220px] overflow-hidden relative">
                {/* Overlay filter */}
                <div className="absolute inset-0 bg-black/30 group-hover:bg-black/10 transition-colors duration-300 z-10" />
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.src = 'https://placehold.co/300x236/1e1e1e/ff4c4c?text=' + encodeURIComponent(item.name);
                  }}
                />
              </div>

              {/* Title Section */}
              <div className="p-6 bg-bg-card flex-1 flex items-center justify-between border-t border-white/5">
                <h3 className="font-orbitron font-bold text-lg text-white group-hover:text-brand-red transition-colors tracking-wide uppercase line-clamp-2">
                  {item.name}
                </h3>
                <span className="text-brand-red font-orbitron font-extrabold text-lg opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all duration-300">
                  &rarr;
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Character Visual Overlay (mimicking Figma positioning) */}
        {/* We place it as a floating graphic on desktop sizes that overlays nicely on the side */}
        <div className="hidden xl:block absolute right-0 bottom-[-50px] z-10 w-[300px] opacity-20 pointer-events-none hover:opacity-40 transition-opacity duration-500">
          <img
            src="/images/character.png"
            alt="Robotics Athlete Character Graphic"
            className="w-full h-auto object-contain"
            onError={(e) => {
              const target = e.target as HTMLImageElement;
              target.style.display = 'none';
            }}
          />
        </div>

      </div>
    </section>
  );
};
