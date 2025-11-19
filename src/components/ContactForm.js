import React from 'react';
import Button from './Button';
import Input from './Input';

const ContactForm = ({ formType }) => {
  const isForClients = formType === 'clients';
  const isForContributors = formType === 'contributors';

  return (
    <form className="space-y-5">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <Input label="Full Name" type="text" placeholder="Enter your full name" required />
        <Input label={isForClients ? "Phone Number" : "Portfolio URL"} type={isForClients ? "tel" : "url"} placeholder={isForClients ? "Enter your phone number" : "Paste your portfolio URL"} required={!isForClients} />
        {!isForClients && <Input label="Email" type="email" placeholder="Enter your email" required />}
        {isForClients && <Input label="Email" type="email" placeholder="Enter your email" required />}
      </div>

      {isForClients && (
        <>
          <Input label="Type of Specialty" type="text" placeholder="e.g., Cardiology, Dermatology" required />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <label htmlFor="projectType" className="block text-sm font-medium text-gray-700">Project Type</label>
            <select id="projectType" name="projectType" className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-accent-blue focus:ring-accent-blue sm:text-sm py-2 px-3">
              <option>Select Project Type</option>
              <option>New Website</option>
              <option>Website Redesign</option>
              <option>Maintenance</option>
            </select>
            <label htmlFor="service" className="block text-sm font-medium text-gray-700">Service</label>
            <select id="service" name="service" className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-accent-blue focus:ring-accent-blue sm:text-sm py-2 px-3">
              <option>Select Service</option>
              <option>Web Development</option>
              <option>UI/UX Design</option>
              <option>Hosting & Deployment</option>
            </select>
          </div>
        </>
      )}

      {isForContributors && (
        <>
          <Input label="Date" type="date" placeholder="Select date" required />
          <Input label="Resume/CV URL" type="url" placeholder="Paste your resume/cv URL" required />
        </>
      )}

      <Input
        label="Message"
        type="textarea"
        placeholder={isForClients ? "Tell us about your project..." : "Tell us about your experience and why you'd like to join..."}
        rows={4}
        required
      />

      <Button type="submit" variant="primary">
        {isForClients ? "Send Message" : "Submit Application"}
      </Button>
    </form>
  );
};

export default ContactForm;