// --- HomePage.js ---
import React, { useState } from 'react'; // Import useState
import Header from '../components/Header';
import Footer from '../components/Footer';
import Button from '../components/Button';
import Section from '../components/Section';
import ServiceCard from '../components/ServiceCard';
import FeatureCard from '../components/FeatureCard';

// --- Icons for Services Section ---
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
// --- End of Service Icons ---

// --- Medical Icons for Templates Section ---
const PsychologistIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8 text-accent-blue">
    <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 9.75h.016M7.5 12h.016m3.646-4.898a3.375 3.375 0 11-1.145-4.163c.852-1.055 2.19-1.495 3.487-1.295c1.297.2 2.5.785 3.47 1.68M6 20.5h.016v0H6a2.25 2.25 0 002.25 2.25 1.5 1.5 0 000-3h-2.25a1.5 1.5 0 00-1.5 1.5h.016v0A2.25 2.25 0 006 20.5zm0-10.5H2.475c-.834 0-1.42.943-1.016 1.678l1.198 2.086a1.05 1.05 0 001.795.26l.82-1.017.944-1.143v4.135a1.5 1.5 0 001.5 1.5h2.25a1.5 1.5 0 001.5-1.5V13.84a3.19 3.19 0 00-1.21-2.353l-.523-.382-1.226-1.595A3.75 3.75 0 006 10.5zm6.544-4.974a3.375 3.375 0 011.146 4.163 4.384 4.384 0 01-.483 1.616l-.667.783l-.936-.488A3.19 3.19 0 009.75 10.842v5.465a1.5 1.5 0 001.5 1.5h2.25a1.5 1.5 0 001.5-1.5V13.84a3.273 3.273 0 012.073-3.202 4.385 4.385 0 01.304-.097L17.75 10a3.75 3.75 0 00-.18-5.073l-.927-.964z" />
  </svg>
);

const GeneralPractitionerIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8 text-accent-blue">
    <path strokeLinecap="round" strokeLinejoin="round" d="M17.25 8.75A5.25 5.25 0 0010.75 12C10.01 12 9.3 11.926 8.666 11.806M17.25 8.75a4.444 4.444 0 00-0.586-2.63a4.444 4.444 0 00-1.298-1.833 4.444 4.444 0 00-2.888-1.143H5.64a4.444 4.444 0 00-1.144 2.889 4.444 4.444 0 002.249 3.462L8.25 12a.75.75 0 00.505-.303L9.75 10.437" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M6 22.75a.75.75 0 01-.75-.75v-3.598a4.308 4.308 0 012.158-3.865.75.75 0 01.585-.409L9.75 13.42l.602 1.578a.75.75 0 00.504.302H12c1.316 0 2.529-.882 2.883-2.105a4.308 4.308 0 012.159 3.865v3.598a.75.75 0 01-.75.75h-3.192a4.444 4.444 0 00-1.874-1.542h-1.091a4.444 4.444 0 00-1.874 1.542H9.25z" />
  </svg>
);

const CardiologistIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8 text-accent-blue">
    <path strokeLinecap="round" strokeLinejoin="round" d="m19.5 8.25-4.5 4.5a1.5 1.5 0 01-2.123 0l-.597-.597a1.5 1.5 0 00-2.123 0l-4.5 4.5m5.154-7.5h.012m1.128-5.28a1.5 1.5 0 010 2.123L13.155 4.12l.991.99h1.128a1.5 1.5 0 011.5 1.5v1.128l3.331 3.331a1.5 1.5 0 010 2.123l-2.122 2.122m-11.632-7.5a1.5 1.5 0 00-2.123 0l-.597.597a1.5 1.5 0 00-2.123 0L4.39 7.75l3.331 3.331a1.5 1.5 0 010 2.123L3.485 15.613a1.5 1.5 0 00-2.122 2.122L4.39 20.395a1.5 1.5 0 012.123 0l.597-.597a1.5 1.5 0 002.123 0l4.5-4.5" />
  </svg>
);

const OphthalmologistIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8 text-accent-blue"><path strokeLinecap="round" strokeLinejoin="round" d="M6 20.5h12M8.25 10.5a2.25 2.25 0 014.5 0v2.25h6.75a2.25 2.25 0 012.25 2.25v7.5a2.25 2.25 0 01-2.25 2.25h-14.7a2.25 2.25 0 01-2.25-2.25v-7.5a2.25 2.25 0 012.25-2.25h3.75v-2.25M7.5 17.25a3 3 0 016 0v7.5h-6a.75.75 0 01-.75-.75v-6.75a3 3 0 013-3Zm9.528-3.53l1.584-1.137c.351-.25.431-.674.197-.942-.267-.291-.624-.408-.957-.394l-1.719.05a3.375 3.375 0 00-3.035 2.691 3.75 3.75 0 013.896 3.173a3.103 3.103 0 00-3.044-1.829h-.936l-.332-1.545-2.143-4.614a3.375 3.375 0 00-1.309-1.093A4.5 4.5 0 0010.5 8.25h8.637a4.5 4.5 0 001.681-.927Z" /></svg>
);

const DentalIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8 text-accent-blue"><path strokeLinecap="round" strokeLinejoin="round" d="M14.782 11.808a3.749 3.749 0 10-1.171-4.494M2.25 8.784a.75.75 0 00-1.108 1.085C3.62 10.342 4.502 11.592 4.5 13.75h8.747v3.412a3.75 3.75 0 001.558-2.75v-.75a.75.75 0 01.75-.75h2.444a2.25 2.25 0 002.25-2.25v-.675" /><path strokeLinecap="round" strokeLinejoin="round" d="M2.584 9.43a.75.75 0 00-.886.646l-.834 5.523a.75.75 0 00.466.798c.363.196.762.272 1.14.269V20.75a.75.75 0 00.75.75h13.5a.75.75 0 00.75-.75v-4.571a.75.75 0 00-.527-.718 3.845 3.845 0 00-.863-.273V13.75H4.5v3.924zM12 9.5a.75.75 0 00-.75.75v.75h1.5v-.75a.75.75 0 00-.75-.75z" /></svg>
);

const OBGYNIcon = () => ( // Placeholder for Obstetrics & Gynecology
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8 text-accent-blue">
    <path strokeLinecap="round" strokeLinejoin="round" d="M17.982 10.112a6.141 6.141 0 00-2.612-4.497M7.982 10.112a6.141 6.141 0 012.612-4.497M10.882 16.586l-1.135-1.417A1.875 1.875 0 008.274 14H3a1.875 1.875 0 00-1.875 1.875v8.625a1.875 1.875 0 001.875 1.875H18a1.875 1.875 0 001.875-1.875V15.75c0-1.171-.551-2.205-1.396-2.928c.178-.174.347-.366.489-.578l.375-1.716C20.692 12.017 19.993 10.812 18.796 10.28a6.146 6.146 0 00-3.04-1.863" />
  </svg>
);

// Placeholder icon for Psychiatrist/Therapist, could be customized if a specific image was intended.
const PsychiatristTherapistIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8 text-accent-blue">
    <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 4.5v6m1.5 3a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0zm0 0H5.64a4.444 4.444 0 00-1.144 2.889 4.444 4.444 0 002.249 3.462l.261.783C5.627 19.539 12 22.502 12 15.044v-3.442m-1.5-4.5c0-2.294 1.733-4.166 3.75-4.166S13.5 8.706 13.5 11.5c0 2.795-1.894 4.166-3.75 4.166a3.184 3.184 0 01-2.912-1.995m2.887-6.641A3.75 3.75 0 007.875 10.5m6 9h1.5a4.5 4.5 0 004.5-4.5v-4.5c0-2.487-1.773-4.5-4.5-4.5h-1.5m6 7.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0zm0 0H9.75" />
  </svg>
);

const HomePage = () => {
  const services = [
    { title: "Professional Website Development", description: "Complete website solutions from 7 to unlimited pages with bilingual support (Arabic/French), responsive design, and secure Django backend.", icon: <CodeIcon /> },
    { title: "Custom Medical Design", description: "13 specialized templates for different medical specialties including cardiology, dermatology, dentistry, and more - all professionally designed for healthcare.", icon: <PaletteIcon /> },
    { title: "Free Hosting & Support", description: "1 year of free hosting included with all packages, plus 30 days of post-launch technical support and training.", icon: <ServerIcon /> },
    { title: "Advanced Features", description: "Patient portals, online appointment booking, chatbots, telemedicine modules, and e-commerce integration for medical products.", icon: <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6"><path d="M11.47 3.84a.75.75 0 011.06 0l8.69 8.69a.75.75 0 101.06-1.06l-8.689-8.69a2.25 2.25 0 00-3.182 0l-8.69 8.69a.75.75 0 001.061 1.06l8.69-8.69z" /><path d="M12 5.432l8.159 8.159c.03.03.06.058.091.086v6.198c0 1.035-.84 1.875-1.875 1.875H15a.75.75 0 01-.75-.75v-4.5a.75.75 0 00-.75-.75h-3a.75.75 0 00-.75.75V21a.75.75 0 01-.75.75H5.625a1.875 1.875 0 01-1.875-1.875v-6.198a2.29 2.29 0 00.091-.086L12 5.43z" /></svg> },
    { title: "SEO & Analytics", description: "Basic to advanced SEO optimization and analytics dashboards to track patient trends, appointments, and website performance.", icon: <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6"><path d="M18.375 2.25c-1.035 0-1.875.84-1.875 1.875v15.75c0 1.035.84 1.875 1.875 1.875h.75c1.035 0 1.875-.84 1.875-1.875V4.125c0-1.036-.84-1.875-1.875-1.875h-.75zM9.75 8.25c0-1.036.84-1.875 1.875-1.875h.75c1.036 0 1.875.84 1.875 1.875v11.25c0 1.035-.84 1.875-1.875 1.875h-.75a1.875 1.875 0 01-1.875-1.875V8.25zM3 13.125c0-1.036.84-1.875 1.875-1.875h.75c1.036 0 1.875.84 1.875 1.875v6.375c0 1.035-.84 1.875-1.875 1.875h-.75A1.875 1.875 0 013 19.5v-6.375z" /></svg> },
    { title: "Brand Identity Services", description: "Professional logo creation, complete brand identity packages, and marketing materials design to establish your medical brand.", icon: <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6"><path fillRule="evenodd" d="M20.599 1.5c-.376 0-.743.111-1.055.32l-5.08 3.385a18.747 18.747 0 00-3.471 2.987 10.04 10.04 0 014.815 4.815 18.748 18.748 0 002.987-3.472l3.386-5.079A1.902 1.902 0 0020.599 1.5zm-8.3 14.025a18.76 18.76 0 001.896-1.207 8.026 8.026 0 00-4.513-4.513A18.75 18.75 0 008.475 11.7l-.278.5a5.26 5.26 0 013.601 3.602l.502-.278zM6.75 13.5A3.75 3.75 0 003 17.25a1.5 1.5 0 01-1.601 1.497.75.75 0 00-.7 1.123 5.25 5.25 0 009.8-2.62 3.75 3.75 0 00-3.75-3.75z" clipRule="evenodd" /></svg> },
  ];

  const features = [
    { title: "Specialization", description: "We create websites tailored to your specific medical niche and patient needs.", icon: <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-8 h-8 text-accent-blue"><path fillRule="evenodd" d="M21.731 11.861l-1.772-5.897a1.75 1.75 0 00-1.732-1.212H5.701a1.75 1.75 0 00-1.732 1.212l-1.772 5.897a1.75 1.75 0 001.772 2.191h.298a1.75 1.75 0 011.75 1.75v4.25a1.75 1.75 0 001.75 1.75h6.5a1.75 1.75 0 001.75-1.75v-4.25a1.75 1.75 0 011.75-1.75h.298a1.75 1.75 0 001.772-2.191zM14.75 18.25a.75.75 0 01-1.5 0v-2.25a.75.75 0 00-1.5 0v2.25a.75.75 0 01-1.5 0v-4.5a.75.75 0 011.5 0h3a.75.75 0 01-1.5 0v-4.5a.75.75 0 011.5 0v9z" clipRule="evenodd" /></svg> },
    { title: "Fast Deployment", description: "Get your professional online presence launched quickly with our streamlined process.", icon: <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-8 h-8 text-accent-blue"><path fillRule="evenodd" d="M15.75 6.75a.75.75 0 00-.75.75v9.75a.75.75 0 001.5 0V7.5a.75.75 0 00-.75-.75zm-1.5 3a.75.75 0 00-.75.75v4.5a.75.75 0 001.5 0v-4.5a.75.75 0 00-.75-.75zm-4.5 0a.75.75 0 00-.75.75v4.5a.75.75 0 001.5 0v-4.5a.75.75 0 00-.75-.75zm-4.5 0a.75.75 0 00-.75.75v4.5a.75.75 0 001.5 0v-4.5a.75.75 0 00-.75-.75zm13.5-3a1.5 1.5 0 00-1.5 1.5v13.5a1.5 1.5 0 001.5 1.5h3a1.5 1.5 0 001.5-1.5V4.5a1.5 1.5 0 00-1.5-1.5h-3a1.5 1.5 0 00-1.5 1.5z" clipRule="evenodd" /></svg> },
    { title: "Mobile-First Design", description: "Ensuring your website looks and functions flawlessly on all devices.", icon: <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-8 h-8 text-accent-blue"><path d="M3.75 3.75a3 3 0 00-3 3v10.5a3 3 0 003 3h16.5a3 3 0 003-3V6.75a3 3 0 00-3-3H3.75zm15 15a.75.75 0 000-1.5h-4.5a.75.75 0 000 1.5h4.5zm0-3a.75.75 0 000-1.5h-4.5a.75.75 0 000 1.5h4.5zm0-3a.75.75 0 000-1.5h-4.5a.75.75 0 000 1.5h4.5zm0-3a.75.75 0 000-1.5h-4.5a.75.75 0 000 1.5h4.5z" /></svg> },
    { title: "Ongoing Support", description: "We provide continuous support and updates to keep your website running smoothly.", icon: <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-8 h-8 text-accent-blue"><path strokeLinecap="round" strokeLinejoin="round" d="M9.75 9.75h.016M7.5 12h.016m3.646-4.898a3.375 3.375 0 11-1.145-4.163c.852-1.055 2.19-1.495 3.487-1.295c1.297.2 2.5.785 3.47 1.68M6 20.5h.016v0H6a2.25 2.25 0 002.25 2.25 1.5 1.5 0 000-3h-2.25a1.5 1.5 0 00-1.5 1.5h.016v0A2.25 2.25 0 006 20.5zm0-10.5H2.475c-.834 0-1.42.943-1.016 1.678l1.198 2.086a1.05 1.05 0 001.795.26l.82-1.017.944-1.143v4.135a1.5 1.5 0 001.5 1.5h2.25a1.5 1.5 0 001.5-1.5V13.84a3.19 3.19 0 00-1.21-2.353l-.523-.382-1.226-1.595A3.75 3.75 0 006 10.5zm6.544-4.974a3.375 3.375 0 011.146 4.163 4.384 4.384 0 01-.483 1.616l-.667.783l-.936-.488A3.19 3.19 0 009.75 10.842v5.465a1.5 1.5 0 001.5 1.5h2.25a1.5 1.5 0 001.5-1.5V13.84a3.273 3.273 0 012.073-3.202 4.385 4.385 0 01.304-.097L17.75 10a3.75 3.75 0 00-.18-5.073l-.927-.964z" /></svg> },
  ];

  // State declaration for filter and setFilter
  const [filter, setFilter] = useState('all'); // 'all', 'available', 'design-phase'

  // Comprehensive list of templates based on OCR document and user's initial list.
  // Classifying "Available Now" vs. "Coming Soon" (In Development Phase) based on typical practice
  // and explicit user mentions.
  const allTemplatesData = [
    // --- Available Now Templates ---
    {
      title: "Cardiologist",
      specialty: "Heart Specialist",
      status: "Available",
      link: "/templates?template=cardiologist&status=available",
      liveUrl: "https://www.example.com/cardiologist", // Placeholder
      icon: <CardiologistIcon />,
    },
    {
      title: "Dermatologist",
      specialty: "Skin Health",
      status: "Available",
      link: "/templates?template=dermatologist&status=available",
      liveUrl: "https://www.example.com/dermatologist", // Placeholder
      icon: <PaletteIcon />, // Reusing PaletteIcon for variety as no specific icon defined
    },
    {
      title: "General & Cosmetic Dentistry",
      specialty: "Dental Care",
      status: "Available",
      link: "/templates?template=dental-clinic&status=available", // Matching slug convention
      liveUrl: "https://www.example.com/dental-clinic", // Placeholder
      icon: <DentalIcon />,
    },
    {
      title: "Ophthalmologist",
      specialty: "Eye Care",
      status: "Available",
      link: "/templates?template=ophthalmologist&status=available",
      liveUrl: "https://www.example.com/ophthalmologist", // Placeholder
      icon: <OphthalmologistIcon />,
    },
    {
      title: "Physical Medicine & Rehabilitation",
      specialty: "Rehabilitation",
      status: "Available",
      link: "/templates?template=rehabilitation&status=available",
      liveUrl: "https://www.example.com/rehabilitation", // Placeholder
      icon: <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-8 h-8 text-accent-blue"><path fillRule="evenodd" d="M19.5 4.5a1.5 1.5 0 011.5 1.5v15a1.5 1.5 0 01-1.5 1.5H5.25a1.5 1.5 0 01-1.5-1.5v-15a1.5 1.5 0 011.5-1.5h10.5M5.25 3A1.5 1.5 0 003.75 4.5v15a1.5 1.5 0 001.5 1.5H15a1.5 1.5 0 001.5-1.5v-10.5h3V6.75a1.5 1.5 0 00-1.5-1.5h-3c-.796 0-1.5.673-1.5 1.5v1.5h3A1.5 1.5 0 0118 9.75v9.75A1.5 1.5 0 0116.5 30h-12A1.5 1.5 0 013 28.5V4.5A1.5 1.5 0 014.5 3h9.319M21 8.25h2.25V7.5a1.5 1.5 0 00-1.5-1.5H21zM18 7.5h2.25V5.25a1.5 1.5 0 00-1.5-1.5H18v3z" clipRule="evenodd" /></svg> }, // Using a generic recovery/progress icon
    {
      title: "Medical Analysis Laboratory",
      specialty: "Lab Services",
      status: "Available",
      link: "/templates?template=medical-lab&status=available",
      liveUrl: "https://www.example.com/medical-lab", // Placeholder
      icon: <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8 text-accent-blue"><path strokeLinecap="round" strokeLinejoin="round" d="M2.25 15.75l8.057-7.598c6.753-6.385 12.02-4.253 12.515 1.351a1.998 1.998 0 01-.325 2.228e-2a1.5 1.5 0 01-.755 0L14.816 21 3.75 15.75 3.75 3.75h.75zm0 3h.75v4.5a.75.75 0 00.75.75h.53c-.016.107-.033.213-.052.32L3 17.992M12 17.25V6.75m6 11.002a1.5 1.5 0 00-2.221 1.532l3.708 3.606a1.5 1.5 0 002.217-1.488l-3.708-3.606Z"/></svg> }, // Generic medical analysis icon

    // --- Coming Soon / In Development Phase Templates ---
    {
      title: "Obstetrics & Gynecology",
      specialty: "Women's Health",
      status: "In Development Phase",
      link: "/templates?template=obgyn&view=design",
      screenshots: ["/images/templates/obgyn-design-1.jpg", "/images/templates/obgyn-design-2.jpg"],
      designPhaseMessage: "Design is completed. Now in development phase.",
      icon: <OBGYNIcon />,
    },
    {
      title: "Psychologist",
      specialty: "Mental Health",
      status: "In Development Phase",
      link: "/templates?template=psychologist&view=design",
      screenshots: ["/images/templates/psychologist-design-1.jpg", "/images/templates/psychologist-design-2.jpg"],
      designPhaseMessage: "Design is completed. Now in development phase.",
      icon: <PsychologistIcon />,
    },
    {
      title: "Physiotherapist",
      specialty: "Physical Therapy",
      status: "In Development Phase",
      link: "/templates?template=physiotherapist&view=design",
      screenshots: ["/images/templates/physio-design-1.jpg", "/images/templates/physio-design-2.jpg"],
      designPhaseMessage: "Design is completed. Now in development phase.",
      icon: <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8 text-accent-blue"><path strokeLinecap="round" strokeLinejoin="round" d="M15.75 5.25v10.5m1.5 0h3m-3 3h.75m2.5-7.5h.75m-2.5 0h-.75a4.5 4.5 0 00-4.5 4.5v.75a4.5 4.5 0 004.5 4.5h.75m-2.5-7.5h.75m-2.5 0h-.75a4.5 4.5 0 00-4.5 4.5v.75a4.5 4.5 0 004.5 4.5h.75" /></svg>
    },
    {
      title: "Psychiatrist / Therapist",
      specialty: "Mental Health",
      status: "In Development Phase",
      link: "/templates?template=psychiatrist-therapist&view=design",
      screenshots: ["/images/templates/psychiatrist-design-1.jpg", "/images/templates/psychiatrist-design-2.jpg"],
      designPhaseMessage: "Design is completed. Now in development phase.",
      icon: <PsychiatristTherapistIcon />,
    },
    {
      title: "ENT (Ear, Nose, Throat) Specialist",
      specialty: "ENT Services",
      status: "In Development Phase",
      link: "/templates?template=ent&view=design",
      screenshots: ["/images/templates/ent-design-1.jpg", "/images/templates/ent-design-2.jpg"],
      designPhaseMessage: "Design is completed. Now in development phase.",
      icon: <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8 text-accent-blue"><path strokeLinecap="round" strokeLinejoin="round" d="M10.5 3.75v10.5m0 1.5h12m-6-6.75H9m4.5 7.5H8.25M8.25 20.5h2.414m0-11.008h.015v0M21 8.25v10.5a1.5 1.5 0 01-1.5 1.5H8.25a1.5 1.5 0 01-1.5-1.5v-10.5a1.5 1.5 0 011.5-1.5h7.75h0.024c0.518.015.963.424.977.94l.012.106-.002.444v10.36a.75.75 0 00.636.745a4.023 4.023 0 001.15.107Z" /></svg>
    },
    {
      title: "Diagnostic Imaging Center",
      specialty: "Radiology",
      status: "In Development Phase",
      link: "/templates?template=imaging-center&view=design",
      screenshots: ["/images/templates/imaging-design-1.jpg", "/images/templates/imaging-design-2.jpg"],
      designPhaseMessage: "Design is completed. Now in development phase.",
      icon: <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8 text-accent-blue"><path strokeLinecap="round" strokeLinejoin="round" d="M11.485 0h-1.03c-0.541 0-1.074.127-1.555.373l-6.125 3.556a1.5 1.5 0 00-1.136 1.352v8.206c0 0.829 0.663 1.5 1.5 1.5h1.47M10.5 12.75h.75m0 4.5h1.5m-1.5 3h.75m2.5-3h.75m-2.5 3h-.75a4.5 4.5 0 01-4.5-4.5v-4.5a4.5 4.5 0 014.5-4.5h.75m3.168 12.955a1.5 1.5 0 01-1.098-1.466h.007L12 17.75c-3.547-2.184-5.316-3.385-5.746-3.666a1.5 1.5 0 01-.746-1.352v-8.206a1.5 1.5 0 011.136-1.352l6.125-3.556a1.5 1.5 0 011.546 0L15 3.75m4.86 11.487l.546.426a1.5 1.5 0 001.136 1.352h.007c0-.905.343-1.551.971-1.906a2.614 2.614 0 00-1.328-4.844H16.5v2.385m4.972 8.081a1.5 1.5 0 01-1.352 1.098h-.007a1.5 1.5 0 01-1.466-1.136l-2.884-5.606A1.5 1.5 0 0015.75 17.25v-3.386c0-0.338.242-.613.55-.642l1.06-.149h3.96l0.661-0.255a1.5 1.5 0 011.497.648l2.683 4.238a1.5 1.5 0 01-1.306 2.003h-3.975Z" />
  </svg>
    },
    {
      title: "Gastroenterologist",
      specialty: "Digestive Health",
      status: "In Development Phase",
      link: "/templates?template=gastroenterologist&view=design",
      screenshots: ["/images/templates/gastro-design-1.jpg", "/images/templates/gastro-design-2.jpg"],
      designPhaseMessage: "Design is completed. Now in development phase.",
      icon: <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8 text-accent-blue"><path strokeLinecap="round" strokeLinejoin="round" d="M12 3.75v10.5m0 2.175l-4.567 3.199a1.327 1.327 0 01-1.139.117l-1.726.469 1.814-2.925a1.327 1.327 0 00-1.002-1.951H2.25v4.5H21.75v-4.5h-5.912a1.327 1.327 0 00-1.002 1.951l1.814 2.925-1.726-.469a1.327 1.327 0 01-1.139-.117l-4.567-3.199Z" /></svg>
    },
    {
      title: "Orthophonist (Speech Therapist)",
      specialty: "Speech Therapy",
      status: "In Development Phase",
      link: "/templates?template=orthophonist&view=design",
      screenshots: ["/images/templates/ortho-design-1.jpg", "/images/templates/ortho-design-2.jpg"],
      designPhaseMessage: "Design is completed. Now in development phase.",
      icon: <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8 text-accent-blue"><path strokeLinecap="round" strokeLinejoin="round" d="M10.5 2.25c-4.318 0-7.714 3.035-8.212 7.131c-.394 3.145.538 5.792 2.147 7.351c1.304 1.304 2.795 1.576 4.305.114l.562-.896M10.5 13.5h3.75M8.25 20.5h2.414m0-11.008h.015v0M21 8.25v10.5a1.5 1.5 0 01-1.5 1.5H8.25a1.5 1.5 0 01-1.5-1.5v-10.5a1.5 1.5 0 011.5-1.5h7.75h0.024c0.518.015.963.424.977.94l.012.106-.002.444v10.36a.75.75 0 00.636.745a4.023 4.023 0 001.15.107Z" /></svg>
    },
  ];

  // Filtered list for display based on the selected filter
  const filteredTemplates = allTemplatesData.filter(template => {
    if (filter === 'available') { // 'filter' is correctly declared and used here
      return template.status === 'Available';
    }
    if (filter === 'design-phase') { // 'filter' is correctly declared and used here
      return template.status === 'In Development Phase';
    }
    return true; // 'all' filter
  });

  const handleTemplateClick = (template) => {
    if (template.status === "Available") {
      if (template.liveUrl) {
        window.open(template.liveUrl, '_blank', 'noopener,noreferrer'); // Open external link directly
      } else {
        window.location.href = template.link; // Navigate to TemplatesPage if no liveUrl
      }
    } else if (template.status === "In Development Phase") {
      window.location.href = template.link; // Navigate to TemplatesPage to show design phase view
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header pageTitle="Home" />
      <main className="flex-grow">
        {/* Hero Section */}
        <section className="relative bg-gradient-to-r from-blue-50 to-white py-20 lg:py-32">
          <div className="container mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="text-left lg:text-left">
              <h1 className="text-5xl lg:text-6xl font-bold text-dark-blue mb-6 leading-tight">
                Professional Websites for Healthcare Providers
              </h1>
              <p className="text-xl text-gray-600 mb-8 max-w-xl">
                Specialized and medical website solutions built with trust and expertise.
              </p>
              <div className="flex space-x-4">
                <Button onClick={() => window.location.href = '/templates'}>View Templates</Button>
                <Button onClick={() => window.location.href = '/contact'} variant="outline">Book Consultation</Button>
              </div>
            </div>
            <div className="relative lg:order-last">
              <img src="/images/hero-doctor.png" alt="Doctor" className="rounded-lg shadow-2xl w-full h-auto" />
            </div>
          </div>
        </section>

        {/* Our Services Section */}
        <Section
          title="Our Services"
          subtitle="We offer a comprehensive range of services to build and manage your online presence."
          className="bg-[#E3F2FD]"
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <ServiceCard
                key={index}
                title={service.title}
                description={service.description}
                icon={service.icon}
              />
            ))}
          </div>
        </Section>

        {/* Medical Website Templates Section - Updated with all templates */}
        <Section title="Medical Website Templates" subtitle="Choose from our professionally designed, customizable templates for various medical specialities.">
          {/* Filter Buttons */}
          <div className="mb-8 flex justify-center space-x-4">
            <Button
              variant={filter === 'all' ? 'primary' : 'outline'} // 'filter' is correctly declared and used here
              onClick={() => setFilter('all')} // 'setFilter' is correctly used here
            >
              All
            </Button>
            <Button
              variant={filter === 'available' ? 'primary' : 'outline'} // 'filter' is correctly declared and used here
              onClick={() => setFilter('available')} // 'setFilter' is correctly used here
            >
              Available Now
            </Button>
            <Button
              variant={filter === 'design-phase' ? 'primary' : 'outline'} // 'filter' is correctly declared and used here
              onClick={() => setFilter('design-phase')} // 'setFilter' is correctly used here
            >
              Coming Soon
            </Button>
          </div>

          {/* Template Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {filteredTemplates.map((template, index) => (
              <div key={index} className={`bg-white rounded-lg shadow-lg p-6 flex flex-col justify-between transition duration-300 border-l-4 ${template.status === 'Available' ? 'border-accent-blue' : 'border-gray-300'}`}>
                <div className="flex items-center mb-4">
                  {template.icon && <span className="mr-3">{template.icon}</span>}
                  <p className="text-gray-600 ml-3">{template.specialty}</p> {/* Specialty */}
                </div>
                <h3 className="text-xl font-semibold text-dark-blue mb-3">{template.title}</h3> {/* Title */}
                <div className="mt-auto"> {/* Ensures button aligns to the bottom */}
                  <Button
                    variant="text"
                    onClick={() => handleTemplateClick(template)}
                    className="mt-4"
                  >
                    {template.status === "Available" ? "View Live" : "View Design"}
                  </Button>
                </div>
              </div>
            ))}
          </div>

          {/* View All Templates Button */}
          <div className="text-center mt-12">
            <Button onClick={() => window.location.href = '/templates'} variant="outline">View All Templates</Button>
          </div>
        </Section>

        {/* Why Choose SIHATI Section */}
        <Section className="bg-light-gray">
          <h2 className="text-4xl font-bold text-dark-blue mb-3">Why Choose SIHATI</h2>
          <p className="text-lg text-gray-600 mb-12 max-w-3xl mx-auto">
            We are dedicated to empowering healthcare providers with the best online tools.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <FeatureCard
                key={index}
                title={feature.title}
                description={feature.description}
                icon={feature.icon}
              />
            ))}
          </div>
        </Section>

        {/* Get Started Section - Updated to match screenshot */}
        <Section className="bg-[#E3F2FD] text-dark-blue py-20"> {/* Background color changed to match request */}
          <h2 className="text-4xl font-bold mb-4">Get Started Today</h2>
          <p className="text-xl mb-8 max-w-3xl mx-auto text-gray-700"> {/* Updated text and color for clarity */}
            Ready to establish your professional online presence? Contact us for a free consultation.
          </p>
          <div className="flex flex-col sm:flex-row justify-center items-center space-y-4 sm:space-y-0 sm:space-x-4">
            {/* Contact Us button: Primary variant for blue button */}
            <Button onClick={() => window.location.href = '/contact'} variant="primary" className="text-white px-8 py-3"> {/* Increased padding for button */}
              Contact Us
            </Button>
            {/* View Templates button: Outline variant, adjusted classes for grey outline look */}
            <Button onClick={() => window.location.href = '/templates'} variant="outline" className="border-gray-400 text-gray-700 hover:bg-gray-100 hover:text-gray-800 px-8 py-3"> {/* Adjusted for grey outline and padding */}
              View Templates
            </Button>
            {/* Email Contact: Added below buttons and styled */}
            <div className="flex items-center sm:ml-4 mt-4 sm:mt-0">
              <span className="ml-2 text-lg text-gray-700">sihati.team@gmail.com</span>
            </div>
          </div>
        </Section>
      </main>
      <Footer />
    </div>
  );
};

export default HomePage;