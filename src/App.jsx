import { useState } from "react";
import { Upload, ArrowRight, FileText, Check, X } from "lucide-react";

const API_BASE = "https://fastapi-demo-629328695282.us-central1.run.app/api";

export default function App() {
  const [file, setFile] = useState(null);
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [uploadLoading, setUploadLoading] = useState(false);
  const [results, setResults] = useState([]);
  const [notification, setNotification] = useState(null);

  const showNotification = (message, type = "success") => {
    setNotification({ message, type });
    setTimeout(() => setNotification(null), 3000);
  };

  const handleUpload = async (e) => {
    const uploaded = e.target.files[0];
    if (!uploaded) return;

    if (uploaded.size > 10 * 1024 * 1024) {
      showNotification("File exceeds 10MB limit", "error");
      return;
    }

    setFile(uploaded);
    setUploadLoading(true);

    const formData = new FormData();
    formData.append("file", uploaded);

    try {
      const response = await fetch(`${API_BASE}/upload`, {
        method: "POST",
        body: formData,
      });

      if (!response.ok) throw new Error("Upload failed");
      showNotification("Upload successful", "success");
    } catch (error) {
      console.error(error);
      showNotification("Upload failed", "error");
      setFile(null);
    } finally {
      setUploadLoading(false);
    }
  };

  const askNLP = async () => {
    if (!query.trim()) return;

    setLoading(true);
    setResults([]);

    try {
      const response = await fetch(
        `${API_BASE}/ask?query=${encodeURIComponent(query.trim())}`
      );

      if (!response.ok) throw new Error("Query failed");

      const data = await response.json();
      setResults(data.results || []);
      
      if (!data.results?.length) {
        showNotification("No results found", "info");
      }
    } catch (error) {
      console.error(error);
      showNotification("Query failed", "error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-black text-white relative overflow-hidden">
      {/* Dynamic grid background with animation */}
      <div className="fixed inset-0 opacity-20">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:100px_100px] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_50%,black,transparent)] animate-[grid_20s_linear_infinite]" />
      </div>
      
      {/* Animated scanning line */}
      <div className="fixed inset-0 opacity-30 pointer-events-none">
        <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-white to-transparent animate-[scan_8s_ease-in-out_infinite]" />
      </div>
      
      {/* Floating particles */}
      <div className="fixed inset-0 opacity-20 pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-white rounded-full animate-[float_15s_ease-in-out_infinite]"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${10 + Math.random() * 10}s`
            }}
          />
        ))}
      </div>
      
      {/* Radial gradient overlay with pulse */}
      <div className="fixed inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.03)_0%,transparent_70%)] animate-[pulse_4s_ease-in-out_infinite]" />
      
      <style>{`
        @keyframes grid {
          0% { transform: translate(0, 0); }
          100% { transform: translate(100px, 100px); }
        }
        @keyframes scan {
          0%, 100% { transform: translateY(0); opacity: 0; }
          10% { opacity: 0.3; }
          50% { transform: translateY(100vh); opacity: 0.3; }
          90% { opacity: 0.3; }
          100% { transform: translateY(100vh); opacity: 0; }
        }
        @keyframes float {
          0%, 100% { transform: translate(0, 0) scale(1); opacity: 0; }
          10% { opacity: 0.2; }
          50% { transform: translate(50px, -100px) scale(1.5); opacity: 0.4; }
          90% { opacity: 0.2; }
          100% { transform: translate(100px, -200px) scale(1); opacity: 0; }
        }
      `}</style>

      {/* Notification */}
      {notification && (
        <div className={`fixed top-8 right-8 z-50 px-6 py-4 backdrop-blur-2xl border ${
          notification.type === "success" ? "bg-emerald-500/10 border-emerald-500/20" :
          notification.type === "error" ? "bg-red-500/10 border-red-500/20" :
          "bg-white/5 border-white/10"
        }`}>
          <div className="flex items-center gap-3">
            <span className="text-sm font-light tracking-wide">{notification.message}</span>
            <button onClick={() => setNotification(null)} className="opacity-50 hover:opacity-100 transition">
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      <div className="relative z-10 max-w-7xl mx-auto px-8 py-24">
        {/* Header with staggered animation */}
        <div className="mb-32">
          <div className="inline-block mb-6 px-4 py-1.5 border border-white/10 backdrop-blur-sm text-xs tracking-[0.2em] uppercase text-white/60 animate-[slideDown_0.8s_ease-out]">
            Neural Intelligence
          </div>
          <h1 className="text-8xl font-extralight tracking-tight mb-6 leading-none animate-[slideUp_1s_ease-out_0.2s_both]">
            SEERVAULT
          </h1>
          <div className="w-24 h-[1px] bg-gradient-to-r from-white/60 to-transparent mb-6 animate-[expandWidth_1s_ease-out_0.4s_both] origin-left" />
          <p className="text-xl font-light text-white/40 tracking-wide animate-[fadeIn_1s_ease-out_0.6s_both]">
            Advanced document interrogation system
          </p>
        </div>

        <style>{`
          @keyframes slideDown {
            from { opacity: 0; transform: translateY(-20px); }
            to { opacity: 1; transform: translateY(0); }
          }
          @keyframes slideUp {
            from { opacity: 0; transform: translateY(20px); }
            to { opacity: 1; transform: translateY(0); }
          }
          @keyframes expandWidth {
            from { width: 0; opacity: 0; }
            to { width: 6rem; opacity: 1; }
          }
          @keyframes fadeIn {
            from { opacity: 0; }
            to { opacity: 1; }
          }
        `}</style>

        {/* Main Interface Grid with animations */}
        <div className="grid md:grid-cols-2 gap-8 mb-20">
          {/* Upload */}
          <div className="animate-[slideInLeft_0.8s_ease-out_0.8s_both]">
            <h2 className="text-xs tracking-[0.2em] uppercase text-white/40 mb-4 font-light">
              01 — UPLOAD
            </h2>
            <label className="block group cursor-pointer">
              <div className="relative border border-white/10 backdrop-blur-sm p-12 hover:border-white/30 transition-all duration-500 overflow-hidden">
                <input type="file" className="hidden" onChange={handleUpload} disabled={uploadLoading} />
                
                {/* Animated corner accents */}
                <div className="absolute top-0 left-0 w-8 h-[1px] bg-white/40 group-hover:w-16 transition-all duration-500" />
                <div className="absolute top-0 left-0 w-[1px] h-8 bg-white/40 group-hover:h-16 transition-all duration-500" />
                <div className="absolute bottom-0 right-0 w-8 h-[1px] bg-white/40 group-hover:w-16 transition-all duration-500" />
                <div className="absolute bottom-0 right-0 w-[1px] h-8 bg-white/40 group-hover:h-16 transition-all duration-500" />
                
                <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                {uploadLoading ? (
                  <div className="relative z-10 flex flex-col items-center">
                    <div className="w-12 h-12 border border-white/20 border-t-white animate-spin mb-6" />
                    <span className="text-sm tracking-wide text-white/60 animate-pulse">PROCESSING</span>
                  </div>
                ) : file ? (
                  <div className="relative z-10 flex flex-col animate-[fadeIn_0.5s_ease-out]">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="w-6 h-6 border border-emerald-400 flex items-center justify-center animate-[scaleIn_0.3s_ease-out]">
                        <Check className="w-4 h-4 text-emerald-400" />
                      </div>
                      <span className="text-sm tracking-wide">READY</span>
                    </div>
                    <p className="text-white/60 text-sm font-light mb-6">{file.name}</p>
                    <button
                      onClick={(e) => {
                        e.preventDefault();
                        setFile(null);
                      }}
                      className="self-start text-xs tracking-widest text-white/40 hover:text-white transition uppercase"
                    >
                      Remove
                    </button>
                  </div>
                ) : (
                  <div className="relative z-10 flex flex-col items-center">
                    <Upload className="w-8 h-8 mb-6 text-white/40 group-hover:text-white/60 transition-colors duration-500 group-hover:animate-[float_2s_ease-in-out_infinite]" />
                    <span className="text-sm tracking-wider text-white/60">SELECT FILE</span>
                    <span className="text-xs text-white/30 mt-3">Maximum 10MB</span>
                  </div>
                )}
              </div>
            </label>
          </div>

          {/* Query */}
          <div className="animate-[slideInRight_0.8s_ease-out_1s_both]">
            <h2 className="text-xs tracking-[0.2em] uppercase text-white/40 mb-4 font-light">
              02 — QUERY
            </h2>
            <div className="relative border border-white/10 backdrop-blur-sm p-12 hover:border-white/30 transition-all duration-500 overflow-hidden group">
              {/* Animated corner accents */}
              <div className="absolute top-0 left-0 w-8 h-[1px] bg-white/40 group-hover:w-16 transition-all duration-500" />
              <div className="absolute top-0 left-0 w-[1px] h-8 bg-white/40 group-hover:h-16 transition-all duration-500" />
              <div className="absolute bottom-0 right-0 w-8 h-[1px] bg-white/40 group-hover:w-16 transition-all duration-500" />
              <div className="absolute bottom-0 right-0 w-[1px] h-8 bg-white/40 group-hover:h-16 transition-all duration-500" />
              
              <div className="relative z-10 space-y-6">
                <input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  onKeyPress={(e) => e.key === "Enter" && !loading && askNLP()}
                  disabled={loading}
                  placeholder="Enter query"
                  className="w-full bg-transparent border-b border-white/10 pb-4 text-lg font-light placeholder-white/30 focus:outline-none focus:border-white/40 transition disabled:opacity-50"
                />
                <button
                  onClick={askNLP}
                  disabled={loading || !query.trim()}
                  className="group/btn flex items-center gap-4 text-sm tracking-widest uppercase disabled:opacity-30 disabled:cursor-not-allowed hover:gap-6 transition-all duration-300"
                >
                  {loading ? (
                    <>
                      <div className="w-5 h-5 border border-white/20 border-t-white animate-spin" />
                      <span>PROCESSING</span>
                    </>
                  ) : (
                    <>
                      <span>EXECUTE</span>
                      <ArrowRight className="w-5 h-5 group-hover/btn:translate-x-1 transition-transform" />
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>

        <style>{`
          @keyframes slideInLeft {
            from { opacity: 0; transform: translateX(-50px); }
            to { opacity: 1; transform: translateX(0); }
          }
          @keyframes slideInRight {
            from { opacity: 0; transform: translateX(50px); }
            to { opacity: 1; transform: translateX(0); }
          }
          @keyframes scaleIn {
            from { transform: scale(0); }
            to { transform: scale(1); }
          }
        `}</style>

        {/* Results */}
        {loading && (
          <div className="flex flex-col items-center py-32">
            <div className="w-16 h-16 border border-white/20 border-t-white animate-spin mb-8" />
            <span className="text-xs tracking-[0.3em] uppercase text-white/40">ANALYZING DATA</span>
          </div>
        )}

        {!loading && results.length > 0 && (
          <div>
            <div className="flex items-center gap-4 mb-8">
              <div className="w-8 h-[1px] bg-white/20" />
              <h2 className="text-xs tracking-[0.2em] uppercase text-white/60 font-light">
                RESULTS
              </h2>
              <div className="flex-1 h-[1px] bg-gradient-to-r from-white/20 to-transparent" />
            </div>
            <div className="space-y-4">
              {results.map((r, i) => (
                <div
                  key={i}
                  className="group relative border border-white/10 backdrop-blur-sm p-8 hover:border-white/30 transition-all duration-500"
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <div className="relative z-10 flex gap-6">
                    <div className="pt-1">
                      <FileText className="w-5 h-5 text-white/40" />
                    </div>
                    <div className="flex-1 space-y-3">
                      <h3 className="text-lg font-light tracking-wide">
                        {r.title || "UNTITLED"}
                      </h3>
                      <p className="text-white/60 text-sm leading-relaxed font-light">
                        {r.summary || "No summary available"}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {!loading && !results.length && query && (
          <div className="text-center py-32">
            <span className="text-xs tracking-[0.3em] uppercase text-white/30">NO DATA FOUND</span>
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="relative z-10 border-t border-white/5 mt-32">
        <div className="max-w-7xl mx-auto px-8 py-8 flex justify-between items-center">
          <span className="text-xs tracking-widest text-white/20">SEER SYSTEMS</span>
          <span className="text-xs tracking-widest text-white/20">2025</span>
        </div>
      </div>
    </div>
  );
}
