import React from 'react';
    import { motion } from 'framer-motion';
    import { useForm } from 'react-hook-form';
    import Input from '../components/Input';
    import Textarea from '../components/Textarea';
    import Button from '../components/Button';
    import { Mail, Phone, MapPin } from 'lucide-react';
    import { companyInfo } from '../utils/data';

    function Contact() {
      const { register, handleSubmit, formState: { errors }, reset } = useForm();

      const onSubmit = (data) => {
        console.log("Form submitted:", data);
        alert("Pesan Anda telah terkirim! Kami akan segera menghubungi Anda.");
        reset(); // Reset form after submission
      };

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

      const itemVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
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
              Hubungi Kami
            </motion.h1>

            <motion.section
              className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16"
              variants={sectionVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
            >
              {/* Contact Form */}
              <motion.div variants={itemVariants} className="bg-white p-8 rounded-lg shadow-md">
                <h2 className="text-2xl font-semibold text-gray-800 mb-6">Kirim Pesan kepada Kami</h2>
                <form onSubmit={handleSubmit(onSubmit)}>
                  <Input
                    id="name"
                    label="Nama Lengkap"
                    type="text"
                    placeholder="Nama Anda"
                    register={register('name', { required: 'Nama lengkap wajib diisi' })}
                    error={errors.name}
                  />
                  <Input
                    id="email"
                    label="Email"
                    type="email"
                    placeholder="email@contoh.com"
                    register={register('email', {
                      required: 'Email wajib diisi',
                      pattern: {
                        value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,4}$/,
                        message: 'Format email tidak valid'
                      }
                    })}
                    error={errors.email}
                  />
                  <Input
                    id="subject"
                    label="Subjek"
                    type="text"
                    placeholder="Subjek pesan Anda"
                    register={register('subject', { required: 'Subjek wajib diisi' })}
                    error={errors.subject}
                  />
                  <Textarea
                    id="message"
                    label="Pesan Anda"
                    placeholder="Tulis pesan Anda di sini..."
                    register={register('message', { required: 'Pesan wajib diisi' })}
                    error={errors.message}
                  />
                  <Button type="submit" variant="primary" size="large" className="w-full">
                    Kirim Pesan
                  </Button>
                </form>
              </motion.div>

              {/* Contact Info & Map */}
              <motion.div variants={itemVariants} className="bg-white p-8 rounded-lg shadow-md">
                <h2 className="text-2xl font-semibold text-gray-800 mb-6">Informasi Kontak</h2>
                <div className="space-y-6 text-gray-700 text-lg">
                  <div className="flex items-center">
                    <MapPin className="w-6 h-6 text-primary-500 mr-4 flex-shrink-0" />
                    <span>{companyInfo.address}</span>
                  </div>
                  <div className="flex items-center">
                    <Phone className="w-6 h-6 text-primary-500 mr-4 flex-shrink-0" />
                    <span>{companyInfo.phone}</span>
                  </div>
                  <div className="flex items-center">
                    <Mail className="w-6 h-6 text-primary-500 mr-4 flex-shrink-0" />
                    <span>{companyInfo.email}</span>
                  </div>
                </div>

                <h3 className="text-xl font-semibold text-gray-800 mt-10 mb-4">Lokasi Kami</h3>
                <div className="w-full h-64 bg-gray-200 rounded-lg overflow-hidden flex items-center justify-center text-gray-500 text-center">
                  {/* Placeholder for Google Maps iframe */}
                  <p>Peta Lokasi (Google Maps Embed)</p>
                  {/* Example of how to embed (replace with actual map URL): */}
                  {/* <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3960.9859200000004!2d107.61864!3d-6.89709!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e68e64b8a2a2a2a%3A0x2a2a2a2a2a2a2a2a!2sJl.%20Cicadas%20Raya%20No.123%2C%20Bandung%2C%20Jawa%20Barat!5e0!3m2!1sen!2sid!4v1678901234567!5m2!1sen!2sid"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen=""
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Google Maps Location"
                  ></iframe> */}
                </div>
              </motion.div>
            </motion.section>
          </div>
        </div>
      );
    }

    export default Contact;