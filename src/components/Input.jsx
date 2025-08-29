import React from 'react';

    /**
     * @param {Object} props
     * @param {string} props.id - Unique ID for the input.
     * @param {string} props.label - Label text for the input.
     * @param {string} props.type - Input type (e.g., 'text', 'email', 'password').
     * @param {string} [props.placeholder=''] - Placeholder text.
     * @param {Object} [props.register] - React Hook Form register object.
     * @param {Object} [props.error] - React Hook Form error object for this input.
     * @param {string} [props.className=''] - Additional CSS classes.
     */
    function Input({ id, label, type, placeholder = '', register, error, className = '' }) {
      return (
        <div className={`mb-4 ${className}`}>
          <label htmlFor={id} className="block text-gray-700 text-sm font-bold mb-2">
            {label}
          </label>
          <input
            type={type}
            id={id}
            placeholder={placeholder}
            className={`shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline focus:border-primary-500 ${error ? 'border-red-500' : ''}`}
            {...register}
          />
          {error && <p className="text-red-500 text-xs italic mt-1">{error.message}</p>}
        </div>
      );
    }

    export default Input;