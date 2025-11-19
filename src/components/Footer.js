import React from 'react';
import Logo from './../assets/webImages/logo.png'; 

const Footer = () => {
  return (
    <footer className="bg-dark-blue text-white py-12">
      <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8">
        <div>
          <div className="flex items-center mb-4">
            <img src={Logo} alt="SIHATI Logo" className="h-12 mr-5" />
            <span className="text-2xl font-bold">SIHATI</span>
          </div>
          <p className="text-sm text-gray-300">Professional websites for healthcare providers. Specialized medical website solutions built with trust and expertise.</p>
        </div>
        <div>
          <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
          <ul className="space-y-2 text-sm">
            <li><a href="/" className="hover:text-accent-blue transition duration-200">Home</a></li>
            <li><a href="/templates" className="hover:text-accent-blue transition duration-200">Templates</a></li>
            <li><a href="/team" className="hover:text-accent-blue transition duration-200">Team</a></li>
            <li><a href="/contact" className="hover:text-accent-blue transition duration-200">Contact</a></li>
          </ul>
        </div>
        <div>
          <h4 className="text-lg font-semibold mb-4">Get In Touch</h4>
          <ul className="space-y-2 text-sm">
            <li><a href="mailto:sihati.team@gmail.com" className="hover:text-accent-blue transition duration-200">sihati.team@gmail.com</a></li>
            <li><span className="text-gray-300">Phone: +213 666 85 28 88</span></li>
            <li className="flex space-x-3">
              <a href="#" aria-label="LinkedIn"><i className="fab fa-linkedin"></i></a>
              <a href="#" aria-label="Twitter"><i className="fab fa-twitter"></i></a>
              <a href="#" aria-label="Instagram"><i className="fab fa-instagram"></i></a>
              <a href="#" aria-label="Facebook"><i className="fab fa-facebook-f"></i></a>
            </li>
          </ul>
        </div>
        <div className="md:col-span-1">
          <h4 className="text-lg font-semibold mb-4">Follow Us</h4>
          <ul className="flex space-x-4 text-xl">
            <li><a href="#" aria-label="LinkedIn"><i className="fab fa-linkedin hover:text-accent-blue transition duration-200"></i></a></li>
            <li><a href="#" aria-label="Twitter"><i className="fab fa-twitter hover:text-accent-blue transition duration-200"></i></a></li>
            <li><a href="#" aria-label="Instagram"><i className="fab fa-instagram hover:text-accent-blue transition duration-200"></i></a></li>
            <li><a href="#" aria-label="Facebook"><i className="fab fa-facebook-f hover:text-accent-blue transition duration-200"></i></a></li>
          </ul>
        </div>
      </div>
      <div className="container mx-auto px-4 border-t border-gray-700 pt-6 mt-8 text-center text-sm text-gray-400">
        <p>&copy; 2023 SIHATI. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;