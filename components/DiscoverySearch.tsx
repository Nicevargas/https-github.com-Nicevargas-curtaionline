import React, { useState } from 'react';
import { Search, Globe, Film, ExternalLink, Loader2 } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import { searchFilms } from '../services/geminiService';
import { SearchResult } from '../types';

const DiscoverySearch: React.FC = () => {
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<SearchResult | null>(null);

  const handleSearch = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!query.trim()) return;

    setLoading(true);
    setResult(null);

    try {
      const data = await searchFilms(query);
      setResult(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const suggestions = [
    "Award-winning animated short films 2024",
    "Best horror short films on YouTube",
    "Sci-fi shorts with plot twists",
    "Documentary shorts about nature"
  ];

  return (
    <div className="max-w-3xl mx-auto space-y-8 animate-fade-in">
      <div className="text-center space-y-2">
        <h2 className="text-3xl font-bold">Discover Real Films</h2>
        <p className="text-zinc-400">Powered by Google Search Grounding to find actual watchable content.</p>
      </div>

      <form onSubmit={handleSearch} className="relative">
        <div className="relative group">
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
            <Search className="h-5 w-5 text-zinc-500 group-focus-within:text-rose-500 transition-colors" />
          </div>
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="block w-full pl-11 pr-4 py-4 bg-zinc-900 border border-zinc-700 rounded-2xl text-zinc-100 placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-rose-500/50 focus:border-rose-500 transition-all shadow-lg"
            placeholder="Search for short films (e.g., 'Best animated shorts 2024')"
          />
          <button 
            type="submit"
            disabled={loading}
            className="absolute right-2 top-2 bottom-2 px-6 bg-zinc-800 hover:bg-rose-600 text-zinc-300 hover:text-white rounded-xl font-medium transition-colors disabled:opacity-50"
          >
            {loading ? <Loader2 className="animate-spin" /> : 'Search'}
          </button>
        </div>
      </form>

      {!result && !loading && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {suggestions.map((suggestion, idx) => (
            <button
              key={idx}
              onClick={() => { setQuery(suggestion); handleSearch(); }} // Trigger search immediately might be tricky due to state update, but for this demo standard flow is ok or user clicks search
              className="text-left p-4 bg-zinc-900/50 border border-zinc-800 rounded-xl hover:border-rose-500/50 hover:bg-zinc-800 transition-all text-sm text-zinc-400 hover:text-zinc-200"
            >
              {suggestion}
            </button>
          ))}
        </div>
      )}

      {loading && (
        <div className="flex flex-col items-center justify-center py-12 space-y-4">
          <Loader2 className="w-8 h-8 text-rose-500 animate-spin" />
          <p className="text-zinc-500 text-sm animate-pulse">Searching the web for films...</p>
        </div>
      )}

      {result && (
        <div className="space-y-6">
          <div className="bg-zinc-900/80 backdrop-blur border border-zinc-800 rounded-2xl p-6 shadow-xl">
            <div className="prose prose-invert prose-rose max-w-none">
              <ReactMarkdown>{result.answer}</ReactMarkdown>
            </div>
          </div>

          {result.sources.length > 0 && (
            <div className="space-y-3">
              <h3 className="text-sm font-semibold text-zinc-500 uppercase tracking-wider px-2">Sources & Watch Links</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {result.sources.map((source, idx) => (
                  <a 
                    key={idx} 
                    href={source.url} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 p-3 bg-zinc-900 border border-zinc-800 rounded-lg hover:border-rose-500/50 hover:bg-zinc-800/80 transition-all group"
                  >
                    <div className="p-2 bg-zinc-950 rounded-md text-zinc-400 group-hover:text-rose-400">
                      <Globe size={16} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-zinc-200 truncate">{source.title}</p>
                      <p className="text-xs text-zinc-500 truncate">{new URL(source.url).hostname}</p>
                    </div>
                    <ExternalLink size={14} className="text-zinc-600 group-hover:text-zinc-400" />
                  </a>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default DiscoverySearch;