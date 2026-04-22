import React from 'react';

const ImageGallery = ({ images }) => {
  if (!images || images.length === 0) return null;

  return (
    <div className="w-full flex flex-col items-center animate-fadeInUp">
      <h3 className="text-2xl font-bold text-blue-950 mb-6">Your Previous Creations</h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 w-full">
        {images.map((item, index) => (
          <div key={index} className="relative group rounded-2xl overflow-hidden shadow-md border border-slate-200 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
            <img src={item.url} alt={item.prompt} className="w-full aspect-square object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
              <p className="text-white text-sm font-medium line-clamp-2 mb-3">{item.prompt}</p>
              <a href={item.url} download={`gallery-image-${index}.jpg`} className="self-start px-4 py-1.5 bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold rounded-full transition shadow-lg">
                Download
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ImageGallery;