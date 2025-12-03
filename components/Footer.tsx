import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="border-t border-zinc-800 bg-zinc-950 py-8 mt-12">
      <div className="container mx-auto px-4 text-center text-zinc-500 text-sm">
        <p>&copy; {new Date().getFullYear()} CurtaOnline AI. All rights reserved.</p>
        <p className="mt-2">
          Made with <span className="text-rose-500">♥</span> and Google Gemini.
        </p>
      </div>
    </footer>
  );
};

export default Footer;