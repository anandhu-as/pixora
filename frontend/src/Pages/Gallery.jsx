import React from 'react';
import { useSelector } from 'react-redux';
import ImageGallery from '../Components/ImageGallery';
import { Link } from 'react-router-dom';

const Gallery = () => {
  const { gallery } = useSelector((state) => state.image);

  return (
    <div className="min-h-[80vh] px-4 sm:px-6 lg:px-8 flex flex-col">
      <div className="max-w-7xl mx-auto w-full flex-1">
        
        <div className="text-center mb-16 animate-fadeInUp">
          <h2 className="text-4xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 mb-4 drop-shadow-sm">
            Your Creative Archive
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto font-light">
            A showcase of your past generations and masterpieces.
          </p>
        </div>

        {gallery.length === 0 ? (
          <div className="text-center mt-12 animate-fadeIn glass-panel p-16 rounded-[2.5rem] shadow-2xl flex flex-col items-center max-w-3xl mx-auto">
            <div className="w-24 h-24 mb-8 bg-blue-500/10 text-blue-400 rounded-full flex items-center justify-center border border-blue-500/20 shadow-[0_0_30px_rgba(59,130,246,0.15)]">
              <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"></path>
              </svg>
            </div>
            <h2 className="text-3xl font-bold text-white mb-4">Your Gallery is Empty</h2>
            <p className="text-slate-400 text-lg mb-10 max-w-md mx-auto leading-relaxed">
              You haven't generated any images yet. Head over to the image generator and bring your ideas to life.
            </p>
            <Link to="/promptinput">
              <button className="px-10 py-4 btn-primary text-white rounded-full font-bold shadow-[0_0_30px_rgba(59,130,246,0.3)] transition-all flex items-center gap-2">
                Start Generating <span className="text-xl">✨</span>
              </button>
            </Link>
          </div>
        ) : (
          <div className="animate-fadeIn">
            <ImageGallery images={gallery} />
          </div>
        )}
      </div>
    </div>
  );
};

export default Gallery;
