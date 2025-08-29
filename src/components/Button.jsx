import React from 'react';
    import { motion } from 'framer-motion';

    /**
     * @param {Object} props
     * @param {'primary' | 'secondary' | 'outline'} props.variant - The button style variant.
     * @param {'small' | 'medium' | 'large'} [props.size='medium'] - The button size.
     * @param {string} [props.className=''] - Additional CSS classes.
     * @param {React.ReactNode} props.children - The content of the button.
     * @param {boolean} [props.disabled=false] - Whether the button is disabled.
     * @param {() => void} [props.onClick] - Click handler.
     * @param {'button' | 'submit' | 'reset'} [props.type='button'] - Button type.
     */
    function Button({ variant, size = 'medium', className = '', children, disabled = false, onClick, type = 'button' }) {
      const baseStyles = "font-medium rounded-md transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2";

      const variantStyles = {
        primary: "bg-primary-500 text-white hover:bg-primary-600 focus:ring-primary-500",
        secondary: "bg-accent-500 text-dark hover:bg-accent-600 focus:ring-accent-500",
        outline: "bg-transparent border border-primary-500 text-primary-500 hover:bg-primary-500 hover:text-white focus:ring-primary-500",
      };

      const sizeStyles = {
        small: "px-3 py-1.5 text-sm",
        medium: "px-4 py-2 text-base",
        large: "px-6 py-3 text-lg",
      };

      return (
        <motion.button
          whileHover={{ scale: disabled ? 1 : 1.05 }}
          whileTap={{ scale: disabled ? 1 : 0.95 }}
          className={`${baseStyles} ${variantStyles[variant]} ${sizeStyles[size]} ${disabled ? 'opacity-50 cursor-not-allowed' : ''} ${className}`}
          onClick={onClick}
          disabled={disabled}
          type={type}
        >
          {children}
        </motion.button>
      );
    }

    export default Button;