import React from "react";

const About = () => {
  return (
    <div className="flex flex-col text-slate-300 overflow-hidden relative font-sans min-h-[80vh]">
      <div className="absolute w-[500px] h-[500px] bg-blue-500/10 blur-[100px] rounded-full top-[-100px] left-[-100px] animate-blob"></div>
      <div className="absolute w-[400px] h-[400px] bg-purple-500/10 blur-[100px] rounded-full bottom-[-100px] right-[-100px] animate-blob animation-delay-2000"></div>

      <div className="flex flex-1 items-center justify-center px-6 py-10 relative z-10">
        <div className="max-w-4xl w-full text-center glass-panel p-8 md:p-16 rounded-[2.5rem] shadow-2xl animate-fadeInUp">
          <h1 className="text-4xl md:text-6xl font-extrabold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-400 animate-slideDown drop-shadow-sm">
            Pixora
          </h1>
          <p className="text-xl md:text-2xl text-white font-medium mb-8 animate-fadeIn delay-200 tracking-wide">
            Turning imagination into visuals using AI.
          </p>
          <p className="text-slate-400 leading-relaxed mb-12 text-lg max-w-2xl mx-auto animate-fadeIn delay-200 font-light">
            Pixora is a powerful tool that transforms your ideas into
            stunning visuals using artificial intelligence. Whether you're a
            designer, student, or just exploring creativity, you can generate
            high-quality images simply by describing what you imagine.
          </p>

          <div className="grid md:grid-cols-2 gap-8 mb-12 text-left">
            <div className="bg-white/5 backdrop-blur-sm p-8 rounded-3xl border border-white/10 shadow-[0_8px_30px_rgb(0,0,0,0.12)] animate-fadeIn delay-300 hover:bg-white/10 transition-colors">
              <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                <span className="p-2 bg-blue-500/20 text-blue-400 rounded-lg"><svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path></svg></span>
                How to Use
              </h2>
              <div className="space-y-4 text-slate-300">
                <p className="flex items-start gap-3"><span className="text-blue-400 font-bold bg-blue-500/10 px-2 rounded-md">1</span> Enter a description of the image you want.</p>
                <p className="flex items-start gap-3"><span className="text-blue-400 font-bold bg-blue-500/10 px-2 rounded-md">2</span> Click the generate button.</p>
                <p className="flex items-start gap-3"><span className="text-blue-400 font-bold bg-blue-500/10 px-2 rounded-md">3</span> Wait a few seconds for the AI to create your image.</p>
                <p className="flex items-start gap-3"><span className="text-blue-400 font-bold bg-blue-500/10 px-2 rounded-md">4</span> Download or regenerate if needed.</p>
              </div>
            </div>

            <div className="bg-white/5 backdrop-blur-sm p-8 rounded-3xl border border-white/10 shadow-[0_8px_30px_rgb(0,0,0,0.12)] animate-fadeIn delay-400 hover:bg-white/10 transition-colors">
              <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                <span className="p-2 bg-purple-500/20 text-purple-400 rounded-lg"><svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"></path></svg></span>
                Better Prompts
              </h2>
              <div className="space-y-4 text-slate-300">
                <p className="flex items-start gap-3">
                  <span className="text-purple-400 mt-1">•</span>
                  <span>Be specific (e.g., "a white cat sitting on a window at sunset")</span>
                </p>
                <p className="flex items-start gap-3">
                  <span className="text-purple-400 mt-1">•</span>
                  <span>Add details like lighting, colors, and background</span>
                </p>
                <p className="flex items-start gap-3">
                  <span className="text-purple-400 mt-1">•</span>
                  <span>Mention styles like realistic, cartoon, or 3D</span>
                </p>
                <p className="flex items-start gap-3">
                  <span className="text-purple-400 mt-1">•</span>
                  <span>Use descriptive words like cinematic or minimalist</span>
                </p>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-blue-900/40 to-purple-900/40 border border-blue-500/20 p-8 rounded-3xl animate-fadeIn delay-500">
            <h2 className="text-2xl font-bold text-white mb-4">
              Our Mission
            </h2>
            <p className="text-slate-300 leading-relaxed max-w-2xl mx-auto font-light text-lg">
              Our mission is to make creative tools accessible to everyone,
              empowering users to bring their imagination to life effortlessly
              without requiring advanced design skills.
            </p>
          </div>
        </div>
      </div>

      <footer className="text-center py-8 text-slate-500 font-medium text-sm animate-fadeIn delay-500">
        handcrafted with <span className="text-red-500">❤️</span> @anandhu-as
      </footer>
    </div>
  );
};

export default About;
