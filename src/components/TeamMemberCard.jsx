import React from 'react';
    import Card from './Card';

    /**
     * @param {Object} props
     * @param {string} props.name - Member's name.
     * @param {string} props.role - Member's role.
     * @param {string} props.bio - Member's short biography.
     * @param {string} props.image - Path to member's image.
     */
    function TeamMemberCard({ name, role, bio, image }) {
      return (
        <Card animate={true} className="text-center">
          <img
            src={image}
            alt={name}
            className="w-32 h-32 rounded-full mx-auto mb-4 object-cover"
            loading="lazy"
          />
          <h3 className="text-xl font-semibold text-gray-800 mb-1">{name}</h3>
          <p className="text-primary-600 text-md mb-3">{role}</p>
          <p className="text-gray-600 text-sm">{bio}</p>
        </Card>
      );
    }

    export default TeamMemberCard;