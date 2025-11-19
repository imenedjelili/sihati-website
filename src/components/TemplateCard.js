import React from 'react';
import Button from './Button';

const TemplateCard = ({
    title,
    specialty,
    features,
    status,
    className,
    // Props for managing different states and actions
    isDesignPhase, // Not strictly needed if status is used directly, but good for clarity
    figmaLink,
    screenshots, // Now implicitly used for the preview
    designPhaseMessage,
    liveUrl, // Still relevant as a data point, but its action is handled in TemplatesPage
    icon,
    // Handlers passed from parent
    onViewDesign,  // For 'In Development Phase'
    onViewLive,    // For 'Available'
    onNotifyMe,
    onRequestCustom
}) => {
  const isAvailable = status === 'Available';
  const isInDevelopmentPhase = status === 'In Development Phase';
  
  return (
    <div className={`bg-white rounded-lg shadow-lg p-6 flex flex-col transition duration-300 ${className} ${isAvailable ? 'border-l-4 border-accent-blue' : 'border-l-4 border-gray-300'}`}>
      <div className="flex justify-between items-center mb-4">
        {/* Display icon next to title */}
        <div className="flex items-center">
            {icon && <span className="mr-3">{icon}</span>} {/* Render the passed icon */}
            <h3 className="text-2xl font-bold text-dark-blue">{title}</h3>
        </div>

        {/* Status badge */}
        <span className={`text-sm font-semibold px-3 py-1 rounded-full ${
            isAvailable ? 'bg-green-100 text-green-600' :
            isInDevelopmentPhase ? 'bg-yellow-100 text-yellow-600' :
            'bg-gray-100 text-gray-600' // For any other status, if any
        }`}>
          {status}
        </span>
      </div>
      <p className="text-gray-600 mb-6">{specialty}</p>
      <ul className="list-disc list-inside text-gray-700 mb-6 flex-grow space-y-2">
        {features.map((feature, index) => (
          <li key={index}>{feature}</li>
        ))}
      </ul>
      
      {/* Action Buttons Section */}
      <div className="mt-auto space-y-3">
        
        {/* Button for templates in Development Phase */}
        {isInDevelopmentPhase && (
          <Button onClick={onViewDesign} className="w-full">
            View Design
          </Button>
        )}
        
        {/* Button for Live Available Templates */}
        {isAvailable && (
          <Button onClick={onViewLive} variant="primary" className="w-full">
            View Details
          </Button>
        )}
        
        {/* Always show Request Custom Template button */}
        <Button onClick={onRequestCustom} variant="outline" className="w-full">
          Request Custom Template
        </Button>
      </div>
    </div>
  );
};

export default TemplateCard;