import React from 'react';
import { Cpu, Lightbulb, Hammer, BrainCircuit, ArrowRight } from 'lucide-react';
import { useToast } from '../components/Toast';

export const Categories: React.FC = () => {
  const { showToast } = useToast();

  const handleLearnMore = (categoryName: string) => {
    showToast(`Learn More about ${categoryName} is not implemented in this demo.`, 'info');
  };

  const categoriesData = [
    {
      name: 'MINI MAKERS',
      description: 'Where Creativity Meets Logic.',
      icon: <Cpu size={48} className="text-white group-hover:text-brand-red transition-colors" />,
      hasHighlight: true, // First card has yellow border outline in Figma
    },
    {
      name: 'JUNIOR INNOVATORS',
      description: 'Engineering & Strategy Fundamentals.',
      icon: <Lightbulb size={48} className="text-white group-hover:text-brand-red transition-colors" />,
      hasHighlight: false,
    },
    {
      name: 'YOUNG ENGINEERS',
      description: 'Advanced Wireless & Autonomous Control.',
      icon: <Hammer size={48} className="text-white group-hover:text-brand-red transition-colors" />,
      hasHighlight: false,
    },
    {
      name: 'ROBO MINDS',
      description: 'Elite Professional Sports & Robotics.',
      icon: <BrainCircuit size={48} className="text-white group-hover:text-brand-red transition-colors" />,
      hasHighlight: false,
    },
  ];

  return (
    <section className="relative py-24 bg-black border-b border-white/5">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Title */}
        <div className="mb-16">
          <h2 className="font-orbitron font-extrabold text-3xl sm:text-4xl md:text-5xl text-white tracking-widest text-glow uppercase">
            CATEGORIES
          </h2>
          <div className="h-1 w-24 bg-brand-red mt-4 rounded-full" />
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {categoriesData.map((item) => (
            <div
              key={item.name}
              className={`bg-white/[0.04] backdrop-blur-md rounded-2xl p-8 flex flex-col justify-between h-[390px] border transition-all duration-500 group relative overflow-hidden shadow-2xl ${
                item.hasHighlight 
                  ? 'border-brand-yellow border-glow-yellow' 
                  : 'border-white/10 hover:border-brand-yellow hover:border-glow-yellow'
              }`}
            >
              {/* Background gradient overlay on hover */}
              <div className="absolute inset-0 bg-gradient-to-b from-transparent to-brand-yellow/[0.02] opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

              {/* Icon Container */}
              <div className="mb-8 p-4 bg-white/5 rounded-xl self-start group-hover:bg-white/10 transition-colors">
                {item.icon}
              </div>

              {/* Text Info */}
              <div>
                <h3 className="font-orbitron font-bold text-xl text-white mb-3 tracking-widest leading-snug group-hover:text-brand-yellow transition-colors">
                  {item.name}
                </h3>
                <p className="font-roboto text-sm text-white/50 leading-relaxed mb-6">
                  {item.description}
                </p>
              </div>

              {/* Learn More CTA */}
              <button
                onClick={() => handleLearnMore(item.name)}
                className="flex items-center gap-2 font-orbitron font-bold text-xs tracking-widest text-brand-red hover:text-brand-yellow transition-colors duration-300 self-start group/btn cursor-pointer"
              >
                LEARN MORE 
                <ArrowRight size={14} className="group-hover/btn:translate-x-1.5 transition-transform" />
              </button>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
