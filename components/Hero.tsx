import React from 'react';
import { ArrowRight, Play, Upload, MessageCircle, Search } from 'lucide-react';
import { ActiveView } from '../App';

interface HeroProps {
  onNavigate: (view: ActiveView) => void;
}

const Hero: React.FC<HeroProps> = ({ onNavigate }) => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] text-center space-y-12 animate-fade-in">
      
      <div className="space-y-6 max-w-3xl">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-500/10 border border-rose-500/20 text-rose-400 text-sm font-medium">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-rose-500"></span>
          </span>
          Powered by Gemini 2.5
        </div>
        
        <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-white">
          The Future of <br />
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-rose-500 via-orange-500 to-yellow-500">
            Short Film
          </span> Discovery
        </h1>
        
        <p className="text-xl text-zinc-400 max-w-2xl mx-auto leading-relaxed">
          CurtaOnline uses advanced AI to help you analyze film frames, discover hidden gems, and discuss cinematography with a virtual expert.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
          <button
            onClick={() => onNavigate(ActiveView.DISCOVERY)}
            className="group relative px-8 py-4 bg-white text-black rounded-full font-bold text-lg hover:bg-zinc-200 transition-all active:scale-95 flex items-center gap-2"
          >
            Start Discovering
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
          
          <button
            onClick={() => onNavigate(ActiveView.ANALYZER)}
            className="px-8 py-4 bg-zinc-900 border border-zinc-800 text-white rounded-full font-bold text-lg hover:bg-zinc-800 transition-all active:scale-95 hover:border-zinc-700"
          >
            Analyze Frame
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-5xl mt-12">
        <FeatureCard 
          icon={<Upload className="w-6 h-6 text-rose-400" />}
          title="Visual Analysis"
          description="Upload a poster or still frame. Let AI deconstruct the composition, lighting, and mood."
          onClick={() => onNavigate(ActiveView.ANALYZER)}
        />
        <FeatureCard 
          icon={<Search className="w-6 h-6 text-orange-400" />}
          title="Smart Discovery"
          description="Find shorts based on abstract concepts like 'melancholy rain' or 'cyberpunk noir'."
          onClick={() => onNavigate(ActiveView.DISCOVERY)}
        />
        <FeatureCard 
          icon={<MessageCircle className="w-6 h-6 text-yellow-400" />}
          title="CineChat"
          description="Deep dive discussions about directors, techniques, and film history with our AI."
          onClick={() => onNavigate(ActiveView.CHAT)}
        />
      </div>
    </div>
  );
};

const FeatureCard = ({ icon, title, description, onClick }: { icon: React.ReactNode, title: string, description: string, onClick: () => void }) => (
  <div 
    onClick={onClick}
    className="group p-6 rounded-2xl bg-zinc-900/50 border border-zinc-800 hover:border-zinc-700 hover:bg-zinc-900 transition-all cursor-pointer text-left"
  >
    <div className="mb-4 p-3 bg-zinc-950 rounded-xl w-fit group-hover:scale-110 transition-transform">
      {icon}
    </div>
    <h3 className="text-xl font-semibold mb-2 text-zinc-100">{title}</h3>
    <p className="text-zinc-400 leading-relaxed">{description}</p>
  </div>
);

export default Hero;