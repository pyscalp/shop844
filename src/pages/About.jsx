import React from 'react';
    import { motion } from 'framer-motion';
    import Card from '../components/Card';
    import TeamMemberCard from '../components/TeamMemberCard';
    import { companyInfo, teamMembers } from '../utils/data';
    import * as LucideIcons from 'lucide-react';

    function About() {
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
              Tentang Toko Cicadas
            </motion.h1>

            {/* Company Story */}
            <motion.section
              className="mb-16"
              variants={sectionVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
            >
              <Card className="p-8">
                <h2 className="text-3xl font-semibold text-gray-800 mb-6 text-center">Kisah Kami</h2>
                <p className="text-lg text-gray-700 leading-relaxed mb-4">
                  {companyInfo.description}
                </p>
                <p className="text-lg text-gray-700 leading-relaxed">
                  Sejak didirikan pada tahun 2005, Toko Cicadas telah tumbuh menjadi bagian integral dari komunitas lokal. Kami memulai dengan visi sederhana: menyediakan akses mudah ke produk berkualitas tinggi dan layanan yang ramah bagi setiap keluarga. Dedikasi kami terhadap kepuasan pelanggan dan komitmen terhadap inovasi telah memungkinkan kami untuk terus berkembang dan beradaptasi dengan kebutuhan yang berubah.
                </p>
              </Card>
            </motion.section>

            {/* Mission & Values */}
            <motion.section
              className="mb-16 grid grid-cols-1 md:grid-cols-2 gap-8"
              variants={sectionVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
            >
              <Card className="p-8">
                <h2 className="text-3xl font-semibold text-gray-800 mb-6 text-center">Misi Kami</h2>
                <p className="text-lg text-gray-700 leading-relaxed">
                  {companyInfo.mission}
                </p>
              </Card>
              <Card className="p-8">
                <h2 className="text-3xl font-semibold text-gray-800 mb-6 text-center">Nilai-Nilai Kami</h2>
                <div className="space-y-4">
                  {companyInfo.values.map((value, index) => {
                    const IconComponent = LucideIcons[value.icon];
                    return (
                      <motion.div key={index} className="flex items-start" variants={itemVariants}>
                        {IconComponent && <IconComponent className="w-8 h-8 text-primary-500 mr-4 flex-shrink-0" />}
                        <div>
                          <h3 className="text-xl font-semibold text-gray-800">{value.name}</h3>
                          <p className="text-gray-600 text-md">{value.description}</p>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              </Card>
            </motion.section>

            {/* Our Team */}
            <motion.section
              className="mb-16"
              variants={sectionVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
            >
              <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">Tim Kami</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {teamMembers.map((member) => (
                  <TeamMemberCard
                    key={member.id}
                    name={member.name}
                    role={member.role}
                    bio={member.bio}
                    image={member.image}
                  />
                ))}
              </div>
            </motion.section>
          </div>
        </div>
      );
    }

    export default About;