import React, { useState } from 'react';
import { Badge } from '../components/Badge';
import { Button } from '../components/Button';
import { useToast } from '../components/Toast';
import { Calendar, MapPin, Award, ChevronRight, Zap } from 'lucide-react';

export const Competitions: React.FC = () => {
  const { showToast } = useToast();
  const [activeMobileTab, setActiveMobileTab] = useState<'live' | 'upcoming' | 'past'>('live');

  const handleRegister = (eventName: string) => {
    showToast(`Registration for ${eventName} requires a backend and is unavailable in this demo.`, 'info');
  };

  const handleDetailsClick = (itemName: string) => {
    showToast(`Details for ${itemName} is not implemented in this demo.`, 'info');
  };

  return (
    <section id="events" className="relative py-24 bg-bg-dark border-b border-white/5">
      {/* Decorative Ellipse Backgrounds matching Figma */}
      <div className="absolute right-0 top-1/4 w-[500px] h-[500px] bg-brand-red/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute left-0 bottom-1/4 w-[400px] h-[400px] bg-brand-red/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="mb-12">
          <h2 className="font-orbitron font-extrabold text-3xl sm:text-4xl md:text-5xl text-white tracking-widest text-glow uppercase">
            COMPETITIONS & EVENTS
          </h2>
          <div className="h-1 w-24 bg-brand-red mt-4 rounded-full" />
        </div>

        {/* Mobile Filter Tabs (Visible only on mobile/tablet to toggle view) */}
        <div className="flex md:hidden border-b border-white/10 mb-8 font-orbitron">
          <button
            onClick={() => setActiveMobileTab('live')}
            className={`flex-1 py-3 text-center text-sm font-semibold tracking-wider transition-colors cursor-pointer ${
              activeMobileTab === 'live' ? 'text-brand-red border-b-2 border-brand-red' : 'text-white/60'
            }`}
          >
            LIVE NOW
          </button>
          <button
            onClick={() => setActiveMobileTab('upcoming')}
            className={`flex-1 py-3 text-center text-sm font-semibold tracking-wider transition-colors cursor-pointer ${
              activeMobileTab === 'upcoming' ? 'text-brand-red border-b-2 border-brand-red' : 'text-white/60'
            }`}
          >
            UPCOMING
          </button>
          <button
            onClick={() => setActiveMobileTab('past')}
            className={`flex-1 py-3 text-center text-sm font-semibold tracking-wider transition-colors cursor-pointer ${
              activeMobileTab === 'past' ? 'text-brand-red border-b-2 border-brand-red' : 'text-white/60'
            }`}
          >
            PAST RESULTS
          </button>
        </div>

        {/* Competitions Grid: Desktop shows 3 columns, Mobile toggles based on active tab */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          
          {/* COLUMN 1: LIVE NOW */}
          <div className={`flex flex-col ${activeMobileTab === 'live' ? 'block' : 'hidden md:flex'}`}>
            <h3 className="hidden md:block font-orbitron font-bold text-lg tracking-widest text-brand-red mb-6 uppercase">
              LIVE NOW
            </h3>
            <div className="bg-bg-card border border-white/10 hover:border-brand-red/30 rounded-xl p-6 flex-1 flex flex-col justify-between transition-all duration-300 shadow-xl relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-brand-red/5 rounded-bl-full pointer-events-none group-hover:bg-brand-red/10 transition-colors" />
              
              <div>
                {/* Card Header */}
                <div className="flex justify-between items-center mb-6">
                  <div className="flex flex-col">
                    <span className="font-orbitron font-bold text-xl text-white tracking-wide">
                      Bengaluru Regionals
                    </span>
                    <span className="text-white/40 text-xs font-roboto mt-1">
                      Arena Bracket: Pro League Match
                    </span>
                  </div>
                  <Badge variant="red" className="animate-pulse">Ongoing</Badge>
                </div>

                {/* Brackets Visualization (Figma SVG nodes replica) */}
                <div className="my-8 bg-black/40 border border-white/5 rounded-lg p-4 h-64 flex flex-col justify-between relative">
                  <div className="text-[10px] font-orbitron text-white/30 tracking-widest absolute top-2 left-3 uppercase">
                    Tournament Bracket
                  </div>
                  
                  {/* Bracket Teams Stems */}
                  <div className="flex flex-col justify-between h-full py-4 text-xs font-roboto">
                    {/* Semi Final Match 1 */}
                    <div className="flex items-center gap-2">
                      <div className="flex flex-col gap-1 w-28">
                        <div className="bg-white/5 border border-white/10 px-2 py-1 rounded text-white/80 font-medium truncate">
                          Team Alpha
                        </div>
                        <div className="bg-white/5 border border-white/10 px-2 py-1 rounded text-white/80 font-medium truncate">
                          Team Beta
                        </div>
                      </div>
                      <div className="w-6 h-4 border-t-2 border-r-2 border-brand-red/50 relative">
                        <div className="absolute right-[-4px] top-[14px] w-2 h-2 rounded-full bg-brand-red"></div>
                      </div>
                    </div>

                    {/* Semi Final Match 2 */}
                    <div className="flex items-center gap-2">
                      <div className="flex flex-col gap-1 w-28">
                        <div className="bg-white/5 border border-white/10 px-2 py-1 rounded text-white/80 font-medium truncate">
                          Team Gamma
                        </div>
                        <div className="bg-white/5 border border-white/10 px-2 py-1 rounded text-white/80 font-medium truncate">
                          Team Delta
                        </div>
                      </div>
                      <div className="w-6 h-4 border-b-2 border-r-2 border-brand-red/50 relative">
                        <div className="absolute right-[-4px] bottom-[14px] w-2 h-2 rounded-full bg-brand-red"></div>
                      </div>
                    </div>
                  </div>

                  {/* Finals connector lines and Finalist box */}
                  <div className="absolute right-8 top-1/2 -translate-y-1/2 flex items-center gap-2">
                    <div className="w-6 h-0.5 bg-brand-red"></div>
                    <div className="flex flex-col gap-1 w-28">
                      <div className="text-[9px] font-orbitron text-brand-red tracking-widest text-center uppercase font-bold">
                        Grand Finals
                      </div>
                      <div className="bg-brand-red/10 border border-brand-red/40 px-2 py-2 rounded text-brand-red font-orbitron font-bold text-center animate-pulse">
                        MATCH LIVE
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <Button 
                variant="primary" 
                fullWidth 
                className="mt-4"
                onClick={() => handleDetailsClick('Bengaluru Regionals Live Stream')}
              >
                TUNE IN LIVE <Zap size={14} className="ml-2 fill-white" />
              </Button>
            </div>
          </div>

          {/* COLUMN 2: UPCOMING EVENTS */}
          <div className={`flex flex-col ${activeMobileTab === 'upcoming' ? 'block' : 'hidden md:flex'}`}>
            <h3 className="hidden md:block font-orbitron font-bold text-lg tracking-widest text-white mb-6 uppercase">
              UPCOMING
            </h3>
            
            <div className="flex flex-col gap-6 flex-1 justify-between">
              {/* Upcoming Event 1: Mumbai */}
              <div className="bg-bg-card border border-white/10 hover:border-brand-red/30 rounded-xl p-6 transition-all duration-300 flex flex-col justify-between h-[230px] group shadow-xl relative overflow-hidden">
                <div className="absolute top-0 right-0 w-24 h-24 bg-white/5 rounded-bl-full pointer-events-none group-hover:bg-white/10 transition-colors" />
                <div>
                  <h4 className="font-orbitron font-bold text-xl text-white mb-4">
                    Event in Mumbai
                  </h4>
                  <div className="grid grid-cols-3 gap-2 text-xs font-roboto text-white/90">
                    <div className="flex flex-col">
                      <span className="text-white/40 mb-1 flex items-center gap-1">
                        <Calendar size={12} /> Date
                      </span>
                      <span className="font-semibold">11/11/2025</span>
                    </div>
                    <div className="flex flex-col">
                      <span className="text-white/40 mb-1 flex items-center gap-1">
                        <MapPin size={12} /> Location
                      </span>
                      <span className="font-semibold">BKC Exhibit</span>
                    </div>
                    <div className="flex flex-col">
                      <span className="text-white/40 mb-1 flex items-center gap-1">
                        <Award size={12} /> Category
                      </span>
                      <span className="font-semibold">Combat / Race</span>
                    </div>
                  </div>
                </div>
                <Button 
                  variant="primary" 
                  size="sm"
                  className="mt-4 w-full"
                  onClick={() => handleRegister('Mumbai Event')}
                >
                  REGISTER NOW
                </Button>
              </div>

              {/* Upcoming Event 2: Delhi */}
              <div className="bg-bg-card border border-white/10 hover:border-brand-red/30 rounded-xl p-6 transition-all duration-300 flex flex-col justify-between h-[230px] group shadow-xl relative overflow-hidden">
                <div className="absolute top-0 right-0 w-24 h-24 bg-white/5 rounded-bl-full pointer-events-none group-hover:bg-white/10 transition-colors" />
                <div>
                  <h4 className="font-orbitron font-bold text-xl text-white mb-4">
                    Event in Delhi
                  </h4>
                  <div className="grid grid-cols-3 gap-2 text-xs font-roboto text-white/90">
                    <div className="flex flex-col">
                      <span className="text-white/40 mb-1 flex items-center gap-1">
                        <Calendar size={12} /> Date
                      </span>
                      <span className="font-semibold">18/12/2025</span>
                    </div>
                    <div className="flex flex-col">
                      <span className="text-white/40 mb-1 flex items-center gap-1">
                        <MapPin size={12} /> Location
                      </span>
                      <span className="font-semibold">Pragati Arena</span>
                    </div>
                    <div className="flex flex-col">
                      <span className="text-white/40 mb-1 flex items-center gap-1">
                        <Award size={12} /> Category
                      </span>
                      <span className="font-semibold">Autonomous</span>
                    </div>
                  </div>
                </div>
                <Button 
                  variant="primary" 
                  size="sm"
                  className="mt-4 w-full"
                  onClick={() => handleRegister('Delhi Event')}
                >
                  REGISTER NOW
                </Button>
              </div>
            </div>
          </div>

          {/* COLUMN 3: PAST RESULTS */}
          <div className={`flex flex-col ${activeMobileTab === 'past' ? 'block' : 'hidden md:flex'}`}>
            <h3 className="hidden md:block font-orbitron font-bold text-lg tracking-widest text-white mb-6 uppercase">
              PAST RESULTS
            </h3>
            <div className="bg-bg-card border border-white/10 hover:border-brand-red/30 rounded-xl p-6 flex-1 flex flex-col justify-between transition-all duration-300 shadow-xl">
              <div className="flex flex-col h-full justify-between">
                
                {/* Past Result 1 */}
                <div 
                  className="flex items-center justify-between py-4 border-b border-white/5 hover:bg-white/5 px-2 rounded-lg transition-colors cursor-pointer group"
                  onClick={() => handleDetailsClick('Bengaluru Regionals (May 2026)')}
                >
                  <div className="flex flex-col">
                    <span className="font-orbitron font-bold text-base text-white tracking-wide">
                      Bengaluru Regionals
                    </span>
                    <span className="text-white/40 text-xs font-roboto mt-1">
                      May 2026 • Champion: Team X-Bots
                    </span>
                  </div>
                  <ChevronRight size={18} className="text-white/40 group-hover:text-brand-red group-hover:translate-x-1 transition-all" />
                </div>

                {/* Past Result 2 */}
                <div 
                  className="flex items-center justify-between py-4 border-b border-white/5 hover:bg-white/5 px-2 rounded-lg transition-colors cursor-pointer group"
                  onClick={() => handleDetailsClick('Pune Showdown (March 2026)')}
                >
                  <div className="flex flex-col">
                    <span className="font-orbitron font-bold text-base text-white tracking-wide">
                      Pune Showdown
                    </span>
                    <span className="text-white/40 text-xs font-roboto mt-1">
                      March 2026 • Champion: Cyber-Knights
                    </span>
                  </div>
                  <ChevronRight size={18} className="text-white/40 group-hover:text-brand-red group-hover:translate-x-1 transition-all" />
                </div>

                {/* Past Result 3 */}
                <div 
                  className="flex items-center justify-between py-4 border-b border-white/5 hover:bg-white/5 px-2 rounded-lg transition-colors cursor-pointer group"
                  onClick={() => handleDetailsClick('Kolkata Qualifiers (Jan 2026)')}
                >
                  <div className="flex flex-col">
                    <span className="font-orbitron font-bold text-base text-white tracking-wide">
                      Kolkata Qualifiers
                    </span>
                    <span className="text-white/40 text-xs font-roboto mt-1">
                      January 2026 • Champion: Team Dynamo
                    </span>
                  </div>
                  <ChevronRight size={18} className="text-white/40 group-hover:text-brand-red group-hover:translate-x-1 transition-all" />
                </div>

                {/* Past Result 4 */}
                <div 
                  className="flex items-center justify-between py-4 hover:bg-white/5 px-2 rounded-lg transition-colors cursor-pointer group"
                  onClick={() => handleDetailsClick('National Finals 2025')}
                >
                  <div className="flex flex-col">
                    <span className="font-orbitron font-bold text-base text-white tracking-wide">
                      National Finals 2025
                    </span>
                    <span className="text-white/40 text-xs font-roboto mt-1">
                      Nov 2025 • Champion: Team Robo-Lordz
                    </span>
                  </div>
                  <ChevronRight size={18} className="text-white/40 group-hover:text-brand-red group-hover:translate-x-1 transition-all" />
                </div>

              </div>

              <Button 
                variant="outline" 
                fullWidth 
                className="mt-6"
                onClick={() => handleDetailsClick('Archived Results Directory')}
              >
                VIEW ARCHIVE
              </Button>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
