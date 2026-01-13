
import React, { useState, useCallback } from 'react';
import { ApiResponse, MediaItem } from './types';

const RAPID_API_KEY = 'ebe8cb9d63msh6b4d129f6df7584p1faa2cjsnc9de3f8899d6';
const RAPID_API_HOST = 'social-download-all-in-one.p.rapidapi.com';

const App: React.FC = () => {
  const [url, setUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<ApiResponse | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleDownload = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!url.trim()) return;

    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const response = await fetch(`https://${RAPID_API_HOST}/v1/social/autolink`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-rapidapi-host': RAPID_API_HOST,
          'x-rapidapi-key': RAPID_API_KEY,
        },
        body: JSON.stringify({ url: url.trim() }),
      });

      if (!response.ok) {
        throw new Error('Failed to fetch video data. Please check your URL.');
      }

      const data: ApiResponse = await response.json();
      
      if (data.error) {
        setError(data.message || 'The provided URL is not supported or private.');
      } else {
        setResult(data);
      }
    } catch (err: any) {
      setError(err.message || 'Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const formatSize = (bytes?: number) => {
    if (!bytes) return 'Unknown Size';
    const mb = bytes / (1024 * 1024);
    return mb.toFixed(2) + ' MB';
  };

  return (
    <div className="min-h-screen text-slate-200 p-4 md:p-8 flex flex-col items-center">
      {/* Header */}
      <header className="w-full max-w-4xl text-center mb-12 mt-8">
        <h1 className="text-4xl md:text-6xl font-extrabold mb-4 tracking-tight">
          <span className="gradient-text">SnapSave</span> Pro
        </h1>
        <p className="text-slate-400 text-lg md:text-xl">
          Universal Social Media Video Downloader
        </p>
      </header>

      {/* Search Section */}
      <div className="w-full max-w-2xl glass-card rounded-3xl p-6 md:p-8 shadow-2xl mb-8">
        <form onSubmit={handleDownload} className="space-y-4">
          <div className="relative">
            <input
              type="text"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              placeholder="Paste link here (TikTok, Instagram, YouTube...)"
              className="w-full bg-slate-900/50 border border-slate-700 rounded-2xl py-4 px-6 pr-14 text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 input-focus transition-all"
            />
            <div className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500">
              <i className="fa-solid fa-link"></i>
            </div>
          </div>
          <button
            disabled={loading}
            className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 py-4 rounded-2xl font-bold text-lg shadow-lg transform transition active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            {loading ? (
              <>
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                Processing...
              </>
            ) : (
              <>
                <i className="fa-solid fa-cloud-arrow-down"></i>
                Get Video
              </>
            )}
          </button>
        </form>

        {error && (
          <div className="mt-6 p-4 bg-red-500/10 border border-red-500/50 rounded-xl text-red-400 flex items-center gap-3">
            <i className="fa-solid fa-circle-exclamation"></i>
            <p className="text-sm">{error}</p>
          </div>
        )}
      </div>

      {/* Result Section */}
      {result && (
        <div className="w-full max-w-4xl animate-in fade-in slide-in-from-bottom-4 duration-500">
          <div className="glass-card rounded-3xl overflow-hidden shadow-2xl flex flex-col md:flex-row">
            {/* Thumbnail */}
            <div className="w-full md:w-2/5 relative">
              <img
                src={result.thumbnail || 'https://picsum.photos/400/600'}
                alt="Thumbnail"
                className="w-full h-full object-cover min-h-[300px]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent"></div>
              <div className="absolute bottom-4 left-4 flex items-center gap-2">
                <span className="bg-blue-600 text-white text-xs font-bold px-2 py-1 rounded uppercase">
                  {result.source}
                </span>
              </div>
            </div>

            {/* Info and Download Links */}
            <div className="w-full md:w-3/5 p-6 md:p-8">
              <h2 className="text-xl font-bold text-white mb-2 line-clamp-2 leading-snug">
                {result.title || "Video from " + result.source}
              </h2>
              
              <div className="flex items-center gap-4 text-slate-400 text-sm mb-6 pb-6 border-b border-slate-700">
                <span className="flex items-center gap-1">
                  <i className="fa-regular fa-clock"></i>
                  {result.duration ? `${Math.round(result.duration / 1000)}s` : 'N/A'}
                </span>
                <span className="flex items-center gap-1">
                  <i className="fa-solid fa-video"></i>
                  {result.medias?.length || 0} Options
                </span>
              </div>

              <div className="space-y-3">
                <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-2">Download Links</h3>
                {result.medias.map((media, idx) => (
                  <a
                    key={idx}
                    href={media.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between p-4 bg-slate-800/50 hover:bg-slate-700/50 border border-slate-700 rounded-xl transition-all group"
                  >
                    <div className="flex items-center gap-4">
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center ${media.type === 'audio' ? 'bg-orange-500/20 text-orange-400' : 'bg-green-500/20 text-green-400'}`}>
                        {media.type === 'audio' ? <i className="fa-solid fa-music"></i> : <i className="fa-solid fa-film"></i>}
                      </div>
                      <div>
                        <p className="font-semibold text-white capitalize">{media.quality.replace(/_/g, ' ')}</p>
                        <p className="text-xs text-slate-500">{media.extension.toUpperCase()} • {formatSize(media.data_size)}</p>
                      </div>
                    </div>
                    <i className="fa-solid fa-download text-slate-600 group-hover:text-blue-400 transition-colors"></i>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Footer Info */}
      <footer className="mt-auto py-8 text-center text-slate-500 text-sm w-full max-w-4xl border-t border-slate-800/50">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8">
          <div className="flex flex-col items-center gap-2">
            <i className="fa-brands fa-tiktok text-xl"></i>
            <span>TikTok</span>
          </div>
          <div className="flex flex-col items-center gap-2">
            <i className="fa-brands fa-instagram text-xl"></i>
            <span>Instagram</span>
          </div>
          <div className="flex flex-col items-center gap-2">
            <i className="fa-brands fa-facebook text-xl"></i>
            <span>Facebook</span>
          </div>
          <div className="flex flex-col items-center gap-2">
            <i className="fa-brands fa-youtube text-xl"></i>
            <span>YouTube</span>
          </div>
        </div>
        <p>© 2024 SnapSave Pro. For personal use only. Use responsibly.</p>
      </footer>
    </div>
  );
};

export default App;
