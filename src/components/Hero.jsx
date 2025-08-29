import React from 'react';
    import { motion } from 'framer-motion';
    import Button from './Button';
    import { Link } from 'react-router-dom';
    import { companyInfo } from '../utils/data';

    function Hero() {
      const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
          opacity: 1,
          transition: {
            staggerChildren: 0.3,
          },
        },
      };

      const itemVariants = {
        hidden: { opacity: 0, y: 50 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } },
      };

      return (
        <section
          className="relative h-screen flex items-center justify-center text-center text-white overflow-hidden"
          style={{
            backgroundImage: `url('/images/hero-bg.svg')`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundRepeat: 'no-repeat',
          }}
        >
          {/* Overlay for better text readability */}
          <div className="absolute inset-0 bg-primary-500 bg-opacity-70"></div>

          <motion.div
            className="relative z-10 max-w-4xl mx-auto px-4"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            <motion.h1
              className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-4 leading-tight"
              variants={itemVariants}
            >
              Selamat Datang di <span className="text-accent-300">Toko Cicadas</span>
            </motion.h1>
            <motion.p
              className="text-lg sm:text-xl lg:text-2xl mb-8 opacity-90"
              variants={itemVariants}
            >
              {companyInfo.tagline}
            </motion.p>
            <motion.div variants={itemVariants}>
              <Link to="/services">
                <Button variant="secondary" size="large" className="mr-4">
                  Lihat Layanan Kami
                </Button>
              </Link>
              <Link to="/contact">
                <Button variant="outline" size="large">
                  Hubungi Kami
                </Button>
              </Link>
            </motion.div>
          </motion.div>
        </section>
      );
    }

    export default Hero;