import React from 'react';
    import { motion } from 'framer-motion';

    /**
     * @param {Object} props
     * @param {React.ReactNode} props.children - The content of the card.
     * @param {string} [props.className=''] - Additional CSS classes.
     * @param {boolean} [props.animate=false] - Whether to apply fade-in animation.
     */
    function Card({ children, className = '', animate = false }) {
      const cardVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
      };

      return (
        <motion.div
          className={`bg-white rounded-lg shadow-md p-6 ${className}`}
          variants={animate ? cardVariants : undefined}
          initial={animate ? "hidden" : undefined}
          whileInView={animate ? "visible" : undefined}
          viewport={animate ? { once: true, amount: 0.3 } : undefined}
        >
          {children}
        </motion.div>
      );
    }

    export default Card;