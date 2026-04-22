import React from "react";
import { Link } from "react-router-dom";

const Home = () => {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50 overflow-hidden relative font-sans">
      <div className="absolute top-[-10%]"></div>
      <div className="absolute w-[600px] h-[600px] bg-blue-400/20 blur-[100px] rounded-full top-[-150px] left-[-200px] animate-pulse"></div>
      <div className="absolute w-[500px] h-[500px] bg-indigo-300/20 blur-[80px] rounded-full bottom-[-100px] right-[-100px] animate-pulse delay-700"></div>

      <div className="flex-1 flex items-center justify-center container mx-auto px-6 lg:px-12 py-16 lg:py-0 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center w-full max-w-6xl">
          
          <div className="text-center lg:text-left space-y-8 animate-fadeInUp">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-blue-100 shadow-sm text-sm font-semibold text-blue-700 transition hover:shadow-md hover:-translate-y-0.5 animate-slideDown">
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-blue-500"></span>
              </span>
              Pixora AI Image Engine v2.0
            </div>

            <h1 className="text-5xl lg:text-7xl font-extrabold tracking-tight text-blue-950 leading-[1.1]">
              Imagine it. <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-500">
                Instantly Create it.
              </span>
            </h1>

            <p className="text-slate-600 text-lg lg:text-xl max-w-lg mx-auto lg:mx-0 leading-relaxed font-medium animate-fadeIn delay-200">
              Transform your wildest ideas into breathtaking, high-resolution masterpieces in seconds. No design skills required.
            </p>

            <div className="flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start animate-fadeInUp delay-500">
              <Link to="/promptinput">
                <button className="relative px-8 py-4 w-full sm:w-auto overflow-hidden rounded-full font-bold text-white shadow-[0_0_40px_rgba(37,99,235,0.3)] bg-blue-600 hover:bg-blue-700 transition-all transform hover:-translate-y-1 group">
                  <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-in-out"></div>
                  <span className="relative flex items-center justify-center gap-2">
                    Start Generating
                    <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
                  </span>
                </button>
              </Link>
              <Link to="/about">
                <button className="px-8 py-4 font-semibold text-slate-700 bg-white border border-slate-200 rounded-full hover:bg-slate-50 hover:text-blue-600 hover:border-blue-200 transition-all duration-300">
                  How it works
                </button>
              </Link>
            </div>
            
            <div className="flex items-center justify-center lg:justify-start gap-4 pt-4 animate-fadeIn delay-700">
               <div className="flex -space-x-4">
                 {[
                   { id: 1, color: "from-blue-300 to-indigo-400", z: "z-[4]" },
                   { id: 2, color: "from-blue-400 to-indigo-500", z: "z-[3]" },
                   { id: 3, color: "from-blue-500 to-indigo-600", z: "z-[2]" },
                   { id: 4, color: "from-blue-600 to-indigo-700", z: "z-[1]" }
                 ].map(item => (
                   <div key={item.id} className={`w-10 h-10 rounded-full border-2 border-white bg-gradient-to-br ${item.color} shadow-sm ${item.z}`}></div>
                 ))}
               </div>
               <div className="text-sm text-slate-500 font-medium">Over <span className="text-blue-600 font-bold">10,000+</span> images generated</div>
            </div>
          </div>

          <div className="relative hidden lg:flex items-center justify-center h-[500px]">
            <div className="absolute z-20 w-[300px] h-[400px] bg-white rounded-3xl shadow-2xl border border-white/50 p-3 transform rotate-3 hover:rotate-0 hover:scale-105 transition-all duration-500 animate-fadeInUp delay-300">
               <div className="w-full h-[280px] rounded-2xl bg-gradient-to-tr from-cyan-400 via-blue-500 to-indigo-600 overflow-hidden relative shadow-inner">
                 <img src="/human3.png" alt="Neon Portrait" className="w-full h-full object-cover" />
                 <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent"></div>
                 <div className="absolute bottom-4 left-4 right-4 bg-white/20 backdrop-blur-md rounded-xl p-3 border border-white/30">
                    <div className="h-2 w-3/4 bg-white/60 rounded-full mb-2"></div>
                    <div className="h-2 w-1/2 bg-white/40 rounded-full"></div>
                 </div>
               </div>
               <div className="mt-4 px-2">
                 <div className="flex items-center justify-between mb-2">
                   <h3 className="font-bold text-slate-800">Neon Portrait</h3>
                   <span className="text-xs font-bold text-blue-600 bg-blue-100 px-2 py-1 rounded-md">8K</span>
                 </div>
                 <p className="text-xs text-slate-500 line-clamp-2">"A photorealistic stunning portrait of a stylish young adult with neon lighting in a modern creative studio..."</p>
               </div>
            </div>

            <div className="absolute z-10 w-[260px] h-[340px] rounded-3xl shadow-xl transform -rotate-6 -translate-x-12 -translate-y-8 opacity-90 border border-white/20 animate-fadeInUp delay-500 overflow-hidden">
              <img src="/human2.png" alt="Astronaut awe" className="w-full h-full object-cover" />
            </div>

            <div className="absolute z-0 w-[240px] h-[320px] rounded-3xl shadow-lg transform rotate-12 translate-x-16 translate-y-12 opacity-80 border border-white/20 animate-fadeInUp delay-700 overflow-hidden">
               <img src="/human3.png" alt="Elderly laughing portrait" className="w-full h-full object-cover" />
            </div>
            
            <div className="absolute z-30 top-12 -left-8 bg-white px-4 py-2 rounded-full shadow-lg border border-slate-100 font-bold text-indigo-600 transform -rotate-12 animate-pulse flex items-center gap-2">
              ✨ Masterpiece
            </div>
            <div className="absolute z-30 bottom-24 -right-12 bg-white px-4 py-2 rounded-full shadow-lg border border-slate-100 font-bold text-pink-500 transform rotate-6 animate-pulse delay-300 flex items-center gap-2">
              🎨 Photorealistic
            </div>
          </div>
        </div>
      </div>

    </div>
  );
};

export default Home;
