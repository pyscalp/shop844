import React from 'react';
    import { motion } from 'framer-motion';
    import ServiceCard from '../components/ServiceCard';
    import { services } from '../utils/data';

    function Services() {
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
        <div className="pt-16 pb-12 bg-light">
          <div className="container mx-auto px-4">
            <motion.h1
              className="text-4xl font-bold text-center text-gray-800 mb-12"
              initial={{ opacity: 0, y: -50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              Layanan Kami
            </motion.h1>

            <motion.section
              className="mb-16"
              variants={sectionVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
            >
              <p className="text-lg text-gray-600 text-center mb-12 max-w-3xl mx-auto">
                Toko Cicadas berkomitmen untuk menyediakan beragam layanan dan produk berkualitas tinggi yang dirancang untuk memenuhi setiap kebutuhan Anda. Dari kebutuhan sehari-hari hingga layanan khusus, kami hadir untuk memudahkan hidup Anda.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {services.map((service) => (
                  <ServiceCard
                    key={service.id}
                    name={service.name}
                    description={service.description}
                    icon={service.icon}
                    price={service.price}
                    features={service.features}
                  />
                ))}
              </div>
            </motion.section>
          </div>
        </div>
      );
    }

    export default Services;