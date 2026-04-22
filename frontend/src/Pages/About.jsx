import React from "react";

const About = () => {
  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-indigo-50 via-white to-purple-50 text-gray-900 overflow-hidden relative">
      <div className="absolute w-[500px] h-[500px] bg-indigo-300/30 blur-3xl rounded-full top-[-100px] left-[-100px] animate-pulse"></div>
      <div className="absolute w-[400px] h-[400px] bg-purple-300/30 blur-3xl rounded-full bottom-[-100px] right-[-100px] animate-pulse"></div>

      <div className="flex flex-1 items-center justify-center px-6 py-10 relative z-10">
        <div className="max-w-3xl text-center bg-white/70 backdrop-blur-md p-8 md:p-12 rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-white/50 animate-fadeInUp">
          <h1 className="text-4xl md:text-5xl font-extrabold mb-6 text-blue-950 animate-slideDown">
            Pixora
          </h1>
          <p className="text-xl text-slate-700 font-medium mb-6 animate-fadeIn delay-200">
            Turning imagination into visuals using AI.
          </p>
          <p className="text-slate-600 leading-relaxed mb-8 animate-fadeIn delay-200">
            Pixora is a powerful tool that transforms your ideas into
            stunning visuals using artificial intelligence. Whether you're a
            designer, student, or just exploring creativity, you can generate
            high-quality images simply by describing what you imagine.
          </p>

          <h2 className="text-2xl font-bold text-blue-900 mb-4 animate-fadeIn delay-300">
            How to Use
          </h2>
          <div className="text-slate-600 space-y-3 mb-8 text-left max-w-lg mx-auto bg-white p-6 rounded-2xl shadow-sm border border-slate-200 animate-fadeIn delay-300">
            <p className="flex items-start gap-3"><span className="text-blue-700 font-bold">1.</span> Enter a description of the image you want.</p>
            <p className="flex items-start gap-3"><span className="text-blue-700 font-bold">2.</span> Click the generate button.</p>
            <p className="flex items-start gap-3"><span className="text-blue-700 font-bold">3.</span> Wait a few seconds for the AI to create your image.</p>
            <p className="flex items-start gap-3"><span className="text-blue-700 font-bold">4.</span> Download or regenerate if needed.</p>
          </div>

          <h2 className="text-2xl font-bold text-blue-900 mb-4 animate-fadeIn delay-400">
            How to Write Better Prompts
          </h2>

          <div className="text-slate-600 space-y-3 mb-8 text-left max-w-lg mx-auto bg-white p-6 rounded-2xl shadow-sm border border-slate-200 animate-fadeIn delay-400">
            <p className="flex items-start gap-2">
              <span className="text-blue-500 mt-1">•</span>
              <span>Be specific (e.g., "a cat" → "a white cat sitting on a window at sunset")</span>
            </p>
            <p className="flex items-start gap-2">
              <span className="text-blue-500 mt-1">•</span>
              <span>Add details like lighting, colors, and background</span>
            </p>
            <p className="flex items-start gap-2">
              <span className="text-blue-500 mt-1">•</span>
              <span>Mention styles like realistic, cartoon, or 3D</span>
            </p>
            <p className="flex items-start gap-2">
              <span className="text-blue-500 mt-1">•</span>
              <span>Use descriptive words like cinematic, detailed, or minimalist</span>
            </p>
          </div>

          <h2 className="text-2xl font-bold text-blue-900 mb-4 animate-fadeIn delay-500">
            Our Mission
          </h2>

          <p className="text-slate-600 leading-relaxed max-w-xl mx-auto animate-fadeIn delay-500">
            Our mission is to make creative tools accessible to everyone,
            empowering users to bring their imagination to life effortlessly
            without requiring advanced design skills.
          </p>
        </div>
      </div>

      <footer className="text-center py-6 text-slate-500 font-medium text-sm border-t border-slate-200 animate-fadeIn delay-500">
        handcrafted with ❤️ @anandhu-as
      </footer>
    </div>
  );
};

export default About;
