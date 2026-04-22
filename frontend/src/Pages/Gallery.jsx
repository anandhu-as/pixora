import React from 'react';
import { useSelector } from 'react-redux';
import ImageGallery from '../Components/ImageGallery';
import { Link } from 'react-router-dom';

const Gallery = () => {
  const { gallery } = useSelector((state) => state.image);

  return (
    <div className="min-h-screen bg-slate-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto flex flex-col items-center">
        {gallery.length === 0 ? (
          <div className="text-center mt-12 animate-fadeIn bg-white p-12 rounded-3xl shadow-sm border border-slate-200">
            <div className="w-24 h-24 mb-6 mx-auto bg-blue-50 text-blue-500 rounded-full flex items-center justify-center">
              <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"></path>
              </svg>
            </div>
            <h2 className="text-3xl font-bold text-slate-800 mb-4">Your Gallery is Empty</h2>
            <p className="text-slate-600 text-lg mb-8 max-w-md mx-auto">You haven't generated any images yet. Head over to the image generator and bring your ideas to life.</p>
            <Link to="/promptinput">
              <button className="px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-full font-semibold shadow-lg hover:shadow-blue-500/30 transform hover:-translate-y-0.5 transition-all duration-300">
                Start Generating Images
              </button>
            </Link>
          </div>
        ) : (
          <ImageGallery images={gallery} />
        )}
      </div>
    </div>
  );
};

export default Gallery;
