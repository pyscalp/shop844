import React from 'react';
    import { Link } from 'react-router-dom';
    import { Mail, Phone, MapPin, Facebook, Instagram, Twitter } from 'lucide-react';
    import { companyInfo } from '../utils/data';

    function Footer() {
      return (
        <footer className="bg-dark text-gray-300 py-10">
          <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8">
            {/* About Us */}
            <div>
              <h3 className="text-lg font-semibold text-white mb-4">Tentang Kami</h3>
              <p className="text-sm">{companyInfo.description.substring(0, 150)}...</p>
              <Link to="/about" className="text-primary-400 hover:underline text-sm mt-2 block">Baca Selengkapnya</Link>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="text-lg font-semibold text-white mb-4">Tautan Cepat</h3>
              <ul className="space-y-2 text-sm">
                <li><Link to="/" className="hover:text-primary-400 transition-colors duration-200">Beranda</Link></li>
                <li><Link to="/about" className="hover:text-primary-400 transition-colors duration-200">Tentang Kami</Link></li>
                <li><Link to="/services" className="hover:text-primary-400 transition-colors duration-200">Layanan</Link></li>
                <li><Link to="/gallery" className="hover:text-primary-400 transition-colors duration-200">Galeri</Link></li>
                <li><Link to="/contact" className="hover:text-primary-400 transition-colors duration-200">Kontak</Link></li>
              </ul>
            </div>

            {/* Contact Info */}
            <div>
              <h3 className="text-lg font-semibold text-white mb-4">Hubungi Kami</h3>
              <ul className="space-y-2 text-sm">
                <li className="flex items-center">
                  <MapPin className="w-4 h-4 mr-2 text-primary-400" />
                  <span>{companyInfo.address}</span>
                </li>
                <li className="flex items-center">
                  <Phone className="w-4 h-4 mr-2 text-primary-400" />
                  <span>{companyInfo.phone}</span>
                </li>
                <li className="flex items-center">
                  <Mail className="w-4 h-4 mr-2 text-primary-400" />
                  <span>{companyInfo.email}</span>
                </li>
              </ul>
            </div>

            {/* Social Media */}
            <div>
              <h3 className="text-lg font-semibold text-white mb-4">Ikuti Kami</h3>
              <div className="flex space-x-4">
                <a href="#" aria-label="Facebook" className="text-gray-300 hover:text-primary-400 transition-colors duration-200">
                  <Facebook className="w-6 h-6" />
                </a>
                <a href="#" aria-label="Instagram" className="text-gray-300 hover:text-primary-400 transition-colors duration-200">
                  <Instagram className="w-6 h-6" />
                </a>
                <a href="#" aria-label="Twitter" className="text-gray-300 hover:text-primary-400 transition-colors duration-200">
                  <Twitter className="w-6 h-6" />
                </a>
              </div>
            </div>
          </div>

          <div className="border-t border-gray-700 mt-10 pt-6 text-center text-sm text-gray-500">
            &copy; {new Date().getFullYear()} Toko Cicadas. All rights reserved.
          </div>
        </footer>
      );
    }

    export default Footer;