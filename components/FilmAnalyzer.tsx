import React, { useState, useRef } from 'react';
import { Upload, Loader2, Image as ImageIcon, X, Aperture } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import { analyzeFilmImage } from '../services/geminiService';

const FilmAnalyzer: React.FC = () => {
  const [image, setImage] = useState<string | null>(null);
  const [mimeType, setMimeType] = useState<string>('');
  const [analysis, setAnalysis] = useState<string>('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      setError('Please upload a valid image file.');
      return;
    }

    const reader = new FileReader();
    reader.onloadend = () => {
      const base64String = reader.result as string;
      // Extract base64 data part
      const base64Data = base64String.split(',')[1];
      setImage(base64Data);
      setMimeType(file.type);
      setError(null);
      setAnalysis('');
    };
    reader.readAsDataURL(file);
  };

  const handleAnalyze = async () => {
    if (!image || !mimeType) return;

    setLoading(true);
    setError(null);

    try {
      const result = await analyzeFilmImage(
        image, 
        mimeType, 
        "Identify the possible film genre, analyze the lighting and color palette, and describe the mood evoked by this image. If it looks like a specific movie style, mention it."
      );
      setAnalysis(result);
    } catch (err) {
      setError('Failed to analyze the image. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const clearImage = () => {
    setImage(null);
    setMimeType('');
    setAnalysis('');
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-fade-in">
      <div className="text-center space-y-4">
        <h2 className="text-3xl font-bold">Film Frame Analyzer</h2>
        <p className="text-zinc-400">Upload a movie poster or a still frame to get an AI breakdown of its aesthetics.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Upload Section */}
        <div className="space-y-4">
          <div 
            className={`
              relative flex flex-col items-center justify-center w-full h-80 rounded-2xl 
              border-2 border-dashed transition-all overflow-hidden
              ${image ? 'border-zinc-700 bg-zinc-900' : 'border-zinc-700 hover:border-rose-500 hover:bg-zinc-900/50 cursor-pointer'}
            `}
            onClick={() => !image && fileInputRef.current?.click()}
          >
            {image ? (
              <>
                <img 
                  src={`data:${mimeType};base64,${image}`} 
                  alt="Uploaded" 
                  className="w-full h-full object-contain"
                />
                <button 
                  onClick={(e) => { e.stopPropagation(); clearImage(); }}
                  className="absolute top-2 right-2 p-2 bg-black/50 hover:bg-black/70 rounded-full text-white transition-colors"
                >
                  <X size={20} />
                </button>
              </>
            ) : (
              <div className="flex flex-col items-center space-y-3 text-zinc-500">
                <div className="p-4 bg-zinc-800 rounded-full">
                  <ImageIcon size={32} />
                </div>
                <p className="text-sm font-medium">Click to upload frame</p>
                <p className="text-xs">PNG, JPG up to 5MB</p>
              </div>
            )}
            <input 
              type="file" 
              ref={fileInputRef}
              className="hidden" 
              accept="image/*"
              onChange={handleFileChange}
            />
          </div>

          <button
            onClick={handleAnalyze}
            disabled={!image || loading}
            className={`w-full py-3 px-4 rounded-xl font-bold flex items-center justify-center gap-2 transition-all
              ${!image || loading 
                ? 'bg-zinc-800 text-zinc-500 cursor-not-allowed' 
                : 'bg-gradient-to-r from-rose-500 to-orange-500 text-white hover:opacity-90 active:scale-95 shadow-lg shadow-rose-500/20'
              }`}
          >
            {loading ? (
              <>
                <Loader2 className="animate-spin" /> Analyzing...
              </>
            ) : (
              <>
                <Aperture /> Analyze Visuals
              </>
            )}
          </button>
          
          {error && (
            <div className="p-4 bg-red-500/10 border border-red-500/20 text-red-400 rounded-xl text-sm">
              {error}
            </div>
          )}
        </div>

        {/* Results Section */}
        <div className="bg-zinc-900/50 rounded-2xl p-6 border border-zinc-800 min-h-[320px] max-h-[600px] overflow-y-auto">
          {analysis ? (
            <div className="prose prose-invert prose-rose max-w-none">
              <ReactMarkdown>{analysis}</ReactMarkdown>
            </div>
          ) : (
            <div className="h-full flex flex-col items-center justify-center text-zinc-600 space-y-4">
              <Loader2 size={48} className={`transition-all duration-700 ${loading ? 'animate-spin opacity-100' : 'opacity-0'}`} />
              {!loading && <p>Analysis results will appear here</p>}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default FilmAnalyzer;