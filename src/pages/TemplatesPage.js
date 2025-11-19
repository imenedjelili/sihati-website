import React, { useState, useEffect, useMemo } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import Section from '../components/Section';
import TemplateCard from '../components/TemplateCard';
import Button from '../components/Button';

// Eye templates
import Eye1 from '../assets/templates/eye/1.png';
import Eye2 from '../assets/templates/eye/2.png';
import Eye3 from '../assets/templates/eye/3.png';
import Eye4 from '../assets/templates/eye/4.png';
import Eye5 from '../assets/templates/eye/5.png';

// Dental templates
import Dental1 from '../assets/templates/dental/1.png';
import Dental2 from '../assets/templates/dental/2.png';
import Dental3 from '../assets/templates/dental/3.png';
import Dental4 from '../assets/templates/dental/4.png';
import Dental5 from '../assets/templates/dental/5.png';
import Dental6 from '../assets/templates/dental/6.png';
import Dental7 from '../assets/templates/dental/7.png';
import Dental8 from '../assets/templates/dental/8.png';
import Dental9 from '../assets/templates/dental/9.png';
import Dental10 from '../assets/templates/dental/10.png';

// Cardio templates
import Cardio1 from '../assets/templates/cardio/1.png';
import Cardio2 from '../assets/templates/cardio/2.png';
import Cardio3 from '../assets/templates/cardio/3.png';
import Cardio4 from '../assets/templates/cardio/4.png';
import Cardio5 from '../assets/templates/cardio/5.png';
import Cardio6 from '../assets/templates/cardio/6.png';
import Cardio7 from '../assets/templates/cardio/7.png';

// Psy templates
import Psy1 from '../assets/templates/psy/1.png';
import Psy2 from '../assets/templates/psy/2.png';
import Psy3 from '../assets/templates/psy/3.png';
import Psy4 from '../assets/templates/psy/4.png';

// Women health templates
import Wom1 from '../assets/templates/wom/1.png';
import Wom2 from '../assets/templates/wom/2.png';
import Wom3 from '../assets/templates/wom/3.png';
import Wom4 from '../assets/templates/wom/4.png';

/* -------------------------------------------
   ICONS (kept same as your original code)
-------------------------------------------- */
const PsychologistIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8 text-accent-blue"><path strokeLinecap="round" strokeLinejoin="round" d="M9.75 9.75h.016M7.5 12h.016m3.646-4.898a3.375 3.375 0 11-1.145-4.163c.852-1.055 2.19-1.495 3.487-1.295c1.297.2 2.5.785 3.47 1.68M6 20.5h.016v0H6a2.25 2.25 0 002.25 2.25 1.5 1.5 0 000-3h-2.25a1.5 1.5 0 00-1.5 1.5h.016v0A2.25 2.25 0 006 20.5zm0-10.5H2.475c-.834 0-1.42.943-1.016 1.678l1.198 2.086a1.05 1.05 0 001.795.26l.81-1.017.944-1.143v4.135a1.5 1.5 0 001.5 1.5h2.25a1.5 1.5 0 001.5-1.5V13.84a3.19 3.19 0 00-1.21-2.353l-.523-.382-1.226-1.595A3.75 3.75 0 006 10.5z"/></svg>);
const GeneralPractitionerIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8 text-accent-blue"><path strokeLinecap="round" strokeLinejoin="round" d="M17.25 8.75A5.25 5.25 0 0010.75 12c-.74 0-1.45-.074-2.084-.194M17.25 8.75a4.444 4.444 0 00-.586-2.63 4.444 4.444 0 00-1.298-1.833A4.444 4.444 0 0012.478 3H5.64A4.444 4.444 0 004.496 5.889 4.444 4.444 0 006.745 9.35L8.25 12" /></svg>);
const CardiologistIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8 text-accent-blue"><path strokeLinecap="round" strokeLinejoin="round" d="m19.5 8.25-4.5 4.5a1.5 1.5 0 01-2.123 0l-.597-.597a1.5 1.5 0 00-2.123 0l-4.5 4.5"/></svg>);
const OBGYNIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8 text-accent-blue"><path strokeLinecap="round" strokeLinejoin="round" d="M17.982 10.112a6.141 6.141 0 00-2.612-4.497"/></svg>);
const OphthalmologistIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8 text-accent-blue"><path strokeLinecap="round" strokeLinejoin="round" d="M6 20.5h12"/></svg>);

const DentalIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8 text-accent-blue"><path strokeLinecap="round" strokeLinejoin="round" d="M14.782 11.808a3.749 3.749 0 10-1.171-4.494"/></svg>);


/* -------------------------------------------
   MAIN COMPONENT
-------------------------------------------- */

const TemplatesPage = () => {

  const [selectedTemplate, setSelectedTemplate] = useState(null);
  const [currentImage, setCurrentImage] = useState(0);
  const [filter, setFilter] = useState("all");

  /* -------------------------------------------
     TEMPLATES LIST (statuses cleaned)
  -------------------------------------------- */
  const templates = [
    {
      title: "Ophthalmologist",
      specialty: "Eye Care",
      status: "available",
      isDesignPhase: false,
      features: ["Eye Exams", "Booking System", "Patient Portal"],
      liveUrl: "#",
      screenshots: [Eye1, Eye2, Eye3, Eye4, Eye5],
      icon: <OphthalmologistIcon />
    },
    {
      title: "OB-GYN",
      specialty: "Women's Health",
      status: "development",
      isDesignPhase: true,
      features: ["Pregnancy Tracking", "Virtual Reception"],
      figmaLink: "#",
      screenshots: [Wom1, Wom2, Wom3, Wom4],
      icon: <OBGYNIcon />
    },
    {
      title: "Psychologist",
      specialty: "Mental Health",
      status: "development",
      isDesignPhase: true,
      features: ["Booking", "Consultation", "Blog"],
      figmaLink: "#",
      screenshots: [Psy1, Psy2, Psy3, Psy4],
      icon: <PsychologistIcon />
    },
    {
      title: "Cardiologist",
      specialty: "Heart Specialist",
      status: "development",
      isDesignPhase: true,
      features: ["Doctor Profiles", "Education", "News"],
      figmaLink: "#",
      screenshots: [Cardio1, Cardio2, Cardio3, Cardio4, Cardio5, Cardio6, Cardio7],
      icon: <CardiologistIcon />
    },
    {
      title: "Dental",
      specialty: "Dental Care",
      status: "available",
      isDesignPhase: false,
      features: ["Booking", "Gallery", "Testimonials"],
      liveUrl: "#",
      screenshots: [Dental1, Dental2, Dental3, Dental6, Dental8, Dental10],
      icon: <DentalIcon />
    },
  ];

  /* ------------------ FILTERING ------------------ */
  const filteredTemplates = templates.filter(t => {
    if (filter === "available") return t.status === "available";
    if (filter === "development") return t.status === "development";
    return true;
  });

  /* ------------------ MODAL HANDLERS ------------------ */
  const openModal = (template) => {
    setSelectedTemplate(template);
    setCurrentImage(0);
  };

  const closeModal = () => {
    setSelectedTemplate(null);
    setCurrentImage(0);
  };

  const nextImg = () => {
    if (!selectedTemplate) return;
    setCurrentImage(prev =>
      prev === selectedTemplate.screenshots.length - 1 ? 0 : prev + 1
    );
  };

  const prevImg = () => {
    if (!selectedTemplate) return;
    setCurrentImage(prev =>
      prev === 0 ? selectedTemplate.screenshots.length - 1 : prev - 1
    );
  };


  /* ----------------------------------------------
     RENDER
  ---------------------------------------------- */

  return (
    <div className="min-h-screen flex flex-col">
      <Header pageTitle="Templates" />

      <main className="flex-grow">
        <Section title="Medical Website Templates" subtitle="Select a template to preview.">

          {/* FILTER BUTTONS */}
          <div className="mb-8 flex justify-center space-x-4">
            <Button variant={filter === "all" ? "primary" : "outline"} onClick={() => setFilter("all")}>All</Button>
            <Button variant={filter === "available" ? "primary" : "outline"} onClick={() => setFilter("available")}>Available Now</Button>
            <Button variant={filter === "development" ? "primary" : "outline"} onClick={() => setFilter("development")}>In Development</Button>
          </div>

          {/* TEMPLATES GRID */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {filteredTemplates.map((template, i) => (
              <TemplateCard
                key={i}
                title={template.title}
                specialty={template.specialty}
                features={template.features}
                status={template.status === "available" ? "Available" : "In Development"}
                icon={template.icon}
                screenshots={template.screenshots}
                onViewLive={() => openModal(template)}
                onViewDesign={() => openModal(template)}
              />
            ))}
          </div>
        </Section>


        {/* MODAL */}
        {selectedTemplate && (
          <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
            <div className="bg-white max-w-4xl w-full rounded-lg p-6 relative">

              <button className="absolute top-3 right-3 text-2xl" onClick={closeModal}>&times;</button>

              <h2 className="text-3xl font-bold mb-2">{selectedTemplate.title}</h2>
              <p className="text-gray-600 mb-6">{selectedTemplate.specialty}</p>

              {/* Image Carousel */}
              <div className="relative h-80 overflow-hidden rounded-lg shadow">
                {selectedTemplate.screenshots.map((img, index) => (
                  <img
                    key={index}
                    src={img}
                    className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ${currentImage === index ? "opacity-100" : "opacity-0"}`}
                  />
                ))}

                <button className="absolute left-3 top-1/2 -translate-y-1/2 bg-black bg-opacity-40 text-white p-3 rounded-full" onClick={prevImg}>&#10094;</button>
                <button className="absolute right-3 top-1/2 -translate-y-1/2 bg-black bg-opacity-40 text-white p-3 rounded-full" onClick={nextImg}>&#10095;</button>
              </div>

              <div className="mt-6 text-center">
                <Button variant="secondary" onClick={closeModal}>Close Preview</Button>
              </div>
            </div>
          </div>
        )}

        {/* CUSTOM TEMPLATE CTA */}
        <section className="bg-accent-blue py-16 text-black" style={{ backgroundColor: "#E3F2FD" }}>
          <div className="text-center px-4">
            <h2 className="text-4xl font-bold mb-4">Don't See Your Specialty?</h2>
            <p className="text-lg mb-6 max-w-2xl mx-auto">
              We can create a custom website template tailored to your medical practice.
            </p>
            <Button variant="secondary" className="bg-white text-accent-blue hover:bg-gray-200" onClick={() => window.location.href = "/contact"}>
              Request Custom Template
            </Button>
          </div>
        </section>

      </main>

      <Footer />
    </div>
  );
};

export default TemplatesPage;
