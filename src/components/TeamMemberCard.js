import React from 'react';

const TeamMemberCard = ({ name, role, imageSrc, socialLinks, className }) => {
  return (
    <div className={`bg-white rounded-lg shadow-lg p-6 text-center ${className}`}>
      <div className="w-32 h-32 mx-auto mb-4">
        <img 
          src={imageSrc} 
          alt={name} 
          className="w-full h-full rounded-full object-cover border-4 border-accent-blue" 
        />
      </div>
      <h3 className="text-xl font-semibold text-dark-blue mb-1">{name}</h3>
      <p className="text-accent-blue mb-4">{role}</p>
      {socialLinks && (
        <div className="flex justify-center space-x-4 text-gray-600 text-lg">
          {socialLinks.map((link, index) => (
            <a 
              href={link.url} 
              key={index} 
              aria-label={link.platform} 
              className="hover:text-accent-blue transition duration-200"
            >
              {link.icon}
            </a>
          ))}
        </div>
      )}
    </div>
  );
};

export default TeamMemberCard;