import React from 'react';
import { Heart } from 'lucide-react';
import { useToast } from './Toast';

interface IconProps {
  size?: number;
  className?: string;
}

const YoutubeIcon: React.FC<IconProps> = ({ size = 18, className = '' }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" /><path d="m10 15 5-3-5-3z" /></svg>
);

const TwitterIcon: React.FC<IconProps> = ({ size = 18, className = '' }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" /></svg>
);

const LinkedinIcon: React.FC<IconProps> = ({ size = 18, className = '' }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" /><rect width="4" height="12" x="2" y="9" /><circle cx="4" cy="4" r="2" /></svg>
);

const GithubIcon: React.FC<IconProps> = ({ size = 18, className = '' }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" /><path d="M9 18c-4.51 2-5-2-7-2" /></svg>
);


export const Footer: React.FC = () => {
  const { showToast } = useToast();

  const handleLinkClick = (e: React.MouseEvent, label: string) => {
    e.preventDefault();
    if (label.toLowerCase() === 'events' || label.toLowerCase() === 'programs' || label.toLowerCase() === 'community' || label.toLowerCase() === 'ranks') {
      const element = document.getElementById(label.toLowerCase());
      if (element) {
        const headerOffset = 80;
        const elementPosition = element.getBoundingClientRect().top + window.scrollY;
        const offsetPosition = elementPosition - headerOffset;
        window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
        return;
      }
    }
    showToast(`${label} page is not implemented in this demo.`, 'info');
  };

  const sponsors = [
    { name: 'NIT DELHI', logo: '/images/sponsor1.png' },
    { name: 'IIT BOMBAY', logo: '/images/sponsor2.png' },
    { name: 'NIT SILCHAR', logo: '/images/sponsor3.png' },
    { name: 'INDIAN BIT', logo: '/images/sponsor4.png' },
    { name: 'ROBO COMPANY', logo: '/images/sponsor5.png' },
    { name: 'ROBO CO GLOBAL', logo: '/images/sponsor6.png' },
  ];

  return (
    <footer className="bg-black pt-20 pb-8 border-t border-white/5 relative z-10">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* SPONSORS PANEL */}
        <div className="mb-20">
          <h3 className="font-orbitron font-bold text-lg text-white mb-10 tracking-widest text-left uppercase text-glow">
            SPONSORS & PARTNERS
          </h3>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 items-center justify-items-center">
            {sponsors.map((sponsor) => (
              <div
                key={sponsor.name}
                className="flex flex-col items-center gap-3 group cursor-pointer"
                onClick={(e) => handleLinkClick(e, sponsor.name)}
              >
                <div className="w-24 h-24 rounded-full bg-white/5 p-4 flex items-center justify-center border border-white/10 group-hover:border-brand-red/30 transition-all duration-300">
                  <img
                    src={sponsor.logo}
                    alt={sponsor.name}
                    className="max-w-full max-h-full object-contain opacity-60 group-hover:opacity-100 transition-opacity duration-300"
                    onError={(e) => {
                      const target = e.target as HTMLImageElement;
                      target.src = 'https://placehold.co/100x100/1e1e1e/ffffff?text=' + encodeURIComponent(sponsor.name.split(' ')[0]);
                    }}
                  />
                </div>
                <span className="font-orbitron text-xs font-semibold text-white/40 group-hover:text-white/80 transition-colors tracking-widest uppercase">
                  {sponsor.name}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Divider Line */}
        <div className="h-[1px] w-full bg-white/10 mb-12" />

        {/* BOTTOM LINKS & SOCIALS */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 mb-12">
          
          {/* Brand Info */}
          <div className="md:col-span-6 text-left">
            <img src="/images/logo.png" alt="BotLeague Logo" className="h-10 w-auto mb-4 object-contain" />
            <p className="font-roboto text-sm text-white/40 max-w-sm leading-relaxed">
              India's premier sports league for competitive robotics. Empowering engineers, building legacy, and setting national ranks.
            </p>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3 text-left">
            <h4 className="font-orbitron text-sm font-bold text-white tracking-widest uppercase mb-4">
              QUICK LINKS
            </h4>
            <ul className="flex flex-col gap-2 font-roboto text-sm text-white/50">
              <li>
                <a href="#hero" onClick={(e) => handleLinkClick(e, 'home')} className="hover:text-brand-red transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="#events" onClick={(e) => handleLinkClick(e, 'events')} className="hover:text-brand-red transition-colors">
                  Events
                </a>
              </li>
              <li>
                <a href="#journey" onClick={(e) => handleLinkClick(e, 'programs')} className="hover:text-brand-red transition-colors">
                  Programs
                </a>
              </li>
              <li>
                <a href="#community" onClick={(e) => handleLinkClick(e, 'community')} className="hover:text-brand-red transition-colors">
                  Community
                </a>
              </li>
              <li>
                <a href="#ranks" onClick={(e) => handleLinkClick(e, 'ranks')} className="hover:text-brand-red transition-colors">
                  Ranks
                </a>
              </li>
            </ul>
          </div>

          {/* Socials */}
          <div className="md:col-span-3 text-left">
            <h4 className="font-orbitron text-sm font-bold text-white tracking-widest uppercase mb-4">
              SOCIAL MEDIA
            </h4>
            <div className="flex gap-4 items-center">
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noreferrer"
                className="w-10 h-10 rounded-full bg-white/5 hover:bg-brand-red flex items-center justify-center border border-white/10 hover:border-brand-red transition-all duration-300 group"
                aria-label="YouTube channel"
              >
                <YoutubeIcon size={18} className="text-white/60 group-hover:text-white transition-colors" />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noreferrer"
                className="w-10 h-10 rounded-full bg-white/5 hover:bg-brand-red flex items-center justify-center border border-white/10 hover:border-brand-red transition-all duration-300 group"
                aria-label="Twitter profile"
              >
                <TwitterIcon size={18} className="text-white/60 group-hover:text-white transition-colors" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                className="w-10 h-10 rounded-full bg-white/5 hover:bg-brand-red flex items-center justify-center border border-white/10 hover:border-brand-red transition-all duration-300 group"
                aria-label="LinkedIn profile"
              >
                <LinkedinIcon size={18} className="text-white/60 group-hover:text-white transition-colors" />
              </a>
              <a
                href="https://github.com"
                target="_blank"
                rel="noreferrer"
                className="w-10 h-10 rounded-full bg-white/5 hover:bg-brand-red flex items-center justify-center border border-white/10 hover:border-brand-red transition-all duration-300 group"
                aria-label="GitHub repository"
              >
                <GithubIcon size={18} className="text-white/60 group-hover:text-white transition-colors" />
              </a>
            </div>
          </div>

        </div>

        {/* Divider Line */}
        <div className="h-[1px] w-full bg-white/5 mb-6" />

        {/* COPYRIGHT & CREDIT */}
        <div className="flex flex-col sm:flex-row items-center justify-between text-xs font-roboto text-white/30 gap-4">
          <span>&copy; {new Date().getFullYear()} BotLeague. All Rights Reserved.</span>
          <span className="flex items-center gap-1.5">
            Made with <Heart size={10} className="fill-brand-red text-brand-red" /> in India for Robotics Athletes.
          </span>
        </div>

      </div>
    </footer>
  );
};
