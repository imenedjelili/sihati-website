import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import Section from '../components/Section';
import TeamMemberCard from '../components/TeamMemberCard';
import ProcessStep from '../components/ProcessStep';
import Button from '../components/Button';
import { FaLinkedin, FaInstagram, FaEnvelope } from 'react-icons/fa';
import { FaShieldAlt, FaPaintBrush, FaLaptopCode, FaRocketchat, FaClock } from 'react-icons/fa';
import Imene from '../assets/team/imene.jpg';
import Imen from '../assets/team/imen.png';
import Hadjer from '../assets/team/hadjer.png';
import Serine from '../assets/team/serine.png';
import Amira from '../assets/team/amira.png';
import Line from '../assets/team/lina.png';
import Mouataz from '../assets/team/mouataz.png';
import Team from '../assets/team/team.png';
const TeamPage = () => {
  const teamMembers = [
    { 
      name: "Imene Fatma Djelili", 
      role: "CEO & Project Manager", 
      imageSrc: Imene, 
      socialLinks: [
        { platform: "LinkedIn", url: "#", icon: <FaLinkedin /> },
        { platform: "Email", url: "mailto:fatma.imene.djelili@ensia.edu.dz", icon: <FaEnvelope /> }
      ] 
    },
    { 
      name: "Hadjer Bouallag", 
      role: "UI/UX Designer", 
      imageSrc: Hadjer, 
      socialLinks: [{ platform: "LinkedIn", url: "#", icon: <FaLinkedin /> }] 
    },
    { 
      name: "Serine Naas", 
      role: "UI/UX Designer", 
      imageSrc: Serine, 
      socialLinks: [{ platform: "LinkedIn", url: "#", icon: <FaLinkedin /> }] 
    },
    { 
      name: "Lina Selma Ouadah", 
      role: "Frontend Developer", 
      imageSrc: Line, 
      socialLinks: [{ platform: "LinkedIn", url: "#", icon: <FaLinkedin /> }] 
    },
    { 
      name: "Amira Mereddef", 
      role: "Frontend Developer", 
      imageSrc: Amira, 
      socialLinks: [{ platform: "LinkedIn", url: "#", icon: <FaLinkedin /> }] 
    },
    { 
      name: "Imen Benelhadj Djelloul", 
      role: "Frontend Developer", 
      imageSrc: Imen, 
      socialLinks: [{ platform: "LinkedIn", url: "#", icon: <FaLinkedin /> }] 
    },
    { 
      name: "Mouataz Ferhat", 
      role: "Content Writer & Video Editor", 
      imageSrc: Mouataz, 
      socialLinks: [
        { platform: "LinkedIn", url: "#", icon: <FaLinkedin /> },
        { platform: "Instagram", url: "#", icon: <FaInstagram /> }
      ] 
    },
  ];

  const processSteps = [
    { 
      stepNumber: 1, 
      title: "Discovery & Planning", 
      description: "Free 45-minute consultation to understand your needs, objectives, and select the appropriate template." 
    },
    { 
      stepNumber: 2, 
      title: "Contract & Requirements", 
      description: "Agreement on project scope, timeline, and 50% deposit payment. Detailed requirements analysis." 
    },
    { 
      stepNumber: 3, 
      title: "Design & Development", 
      description: "Template adaptation in Figma, React.js frontend and Django backend development with weekly updates." 
    },
    { 
      stepNumber: 4, 
      title: "Testing & Quality", 
      description: "Rigorous testing on multiple devices, forms testing, security verification, and performance optimization." 
    },
    { 
      stepNumber: 5, 
      title: "Training & Documentation", 
      description: "Live training session (1-2h), personalized tutorial videos, and complete documentation delivery." 
    },
    { 
      stepNumber: 6, 
      title: "Launch & Deploy", 
      description: "Website goes live with final checks, 50% balance payment, and immediate accessibility." 
    },
    { 
      stepNumber: 7, 
      title: "Post-Launch Support", 
      description: "30-day technical support included for bug fixes, minor adjustments, and technical assistance." 
    },
    { 
      stepNumber: 8, 
      title: "Ongoing Success", 
      description: "Monthly follow-up for 3 months, optional maintenance packages, and priority support for clients." 
    },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Header pageTitle="Team" />
      <main className="flex-grow">
        <Section title="Our Story" subtitle="Algeria's first medical-only web development service.">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="text-left">
              <p className="text-lg text-gray-600 mb-6">
                SIHATI was founded with a clear vision: to become Algeria's leading provider of professional medical website solutions. We recognized that 70% of Algerian doctors lack adequate online presence, relying only on social media or outdated websites. This gap inspired us to create a specialized service exclusively for healthcare providers.
              </p>
              <p className="text-lg text-gray-600 mb-6">
                What makes us unique is our singular focus on the medical sector. We've developed 13 specialized templates for different medical specialties, from cardiology to dermatology, from dental clinics to medical laboratories. Every design follows healthcare industry standards, ensuring professionalism and patient trust.
              </p>
              <p className="text-lg text-gray-600">
                Our mission is to provide high-quality, professionally designed websites specifically tailored for Algeria's healthcare sector. Through modern technology (React.js + Django), culturally appropriate bilingual design (Arabic/French), and exceptional service, we help medical professionals establish their digital presence, connect with patients, and grow their practices while maintaining the highest standards of professionalism and data security.
              </p>
            </div>
            <div className="relative">
              <img src={Team} alt="SIHATI Team" className="rounded-lg shadow-2xl w-full h-auto" />
            </div>
          </div>
        </Section>

        <Section className="bg-light-gray">
          <h2 className="text-4xl font-bold text-dark-blue mb-3">Why Choose SIHATI?</h2>
          <p className="text-lg text-gray-600 mb-12 max-w-3xl mx-auto">
            Our unique advantages that set us apart in Algeria's healthcare sector.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-4">
              <div className="text-accent-blue text-4xl mb-4 inline-block p-3 border-2 border-accent-blue rounded-full"><FaShieldAlt /></div>
              <h3 className="text-xl font-semibold text-dark-blue mb-3">Medical-Only Service</h3>
              <p className="text-gray-600">The only service in Algeria exclusively specialized in the medical sector with deep healthcare expertise.</p>
            </div>
            <div className="text-center p-4">
              <div className="text-accent-blue text-4xl mb-4 inline-block p-3 border-2 border-accent-blue rounded-full"><FaClock /></div>
              <h3 className="text-xl font-semibold text-dark-blue mb-3">Fast Delivery</h3>
              <p className="text-gray-600">2-4 weeks delivery time vs 2-4 months with traditional agencies. Save over 30 hours of work.</p>
            </div>
            <div className="text-center p-4">
              <div className="text-accent-blue text-4xl mb-4 inline-block p-3 border-2 border-accent-blue rounded-full"><FaPaintBrush /></div>
              <h3 className="text-xl font-semibold text-dark-blue mb-3">Bilingual & Mobile-First</h3>
              <p className="text-gray-600">Arabic and French integrated. Responsive design optimized for all devices, especially smartphones.</p>
            </div>
            <div className="text-center p-4">
              <div className="text-accent-blue text-4xl mb-4 inline-block p-3 border-2 border-accent-blue rounded-full"><FaLaptopCode /></div>
              <h3 className="text-xl font-semibold text-dark-blue mb-3">Modern Technology</h3>
              <p className="text-gray-600">React.js frontend with Django backend. Professional, scalable, and secure solutions with GDPR compliance.</p>
            </div>
            <div className="text-center p-4">
              <div className="text-accent-blue text-4xl mb-4 inline-block p-3 border-2 border-accent-blue rounded-full"><FaRocketchat /></div>
              <h3 className="text-xl font-semibold text-dark-blue mb-3">Dedicated Support</h3>
              <p className="text-gray-600">48-hour response guarantee, weekly updates, 30-day post-launch support, and complete training included.</p>
            </div>
          </div>
        </Section>

        <Section title="Meet the Team" subtitle="The talented professionals behind SIHATI's success.">
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-8">
            {teamMembers.map((member, index) => (
              <TeamMemberCard
                key={index}
                name={member.name}
                role={member.role}
                imageSrc={member.imageSrc}
                socialLinks={member.socialLinks}
              />
            ))}
          </div>
        </Section>

        <Section className="bg-light-gray">
          <h2 className="text-4xl font-bold text-dark-blue mb-3">Our Process</h2>
          <p className="text-lg text-gray-600 mb-12 max-w-3xl mx-auto">
            See how we bring your vision to life, step by step.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-y-8">
            {processSteps.map((step, index) => (
              <ProcessStep
                key={index}
                stepNumber={step.stepNumber}
                title={step.title}
                description={step.description}
                className={index < processSteps.length - 1 ? "border-r pr-4" : ""}
              />
            ))}
          </div>
        </Section>

        <section className="text-black py-20 text-center" style={{ backgroundColor: "#E3F2FD" }}>
          <div className="container mx-auto px-4">
            <h2 className="text-4xl font-bold mb-4">Join Our Team</h2>
            <p className="text-lg mb-8 max-w-2xl mx-auto">
              We're always looking for talented individuals to join our growing team. If you're passionate about web development and making a difference in healthcare, we encourage you to apply.
            </p>
            <Button onClick={() => window.location.href = 'mailto:fatma.imene.djelili@ensia.edu.dz'} variant="secondary" className="bg-white text-accent-blue hover:bg-gray-200">
              Apply Now
            </Button>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default TeamPage;