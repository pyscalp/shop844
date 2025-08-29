import React from 'react';

    /**
     * @param {Object} props
     * @param {string} props.id - Unique ID for the textarea.
     * @param {string} props.label - Label text for the textarea.
     * @param {string} [props.placeholder=''] - Placeholder text.
     * @param {Object} [props.register] - React Hook Form register object.
     * @param {Object} [props.error] - React Hook Form error object for this textarea.
     * @param {string} [props.className=''] - Additional CSS classes.
     */
    function Textarea({ id, label, placeholder = '', register, error, className = '' }) {
      return (
        <div className={`mb-4 ${className}`}>
          <label htmlFor={id} className="block text-gray-700 text-sm font-bold mb-2">
            {label}
          </label>
          <textarea
            id={id}
            placeholder={placeholder}
            rows="5"
            className={`shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline focus:border-primary-500 ${error ? 'border-red-500' : ''}`}
            {...register}
          ></textarea>
          {error && <p className="text-red-500 text-xs italic mt-1">{error.message}</p>}
        </div>
      );
    }

    export default Textarea;