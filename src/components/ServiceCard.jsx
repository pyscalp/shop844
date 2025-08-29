import React from 'react';
    import Card from './Card';
    import * as LucideIcons from 'lucide-react'; // Import all icons

    /**
     * @param {Object} props
     * @param {string} props.name - Service name.
     * @param {string} props.description - Service description.
     * @param {string} props.icon - Lucide icon name (e.g., "Home", "Package").
     * @param {string} [props.price] - Optional price string.
     * @param {string[]} [props.features] - Optional list of features.
     */
    function ServiceCard({ name, description, icon, price, features }) {
      const IconComponent = LucideIcons[icon];

      return (
        <Card animate={true} className="text-center">
          <div className="flex justify-center mb-4">
            {IconComponent && <IconComponent className="w-12 h-12 text-primary-500" />}
          </div>
          <h3 className="text-xl font-semibold text-gray-800 mb-2">{name}</h3>
          <p className="text-gray-600 mb-4">{description}</p>
          {price && (
            <p className="text-primary-600 font-bold text-lg mb-2">{price}</p>
          )}
          {features && features.length > 0 && (
            <ul className="text-gray-500 text-sm list-disc list-inside">
              {features.map((feature, index) => (
                <li key={index}>{feature}</li>
              ))}
            </ul>
          )}
        </Card>
      );
    }

    export default ServiceCard;