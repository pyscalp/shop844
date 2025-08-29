import React, { useEffect, useCallback } from 'react';
    import { motion, AnimatePresence } from 'framer-motion';
    import { X, ChevronLeft, ChevronRight } from 'lucide-react';

    /**
     * @param {Object} props
     * @param {string | null} props.selectedImage - The URL of the currently selected image, or null if no image is selected.
     * @param {string} props.selectedImageAlt - The alt text for the selected image.
     * @param {() => void} props.onClose - Function to call when the lightbox should close.
     * @param {() => void} props.onPrev - Function to navigate to the previous image.
     * @param {() => void} props.onNext - Function to navigate to the next image.
     */
    function Lightbox({ selectedImage, selectedImageAlt, onClose, onPrev, onNext }) {
      const handleKeyDown = useCallback((e) => {
        if (e.key === 'Escape') {
          onClose();
        } else if (e.key === 'ArrowLeft') {
          onPrev();
        } else if (e.key === 'ArrowRight') {
          onNext();
        }
      }, [onClose, onPrev, onNext]);

      useEffect(() => {
        if (typeof window !== 'undefined') {
          if (selectedImage) {
            document.body.style.overflow = 'hidden';
            window.addEventListener('keydown', handleKeyDown);
          } else {
            document.body.style.overflow = 'unset';
            window.removeEventListener('keydown', handleKeyDown);
          }
        }
        return () => {
          if (typeof window !== 'undefined') {
            document.body.style.overflow = 'unset';
            window.removeEventListener('keydown', handleKeyDown);
          }
        };
      }, [selectedImage, handleKeyDown]);

      const backdropVariants = {
        hidden: { opacity: 0 },
        visible: { opacity: 1 },
      };

      const imageVariants = {
        hidden: { scale: 0.8, opacity: 0 },
        visible: { scale: 1, opacity: 1, transition: { duration: 0.3 } },
        exit: { scale: 0.8, opacity: 0, transition: { duration: 0.2 } },
      };

      return (
        <AnimatePresence>
          {selectedImage && (
            <motion.div
              className="fixed inset-0 bg-black bg-opacity-80 flex items-center justify-center z-[9999]"
              variants={backdropVariants}
              initial="hidden"
              animate="visible"
              exit="hidden"
              onClick={onClose}
            >
              <motion.div
                className="relative max-w-4xl max-h-[90vh] p-4"
                onClick={(e) => e.stopPropagation()} // Prevent closing when clicking on the image container
                variants={imageVariants}
              >
                <button
                  onClick={onClose}
                  className="absolute top-4 right-4 text-white hover:text-gray-300 transition-colors duration-200 z-10"
                  aria-label="Close lightbox"
                >
                  <X className="w-8 h-8" />
                </button>

                <img
                  src={selectedImage}
                  alt={selectedImageAlt}
                  className="max-w-full max-h-[80vh] object-contain rounded-lg shadow-lg"
                  loading="lazy"
                />

                <button
                  onClick={onPrev}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-white hover:text-gray-300 transition-colors duration-200 p-2 rounded-full bg-black bg-opacity-50"
                  aria-label="Previous image"
                >
                  <ChevronLeft className="w-8 h-8" />
                </button>
                <button
                  onClick={onNext}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-white hover:text-gray-300 transition-colors duration-200 p-2 rounded-full bg-black bg-opacity-50"
                  aria-label="Next image"
                >
                  <ChevronRight className="w-8 h-8" />
                </button>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      );
    }

    export default Lightbox;