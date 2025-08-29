import React from 'react';
    import { motion } from 'framer-motion';
    import Hero from '../components/Hero';
    import Button from '../components/Button';
    import ServiceCard from '../components/ServiceCard';
    import TestimonialCard from '../components/TestimonialCard';
    import { services, testimonials, companyInfo } from '../utils/data';
    import { Link } from 'react-router-dom';
    import { ArrowRight } from 'lucide-react';

    function Home() {
      const sectionVariants = {
        hidden: { opacity: 0, y: 50 },
        visible: {
          opacity: 1,
          y: 0,
          transition: {
            duration: 0.8,
            ease: "easeOut",
            staggerChildren: 0.2,
          },
        },
      };

      return (
        <>
          <Hero />

          {/* Services Preview Section */}
          <motion.section
            className="py-16 bg-light"
            variants={sectionVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
          >
            <div className="container mx-auto px-4 text-center">
              <h2 className="text-3xl font-bold text-gray-800 mb-4">Layanan Unggulan Kami</h2>
              <p className="text-lg text-gray-600 mb-12 max-w-2xl mx-auto">
                Kami menyediakan berbagai produk dan layanan untuk memenuhi kebutuhan sehari-hari Anda.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {services.slice(0, 3).map((service) => (
                  <ServiceCard
                    key={service.id}
                    name={service.name}
                    description={service.description}
                    icon={service.icon}
                  />
                ))}
              </div>
              <div className="mt-12">
                <Link to="/services">
                  <Button variant="primary" size="large">
                    Lihat Semua Layanan <ArrowRight className="inline-block ml-2 w-5 h-5" />
                  </Button>
                </Link>
              </div>
            </div>
          </motion.section>

          {/* Testimonials Section */}
          <motion.section
            className="py-16 bg-white"
            variants={sectionVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
          >
            <div className="container mx-auto px-4 text-center">
              <h2 className="text-3xl font-bold text-gray-800 mb-4">Apa Kata Pelanggan Kami?</h2>
              <p className="text-lg text-gray-600 mb-12 max-w-2xl mx-auto">
                Kepuasan Anda adalah prioritas kami. Dengarkan pengalaman mereka yang telah merasakan layanan terbaik dari Toko Cicadas.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {testimonials.map((testimonial) => (
                  <TestimonialCard
                    key={testimonial.id}
                    quote={testimonial.quote}
                    author={testimonial.author}
                    role={testimonial.role}
                  />
                ))}
              </div>
            </div>
          </motion.section>

          {/* Call to Action Section */}
          <motion.section
            className="py-20 bg-primary-500 text-white text-center"
            variants={sectionVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
          >
            <div className="container mx-auto px-4">
              <h2 className="text-3xl sm:text-4xl font-bold mb-4">Siap Berbelanja dengan Nyaman?</h2>
              <p className="text-xl opacity-90 mb-8 max-w-3xl mx-auto">
                Kunjungi Toko Cicadas sekarang dan temukan semua kebutuhan Anda dalam satu tempat.
              </p>
              <Link to="/contact">
                <Button variant="secondary" size="large">
                  Kunjungi Toko Kami
                </Button>
              </Link>
            </div>
          </motion.section>
        </>
      );
    }

    export default Home;