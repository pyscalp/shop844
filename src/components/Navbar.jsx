import React, { useState } from 'react';
    import { Link, NavLink } from 'react-router-dom';
    import { Menu, X } from 'lucide-react';
    import { motion } from 'framer-motion';

    function Navbar() {
      const [isOpen, setIsOpen] = useState(false);

      const toggleMenu = () => {
        setIsOpen(!isOpen);
      };

      const navLinks = [
        { name: 'Beranda', path: '/' },
        { name: 'Tentang Kami', path: '/about' },
        { name: 'Layanan', path: '/services' },
        { name: 'Galeri', path: '/gallery' },
        { name: 'Kontak', path: '/contact' },
      ];

      const menuVariants = {
        hidden: { opacity: 0, y: -50 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
      };

      const mobileMenuVariants = {
        hidden: { opacity: 0, x: "100%" },
        visible: { opacity: 1, x: 0, transition: { duration: 0.3, ease: "easeOut" } },
      };

      return (
        <motion.nav
          className="bg-white shadow-md sticky top-0 z-50"
          initial="hidden"
          animate="visible"
          variants={menuVariants}
        >
          <div className="container mx-auto px-4 py-4 flex justify-between items-center">
            <Link to="/" className="flex items-center">
              <img src="/images/logo.svg" alt="Toko Cicadas Logo" className="h-8 w-auto mr-2" />
              <span className="text-2xl font-bold text-primary-700">Toko Cicadas</span>
            </Link>

            {/* Desktop Menu */}
            <div className="hidden md:flex space-x-6">
              {navLinks.map((link) => (
                <NavLink
                  key={link.name}
                  to={link.path}
                  className={({ isActive }) =>
                    isActive ? 'nav-link-active' : 'nav-link-inactive'
                  }
                >
                  {link.name}
                </NavLink>
              ))}
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden">
              <button onClick={toggleMenu} aria-label="Toggle navigation menu">
                {isOpen ? <X className="w-7 h-7 text-gray-700" /> : <Menu className="w-7 h-7 text-gray-700" />}
              </button>
            </div>
          </div>

          {/* Mobile Menu Overlay */}
          {isOpen && (
            <motion.div
              className="md:hidden bg-white absolute top-full left-0 w-full shadow-lg pb-4"
              initial="hidden"
              animate="visible"
              exit="hidden"
              variants={mobileMenuVariants}
            >
              <ul className="flex flex-col items-center space-y-4">
                {navLinks.map((link) => (
                  <li key={link.name}>
                    <NavLink
                      to={link.path}
                      onClick={toggleMenu}
                      className={({ isActive }) =>
                        isActive ? 'nav-link-active text-lg' : 'nav-link-inactive text-lg'
                      }
                    >
                      {link.name}
                    </NavLink>
                  </li>
                ))}
              </ul>
            </motion.div>
          )}
        </motion.nav>
      );
    }

    export default Navbar;