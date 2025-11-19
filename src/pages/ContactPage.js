import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import Section from '../components/Section';
import ContactForm from '../components/ContactForm';
import { FaEnvelope, FaTelegramPlane, FaClock } from 'react-icons/fa'; // Assuming FaIcons are acceptable for these

const ContactPage = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Header pageTitle="Contact" />
      <main className="flex-grow">
        <Section title="Get In Touch" subtitle="Whether you're looking for a website for your practice or interested in joining our team, we'd love to hear from you.">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <div>
              <h3 className="text-3xl font-bold text-dark-blue mb-6">For Clients</h3>
              <ContactForm formType="clients" />
            </div>
            <div>
              <h3 className="text-3xl font-bold text-dark-blue mb-6">For Contributors</h3>
              <ContactForm formType="contributors" />
            </div>
          </div>
        </Section>

        <section className="bg-light-gray py-16">
          <div className="container mx-auto px-4 text-center">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
              <div className="flex flex-col items-center">
                <div className="text-accent-blue text-4xl mb-4"><FaEnvelope /></div>
                <h4 className="text-xl font-semibold text-dark-blue mb-2">Email</h4>
                <p className="text-gray-600">sihati.team@gmail.com</p>
              </div>
              <div className="flex flex-col items-center">
                <div className="text-accent-blue text-4xl mb-4"><FaTelegramPlane /></div>
                <h4 className="text-xl font-semibold text-dark-blue mb-2">Telegram</h4>
                <p className="text-gray-600">@sihalti</p>
              </div>
              <div className="flex flex-col items-center">
                <div className="text-accent-blue text-4xl mb-4"><FaClock /></div>
                <h4 className="text-xl font-semibold text-dark-blue mb-2">Response Time</h4>
                <p className="text-gray-600">24-48 Hours</p>
              </div>
            </div>

            <h3 className="text-2xl font-bold text-dark-blue mt-16 mb-6">Follow Us</h3>
            <div className="flex justify-center space-x-6 text-gray-600 text-2xl">
              <a href="#" aria-label="LinkedIn"><i className="fab fa-linkedin hover:text-accent-blue transition duration-200"></i></a>
              <a href="#" aria-label="Twitter"><i className="fab fa-twitter hover:text-accent-blue transition duration-200"></i></a>
              <a href="#" aria-label="Instagram"><i className="fab fa-instagram hover:text-accent-blue transition duration-200"></i></a>
              <a href="#" aria-label="Facebook"><i className="fab fa-facebook-f hover:text-accent-blue transition duration-200"></i></a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default ContactPage;