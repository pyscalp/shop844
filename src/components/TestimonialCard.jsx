import React from 'react';
    import Card from './Card';
    import { Quote } from 'lucide-react';

    /**
     * @param {Object} props
     * @param {string} props.quote - The testimonial quote.
     * @param {string} props.author - The author's name.
     * @param {string} props.role - The author's role/description.
     */
    function TestimonialCard({ quote, author, role }) {
      return (
        <Card animate={true} className="relative p-8">
          <Quote className="absolute top-4 left-4 w-8 h-8 text-primary-200 opacity-50" />
          <p className="text-gray-700 italic mb-4 text-lg leading-relaxed">"{quote}"</p>
          <div className="text-right">
            <p className="font-semibold text-primary-700">- {author}</p>
            <p className="text-gray-500 text-sm">{role}</p>
          </div>
        </Card>
      );
    }

    export default TestimonialCard;