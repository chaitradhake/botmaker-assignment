import React from 'react';
import { Button } from '../components/Button';
import { useToast } from '../components/Toast';
import { Play } from 'lucide-react';

export const Hero: React.FC = () => {
  const { showToast } = useToast();

  const handleAction = (actionName: string) => {
    showToast(`${actionName} functionality is not implemented in this demo.`, 'info');
  };

  return (
    <section id="hero" className="relative min-h-[90vh] lg:min-h-screen flex items-center pt-24 overflow-hidden bg-black">
      {/* Background Image with responsive sizing and cover object fit */}
      <div className="absolute inset-0 z-0">
        <img
          src="/images/hero.png"
          alt="Robotics Arena Banner"
          className="w-full h-full object-cover object-center opacity-70 lg:opacity-100 lg:object-right"
          onError={(e) => {
            const target = e.target as HTMLImageElement;
            target.src = 'https://placehold.co/1440x900/1a1919/ff4c4c?text=ROBOTICS+ARENA';
          }}
        />
        {/* Responsive Gradient Overlays */}
        {/* Left fade for desktop text readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/85 to-transparent z-10 hidden lg:block" />
        {/* Dark overlay for mobile readability */}
        <div className="absolute inset-0 bg-black/75 z-10 lg:hidden" />
        {/* Bottom fade */}
        <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-bg-dark to-transparent z-10" />
      </div>

      <div className="max-w-7xl mx-auto px-6 w-full z-20 relative grid lg:grid-cols-12 gap-8 items-center py-12">
        {/* Left Content Column */}
        <div className="lg:col-span-8 flex flex-col justify-center text-left">
          {/* Live Stream Banner */}
          <div className="inline-flex items-center gap-3 bg-bg-dark/80 border border-white/10 px-4 py-2 rounded-full self-start mb-8 backdrop-blur-sm animate-pulse-slow">
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-red opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-brand-red"></span>
            </span>
            <span className="font-orbitron font-bold text-xs tracking-widest text-brand-red">LIVE NOW</span>
            <span className="text-white/40">|</span>
            <span className="font-roboto text-sm font-medium text-white/95 truncate max-w-[200px] sm:max-w-xs">
              Episode 14: Bengaluru Regionals
            </span>
            <button 
              onClick={() => handleAction('Watch Live')}
              className="ml-2 font-roboto font-bold text-xs text-brand-red hover:underline flex items-center gap-1 cursor-pointer"
            >
              WATCH LIVE <Play size={10} fill="currentColor" />
            </button>
          </div>

          {/* Headline */}
          <h1 className="font-orbitron font-extrabold text-4xl sm:text-5xl md:text-6xl lg:text-7xl leading-none tracking-wider text-white mb-6 text-glow">
            INDIA’S ULTIMATE<br />
            <span className="text-brand-red">ROBOTICS ARENA</span>
          </h1>

          {/* Subheadline */}
          <p className="font-roboto font-medium text-base sm:text-lg md:text-xl lg:text-2xl text-white/70 max-w-xl mb-10 leading-relaxed">
            Build. Compete. Rank. Join the national ecosystem designed for the next generation of robotics athletes and elite creators.
          </p>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 sm:gap-6">
            <Button 
              variant="primary" 
              size="lg" 
              className="px-8 py-4 text-glow"
              onClick={() => handleAction('Create Account')}
            >
              CREATE ACCOUNT
            </Button>
            <Button 
              variant="outline" 
              size="lg" 
              className="px-8 py-4"
              onClick={() => {
                const element = document.getElementById('events');
                if (element) {
                  element.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }
              }}
            >
              EXPLORE EVENTS
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};
