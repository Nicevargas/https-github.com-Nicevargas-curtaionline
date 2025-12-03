import React from 'react';
import { Film, Home, Search, MessageSquare, Aperture, Video } from 'lucide-react';
import { ActiveView } from '../App';

interface HeaderProps {
  activeView: ActiveView;
  setActiveView: (view: ActiveView) => void;
}

const Header: React.FC<HeaderProps> = ({ activeView, setActiveView }) => {
  const navItems = [
    { id: ActiveView.HOME, label: 'Home', icon: Home },
    { id: ActiveView.ANALYZER, label: 'Analyzer', icon: Aperture },
    { id: ActiveView.DISCOVERY, label: 'Discover', icon: Search },
    { id: ActiveView.CHAT, label: 'CineChat', icon: MessageSquare },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b border-zinc-800 bg-zinc-950/80 backdrop-blur-xl">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <div 
          className="flex items-center gap-2 cursor-pointer hover:opacity-80 transition-opacity"
          onClick={() => setActiveView(ActiveView.HOME)}
        >
          <div className="bg-gradient-to-br from-rose-500 to-orange-500 p-2 rounded-lg text-white">
            <Video size={20} />
          </div>
          <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-rose-500 to-orange-500">
            CurtaOnline
          </span>
        </div>

        <nav className="hidden md:flex items-center gap-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeView === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveView(item.id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all duration-200
                  ${isActive 
                    ? 'bg-zinc-800 text-rose-400 shadow-sm border border-zinc-700' 
                    : 'text-zinc-400 hover:text-zinc-100 hover:bg-zinc-900'
                  }`}
              >
                <Icon size={16} />
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Mobile Navigation Placeholder (Simple) */}
        <div className="md:hidden flex gap-4">
           {navItems.map((item) => (
             <button 
               key={item.id}
               onClick={() => setActiveView(item.id)}
               className={`${activeView === item.id ? 'text-rose-500' : 'text-zinc-400'}`}
             >
               <item.icon size={20} />
             </button>
           ))}
        </div>
      </div>
    </header>
  );
};

export default Header;