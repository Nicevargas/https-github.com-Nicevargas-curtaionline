import React, { useState } from 'react';
import { Film, Search, MessageSquare, Aperture } from 'lucide-react';
import Header from './components/Header';
import Hero from './components/Hero';
import FilmAnalyzer from './components/FilmAnalyzer';
import CineChat from './components/CineChat';
import DiscoverySearch from './components/DiscoverySearch';
import Footer from './components/Footer';

export enum ActiveView {
  HOME = 'HOME',
  ANALYZER = 'ANALYZER',
  CHAT = 'CHAT',
  DISCOVERY = 'DISCOVERY'
}

const App: React.FC = () => {
  const [activeView, setActiveView] = useState<ActiveView>(ActiveView.HOME);

  const renderView = () => {
    switch (activeView) {
      case ActiveView.HOME:
        return <Hero onNavigate={setActiveView} />;
      case ActiveView.ANALYZER:
        return <FilmAnalyzer />;
      case ActiveView.CHAT:
        return <CineChat />;
      case ActiveView.DISCOVERY:
        return <DiscoverySearch />;
      default:
        return <Hero onNavigate={setActiveView} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-zinc-950 text-zinc-100 selection:bg-rose-500 selection:text-white">
      <Header activeView={activeView} setActiveView={setActiveView} />
      
      <main className="flex-grow container mx-auto px-4 py-8 max-w-6xl">
        <div className="transition-all duration-300 ease-in-out">
          {renderView()}
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default App;