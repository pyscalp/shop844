import React, { useState } from 'react';
    import { motion } from 'framer-motion';
    import { galleryItems } from '../utils/data';
    import Lightbox from '../components/Lightbox';

    function Gallery() {
      const [selectedImage, setSelectedImage] = useState(null);
      const [selectedImageAlt, setSelectedImageAlt] = useState('');
      const [currentImageIndex, setCurrentImageIndex] = useState(0);
      const [filter, setFilter] = useState('all');

      const categories = ['all', ...new Set(galleryItems.map(item => item.category))];

      const filteredItems = filter === 'all'
        ? galleryItems
        : galleryItems.filter(item => item.category === filter);

      const openLightbox = (imageSrc, altText, index) => {
        setSelectedImage(imageSrc);
        setSelectedImageAlt(altText);
        setCurrentImageIndex(index);
      };

      const closeLightbox = () => {
        setSelectedImage(null);
        setSelectedImageAlt('');
        setCurrentImageIndex(0);
      };

      const navigateImage = (direction) => {
        const newIndex = (currentImageIndex + direction + filteredItems.length) % filteredItems.length;
        setCurrentImageIndex(newIndex);
        setSelectedImage(filteredItems[newIndex].src);
        setSelectedImageAlt(filteredItems[newIndex].alt);
      };

      const sectionVariants = {
        hidden: { opacity: 0, y: 50 },
        visible: {
          opacity: 1,
          y: 0,
          transition: {
            duration: 0.8,
            ease: "easeOut",
            staggerChildren: 0.1,
          },
        },
      };

      const itemVariants = {
        hidden: { opacity: 0, scale: 0.9 },
        visible: { opacity: 1, scale: 1, transition: { duration: 0.5 } },
      };

      return (
        <div className="pt-16 pb-12 bg-light">
          <div className="container mx-auto px-4">
            <motion.h1
              className="text-4xl font-bold text-center text-gray-800 mb-12"
              initial={{ opacity: 0, y: -50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              Galeri Toko Cicadas
            </motion.h1>

            <motion.section
              className="mb-16"
              variants={sectionVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
            >
              <p className="text-lg text-gray-600 text-center mb-12 max-w-3xl mx-auto">
                Jelajahi visual Toko Cicadas, dari produk unggulan hingga suasana toko yang nyaman dan ramah.
              </p>

              {/* Category Filter */}
              <div className="flex flex-wrap justify-center gap-4 mb-12">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setFilter(cat)}
                    className={`px-6 py-2 rounded-full text-lg font-medium transition-colors duration-300
                      ${filter === cat
                        ? 'bg-primary-500 text-white shadow-md'
                        : 'bg-gray-200 text-gray-700 hover:bg-primary-100 hover:text-primary-700'
                      }`}
                  >
                    {cat === 'all' ? 'Semua' : cat}
                  </button>
                ))}
              </div>

              {/* Gallery Grid */}
              <motion.div
                className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6"
                variants={sectionVariants}
              >
                {filteredItems.map((item, index) => (
                  <motion.div
                    key={item.id}
                    className="relative group cursor-pointer overflow-hidden rounded-lg shadow-md"
                    variants={itemVariants}
                    onClick={() => openLightbox(item.src, item.alt, index)}
                  >
                    <img
                      src={item.src}
                      alt={item.alt}
                      className="w-full h-64 object-cover transform group-hover:scale-105 transition-transform duration-500 ease-in-out"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <p className="text-white text-lg font-semibold text-center px-4">{item.alt}</p>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </motion.section>
          </div>

          <Lightbox
            selectedImage={selectedImage}
            selectedImageAlt={selectedImageAlt}
            onClose={closeLightbox}
            onPrev={() => navigateImage(-1)}
            onNext={() => navigateImage(1)}
          />
        </div>
      );
    }

    export default Gallery;