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
  
      <h2 className="text-3xl font-bold text-blue-950 mb-3 animate-slideDown">
        AI Image Generator
      </h2>

      <p className="text-slate-600 text-base mb-8 text-center max-w-md animate-fadeIn delay-200">
        Describe the image you want to generate. For example: 
        <span className="italic">"A futuristic city at sunset with flying cars"</span> or 
        <span className="italic">"A cute cat wearing sunglasses in space"</span>.
      </p>

      <div className="w-full max-w-2xl bg-white p-4 rounded-2xl shadow-xl border border-slate-200 flex flex-col gap-3 transform hover:shadow-2xl transition-all duration-300 animate-fadeInUp delay-200">
        <div className="flex gap-3">
          <input
            type="text"
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleGenerate()}
            placeholder="Enter your prompt..."
            className="flex-1 px-5 py-3 rounded-xl bg-slate-50 text-slate-900 border border-transparent hover:bg-slate-100 focus:bg-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300"
            disabled={loading}
          />
          <button 
            onClick={handleGenerate}
            disabled={loading || !prompt.trim()}
            className="px-8 py-3 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 disabled:cursor-not-allowed hover:shadow-lg hover:shadow-blue-500/30 transform hover:-translate-y-0.5 active:scale-95 transition-all duration-300 rounded-xl font-semibold text-white flex items-center justify-center min-w-[140px]"
          >
            {loading ? (
              <span className="flex items-center gap-2">
                <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
                Generating
              </span>
            ) : "Generate"}
          </button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <select
            value={style}
            onChange={(e) => setStyle(e.target.value)}
            className="px-4 py-3 rounded-xl bg-slate-50 text-slate-900 border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
            disabled={loading}
          >
            <option value="realistic">Style: Realistic</option>
            <option value="anime">Style: Anime</option>
            <option value="cyberpunk">Style: Cyberpunk</option>
            <option value="fantasy">Style: Fantasy</option>
          </select>
          <select
            value={quality}
            onChange={(e) => setQuality(e.target.value)}
            className="px-4 py-3 rounded-xl bg-slate-50 text-slate-900 border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
            disabled={loading}
          >
            <option value="standard">Quality: Standard</option>
            <option value="high">Quality: High</option>
            <option value="ultra">Quality: Ultra</option>
          </select>
        </div>
        {error && <p className="text-red-500 text-sm pl-2">{error}</p>}
      </div>
      
      {(image || loading) && (
        <div className="mt-12 w-full max-w-2xl flex flex-col items-center animate-fadeInUp">
          <h3 className="text-xl font-bold text-slate-800 mb-4">Result</h3>
          <div className="w-full aspect-square md:aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl bg-white border border-slate-200 flex items-center justify-center relative group">
            {loading ? (
              <div className="absolute inset-0 flex flex-col items-center justify-center bg-slate-50/80 backdrop-blur-sm z-10 space-y-4">
                <div className="w-16 h-16 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin"></div>
                <p className="text-blue-600 font-medium animate-pulse">Creating your masterpiece...</p>
              </div>
            ) : null}
            
            {image ? (
              <>
                <img src={image} alt={prompt} className="w-full h-full object-contain" />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4">
                  <a href={image} download="generated-image.jpg" className="px-6 py-2 bg-white text-slate-900 font-semibold rounded-full hover:bg-slate-50 transition transform hover:scale-105 active:scale-95 shadow-lg">
                    Download
                  </a>
                </div>
              </>
            ) : !loading && (
              <div className="text-slate-400 font-medium">Image will appear here</div>
            )}
          </div>
        </div>
      )}

      {gallery.length > 0 && (
        <div className="w-full max-w-5xl mt-20 mb-12">
          <ImageGallery images={gallery} />
        </div>
      )}

    </div>
  );
};

export default PromptInput;