import React from 'react';

const ImageGallery = ({ images }) => {
  if (!images || images.length === 0) return null;

  return (
    <div className="w-full flex flex-col items-center animate-fadeInUp">
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 w-full">
        {images.map((item, index) => (
          <div key={index} className="relative group rounded-3xl overflow-hidden glass-panel hover:shadow-[0_0_30px_rgba(59,130,246,0.3)] transition-all duration-500 transform hover:-translate-y-2">
            <img src={item.url} alt={item.prompt} className="w-full aspect-square object-cover transition-transform duration-700 group-hover:scale-110" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-6">
              <p className="text-white text-sm font-medium line-clamp-2 mb-4 leading-relaxed">{item.prompt}</p>
              <a href={item.url} download={`gallery-image-${index}.jpg`} className="self-start px-5 py-2 bg-white/10 backdrop-blur-md border border-white/20 text-white text-xs font-semibold rounded-full hover:bg-white/20 transition-all shadow-lg flex items-center gap-2">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"></path></svg>
                Save
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ImageGallery;