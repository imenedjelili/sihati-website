import React from 'react';
import Card from './Card';

// Placeholder SVGs - replace with actual SVGs if you have them
const CodeIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
    <path fillRule="evenodd" d="M12 3.75a.75.75 0 01.75.75v11.194l3.14-3.14a.75.75 0 011.06 1.061l-4.5 4.5a.75.75 0 01-1.06 0l-4.5-4.5a.75.75 0 111.06-1.06l3.14 3.14V4.5a.75.75 0 01.75-.75zm5.628 13.375a.75.75 0 01.745.733a12.75 12.75 0 10-11.09 0.733.75.75 0 01.745-.733h.396z" clipRule="evenodd" />
  </svg>
);

const PaletteIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
    <path fillRule="evenodd" d="M11.485 3.464a.75.75 0 00-.704 1.22l2.474 3.71a.75.75 0 01-.602 1.093H5.443a1.5 1.5 0 00-1.5 1.5v8.25a1.5 1.5 0 001.5 1.5h10.332a.75.75 0 00.602-1.093l-2.474-3.71a.75.75 0 01.704-1.22h3.147a1.5 1.5 0 001.5-1.5V6a.75.75 0 00-.75-.75H11.485zM7.875 13.5a.75.75 0 00-.75.75v2.25a.75.75 0 001.5 0v-2.25a.75.75 0 00-.75-.75zM10.5 13.5a.75.75 0 00-.75.75v2.25a.75.75 0 001.5 0v-2.25a.75.75 0 00-.75-.75zM13.125 13.5a.75.75 0 00-.75.75v2.25a.75.75 0 001.5 0v-2.25a.75.75 0 00-.75-.75z" clipRule="evenodd" />
  </svg>
);

const ServerIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
    <path fillRule="evenodd" d="M19.5 3.75a.75.75 0 00-.75.75v12.75a.75.75 0 01-1.5 0V6.75a.75.75 0 00-1.5 0v9.75a.75.75 0 01-1.5 0V9a.75.75 0 00-1.5 0v7.5a.75.75 0 01-1.5 0V7.5a.75.75 0 00-1.5 0v7.5a.75.75 0 01-1.5 0V4.5a.75.75 0 00-1.5 0v8.25a.75.75 0 01-1.5 0V5.25a.75.75 0 00-.75-.75H3a.75.75 0 00-.75.75v15a.75.75 0 00.75.75h15a.75.75 0 00.75-.75V5.25a.75.75 0 00-.75-.75zM6.75 20.25a.75.75 0 011.5 0v-3.75a.75.75 0 011.5 0v3.75a.75.75 0 01-1.5 0v-3.75a.75.75 0 01-1.5 0v3.75zM10.5 20.25a.75.75 0 011.5 0v-3.75a.75.75 0 01-1.5 0v3.75zM14.25 20.25a.75.75 0 011.5 0v-3.75a.75.75 0 01-1.5 0v3.75z" clipRule="evenodd" />
  </svg>
);


const ServiceCard = ({ title, description, icon, link }) => {
  return (
    <Card title={title} description={description} icon={icon} className="flex flex-col justify-between h-full">
      {link && <a href={link} className="text-accent-blue font-medium hover:underline mt-auto">Learn More &rarr;</a>}
    </Card>
  );
};

export default ServiceCard;