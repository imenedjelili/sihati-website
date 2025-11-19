import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import Button from '../components/Button';
import Section from '../components/Section';

const ButtonPage = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Header pageTitle="Button Example" />
      <main className="flex-grow">
        <Section title="Button Examples">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <h3 className="text-xl font-semibold mb-4">Primary Button</h3>
              <Button onClick={() => {}}>Click Me</Button>
            </div>
            <div>
              <h3 className="text-xl font-semibold mb-4">Secondary Button</h3>
              <Button onClick={() => {}} variant="secondary">Click Me</Button>
            </div>
            <div>
              <h3 className="text-xl font-semibold mb-4">Outline Button</h3>
              <Button onClick={() => {}} variant="outline">Click Me</Button>
            </div>
            <div>
              <h3 className="text-xl font-semibold mb-4">Text Button</h3>
              <Button onClick={() => {}} variant="text">Click Me</Button>
            </div>
            <div>
              <h3 className="text-xl font-semibold mb-4">Disabled Button</h3>
              <Button onClick={() => {}} disabled>Disabled</Button>
            </div>
            <div>
              <h3 className="text-xl font-semibold mb-4">Full Width Button</h3>
              <Button onClick={() => {}} className="w-full">Full Width</Button>
            </div>
          </div>
        </Section>
      </main>
      <Footer />
    </div>
  );
};

export default ButtonPage;