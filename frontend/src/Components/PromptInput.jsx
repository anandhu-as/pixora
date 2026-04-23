import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { generateImageThunk } from "../redux/slices/imageSlice";
import ImageGallery from "./ImageGallery";

const PromptInput = () => {
  const [prompt, setPrompt] = useState("");
  const [style, setStyle] = useState("realistic");
  const [quality, setQuality] = useState("high");
  const dispatch = useDispatch();
  const { loading, image, error, gallery } = useSelector((state) => state.image);

  const qualitySuffix = {
    standard: "clean composition, balanced lighting",
    high: "highly detailed, sharp focus, cinematic lighting",
    ultra: "ultra detailed, masterpiece quality, dramatic lighting, rich textures",
  };

  const handleGenerate = () => {
    if (!prompt.trim()) return;
    const enhancedPrompt = `${prompt.trim()}, ${qualitySuffix[quality]}`;
    dispatch(generateImageThunk({ prompt: enhancedPrompt, style, quality }));
  };

  return (
    <div className="w-full flex flex-col items-center justify-center mt-10 px-4 animate-fadeIn">
  
      <h2 className="text-4xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 mb-4 animate-slideDown drop-shadow-sm text-center">
        Create Without Limits
      </h2>

      <p className="text-slate-300 text-lg mb-10 text-center max-w-2xl animate-fadeIn delay-200 font-light">
        Describe the image you want to generate. Try: 
        <span className="italic text-blue-300 ml-2 font-medium">"A futuristic city at sunset with flying cars"</span>
      </p>

      <div className="w-full max-w-3xl glass-panel p-6 rounded-3xl flex flex-col gap-5 transform transition-all duration-300 animate-fadeInUp delay-300">
        <div className="flex flex-col md:flex-row gap-4">
          <input
            type="text"
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleGenerate()}
            placeholder="Enter your imagination here..."
            className="flex-1 px-6 py-4 rounded-2xl glass-input text-lg placeholder-slate-400"
            disabled={loading}
          />
          <button 
            onClick={handleGenerate}
            disabled={loading || !prompt.trim()}
            className="px-10 py-4 btn-primary rounded-2xl font-bold text-lg flex items-center justify-center min-w-[160px] disabled:opacity-50 disabled:cursor-not-allowed group"
          >
            {loading ? (
              <span className="flex items-center gap-3">
                <svg className="animate-spin h-6 w-6 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
                Creating
              </span>
            ) : (
              <span className="flex items-center gap-2 group-hover:gap-3 transition-all">
                Generate <span className="text-xl">✨</span>
              </span>
            )}
          </button>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <select
            value={style}
            onChange={(e) => setStyle(e.target.value)}
            className="px-5 py-3 rounded-xl glass-input cursor-pointer appearance-none"
            disabled={loading}
          >
            <option value="realistic" className="bg-slate-900 text-white">Style: Realistic</option>
            <option value="anime" className="bg-slate-900 text-white">Style: Anime</option>
            <option value="cyberpunk" className="bg-slate-900 text-white">Style: Cyberpunk</option>
            <option value="fantasy" className="bg-slate-900 text-white">Style: Fantasy</option>
          </select>
          <select
            value={quality}
            onChange={(e) => setQuality(e.target.value)}
            className="px-5 py-3 rounded-xl glass-input cursor-pointer appearance-none"
            disabled={loading}
          >
            <option value="standard" className="bg-slate-900 text-white">Quality: Standard</option>
            <option value="high" className="bg-slate-900 text-white">Quality: High</option>
            <option value="ultra" className="bg-slate-900 text-white">Quality: Ultra</option>
          </select>
        </div>
        {error && <p className="text-red-400 text-sm pl-2 animate-fadeIn">{error}</p>}
      </div>
      
      {(image || loading) && (
        <div className="mt-16 w-full max-w-3xl flex flex-col items-center animate-fadeInUp delay-200">
          <div className="flex items-center gap-3 mb-6">
            <div className="h-[1px] w-12 bg-gradient-to-r from-transparent to-blue-500"></div>
            <h3 className="text-2xl font-semibold text-white tracking-wide">Result</h3>
            <div className="h-[1px] w-12 bg-gradient-to-l from-transparent to-blue-500"></div>
          </div>
          
          <div className="w-full aspect-square md:aspect-[4/3] rounded-3xl overflow-hidden glass-panel flex items-center justify-center relative group p-2">
            {loading ? (
              <div className="absolute inset-0 flex flex-col items-center justify-center bg-slate-900/60 backdrop-blur-md z-10 space-y-6">
                <div className="relative w-24 h-24">
                  <div className="absolute inset-0 border-4 border-slate-700 rounded-full"></div>
                  <div className="absolute inset-0 border-4 border-blue-500 rounded-full border-t-transparent animate-spin"></div>
                  <div className="absolute inset-2 border-4 border-purple-500 rounded-full border-b-transparent animate-spin animation-delay-2000 text-transparent"></div>
                </div>
                <p className="text-blue-300 font-medium animate-pulse tracking-widest uppercase text-sm">Synthesizing Pixels</p>
              </div>
            ) : null}
            
            {image ? (
              <>
                <img src={image} alt={prompt} className="w-full h-full object-contain rounded-2xl transition-transform duration-700 group-hover:scale-[1.02]" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-8 rounded-3xl">
                  <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500 flex justify-center">
                    <a href={image} download="generated-image.jpg" className="px-8 py-3 bg-white/10 backdrop-blur-md border border-white/20 text-white font-semibold rounded-full hover:bg-white/20 transition-all shadow-[0_0_20px_rgba(255,255,255,0.1)] flex items-center gap-2">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"></path></svg>
                      Download High-Res
                    </a>
                  </div>
                </div>
              </>
            ) : !loading && (
              <div className="text-slate-500 font-medium">Image will appear here</div>
            )}
          </div>
        </div>
      )}

      {gallery.length > 0 && (
        <div className="w-full max-w-6xl mt-32 mb-12 animate-fadeIn">
          <div className="flex items-center gap-3 mb-10 justify-center">
            <h3 className="text-3xl font-bold text-white tracking-wide">Recent Creations</h3>
          </div>
          <ImageGallery images={gallery} />
        </div>
      )}

    </div>
  );
};

export default PromptInput;