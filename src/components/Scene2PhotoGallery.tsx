import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Camera, X, MapPin, Calendar, ZoomIn, ArrowRight } from 'lucide-react';
import type { PhotoItem } from '../data/birthdayData';
import { soundFx } from '../utils/soundEffects';


interface Scene2Props {
  photos: PhotoItem[];
  onNext: () => void;
}

export const Scene2PhotoGallery: React.FC<Scene2Props> = ({ photos, onNext }) => {
  const [selectedPhoto, setSelectedPhoto] = useState<PhotoItem | null>(null);

  const handlePhotoClick = (photo: PhotoItem) => {
    soundFx.playPop();
    setSelectedPhoto(photo);
  };

  const closeModal = () => {
    soundFx.playPop();
    setSelectedPhoto(null);
  };

  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-center p-4 sm:p-8 pt-24 pb-20 relative z-10">
      
      {/* Title Header */}
      <div className="max-w-4xl w-full mx-auto text-center mb-10 space-y-3">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs sm:text-sm font-medium">
          <Camera className="w-4 h-4 text-rose-400" />
          <span>Our Precious Memory Snapshots</span>
        </div>
        <h2 className="text-3xl sm:text-5xl font-bold font-serif text-white tracking-tight">
          Moments Frozen in Time ❤️
        </h2>
        <p className="text-slate-300 text-sm sm:text-base max-w-md mx-auto">
          Tap on any Polaroid snapshot to relive the memory and read the little story behind it.
        </p>
      </div>

      {/* Polaroid Snapshot Grid (Staggered & Rotated) */}
      <div className="max-w-6xl w-full mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 sm:gap-8 px-2">
        {photos.map((photo, idx) => (
          <motion.div
            key={photo.id}
            initial={{ opacity: 0, y: 30, rotate: 0 }}
            animate={{ opacity: 1, y: 0, rotate: photo.rotation }}
            whileHover={{ scale: 1.06, rotate: 0, zIndex: 20 }}
            transition={{ duration: 0.4, delay: idx * 0.08 }}
            onClick={() => handlePhotoClick(photo)}
            className="bg-slate-100 text-slate-900 p-3 sm:p-4 rounded-xl shadow-2xl hover:shadow-rose-500/20 cursor-pointer group transition-all duration-300 relative transform"
          >
            {/* Tape Effect on Polaroid top */}
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-16 h-6 bg-amber-100/60 border border-amber-300/40 rotate-1 shadow-xs pointer-events-none z-10" />

            {/* Photo Container */}
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg bg-slate-200">
              <img
                src={photo.url}
                alt={photo.caption}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-slate-950/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <div className="p-2 rounded-full bg-white/80 text-rose-600 shadow-md">
                  <ZoomIn className="w-5 h-5" />
                </div>
              </div>
            </div>

            {/* Polaroid Bottom Caption */}
            <div className="pt-3 pb-1 text-center font-handwriting text-xl sm:text-2xl text-slate-800 font-semibold tracking-wide truncate">
              {photo.caption}
            </div>
          </motion.div>
        ))}
      </div>

      {/* Lightbox Modal Popup */}
      <AnimatePresence>
        {selectedPhoto && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              className="bg-slate-900 border border-rose-500/30 p-4 sm:p-6 rounded-3xl max-w-xl w-full shadow-2xl relative space-y-4 text-white overflow-hidden"
            >
              {/* Close Button */}
              <button
                onClick={closeModal}
                className="absolute top-4 right-4 p-2 rounded-full bg-slate-800/80 text-slate-300 hover:text-white hover:bg-rose-600 transition-colors z-20 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              {/* High-res Image */}
              <div className="relative aspect-[4/3] w-full rounded-2xl overflow-hidden bg-slate-950 border border-slate-800">
                <img
                  src={selectedPhoto.url}
                  alt={selectedPhoto.caption}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Caption & Details */}
              <div className="space-y-2 text-center pt-2">
                <h3 className="text-2xl sm:text-3xl font-serif font-bold text-rose-300">
                  {selectedPhoto.caption}
                </h3>
                
                <div className="flex items-center justify-center gap-4 text-xs sm:text-sm text-slate-400">
                  {selectedPhoto.date && (
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 text-rose-400" />
                      {selectedPhoto.date}
                    </span>
                  )}
                  {selectedPhoto.location && (
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-amber-400" />
                      {selectedPhoto.location}
                    </span>
                  )}
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Next Scene Button */}
      <div className="mt-12 text-center">
        <button
          onClick={() => { soundFx.playPop(); onNext(); }}
          className="inline-flex items-center gap-3 px-8 py-4 text-base sm:text-lg font-semibold text-white bg-gradient-to-r from-rose-500 to-pink-600 rounded-full shadow-xl hover:scale-105 active:scale-95 transition-all duration-300 cursor-pointer"
        >
          <span>"Why I Love You" 💌</span>
          <ArrowRight className="w-5 h-5" />
        </button>
      </div>

    </div>
  );
};
