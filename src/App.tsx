import React from 'react';
import { ToastProvider } from './components/Toast';
import { Header } from './components/Header';
import { Hero } from './sections/Hero';
import { Competitions } from './sections/Competitions';
import { UserJourney } from './sections/UserJourney';
import { About } from './sections/About';
import { Categories } from './sections/Categories';
import { Sports } from './sections/Sports';
import { Ecosystem } from './sections/Ecosystem';
import { JoinEcosystem } from './sections/JoinEcosystem';
import { Footer } from './components/Footer';

const App: React.FC = () => {
  return (
    <ToastProvider>
      <div className="min-h-screen bg-bg-dark text-white font-roboto selection:bg-brand-red selection:text-white flex flex-col">
        {/* Sticky Header */}
        <Header />
        
        {/* Main Content Layout */}
        <main className="flex-grow">
          {/* Hero Section */}
          <Hero />
          
          {/* Competitions & Events */}
          <Competitions />
          
          {/* User Journey Section */}
          <UserJourney />
          
          {/* About Section */}
          <About />
          
          {/* Categories Section */}
          <Categories />
          
          {/* Sports Disciplines Grid */}
          <Sports />
          
          {/* Ecosystem Advantages Checklist */}
          <Ecosystem />
          
          {/* Sign Up Form Columns */}
          <JoinEcosystem />
        </main>
        
        {/* Footer & Sponsors */}
        <Footer />
      </div>
    </ToastProvider>
  );
};

export default App;
