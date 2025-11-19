// --- Header.js ---
import React from 'react';
// Assuming Logo is correctly imported and available, or adjust the path if necessary.
import Logo from './../assets/webImages/logo.png'; 

const Header = ({ pageTitle }) => {
  // Dynamically set the services link based on the current page
  // If on the homepage, link to the section with id 'services' for smooth scrolling.
  // Otherwise, link to the /services page.
  const servicesLink = pageTitle === 'Home' ? '/#services' : '/services';

  return (
    <header className="bg-white shadow-sm py-4">
      <div className="container mx-auto px-4 flex justify-between items-center">
        <div className="flex items-center">
          <img src={Logo} alt="SIHATI Logo" className="h-14 mr-5" /> {/* Adjust logo path if needed */}
          <span className="text-2xl font-bold text-dark-blue">SIHATI</span>
        </div>
        <nav>
          <ul className="flex space-x-6">
            <li><a href="/" className={`text-lg font-medium ${pageTitle === 'Home' ? 'text-accent-blue' : 'text-gray-600 hover:text-accent-blue'}`}>Home</a></li>
            <li><a href="/templates" className={`text-lg font-medium ${pageTitle === 'Templates' ? 'text-accent-blue' : 'text-gray-600 hover:text-accent-blue'}`}>Templates</a></li>
            {/* Services link now dynamically targets #services on homepage */}
            <li><a href="/team" className={`text-lg font-medium ${pageTitle === 'Team' ? 'text-accent-blue' : 'text-gray-600 hover:text-accent-blue'}`}>Team</a></li>
            <li><a href="/contact" className="px-4 py-2 bg-accent-blue text-white font-medium rounded hover:bg-hover-blue transition duration-200">Contact Us</a></li>
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Header;