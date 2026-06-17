import React from 'react';
import CyberBackground from './components/CyberBackground';
import MouseTracker from './components/MouseTracker';
import Navbar from './sections/Navbar';
import Hero from './sections/Hero';
import About from './sections/About';
import Skills from './sections/Skills';
import Projects from './sections/Projects';
import Certificates from './sections/Certificates';
import Contact from './sections/Contact';
import Footer from './sections/Footer';

export default function App() {
  return (
    <div className="relative min-h-screen text-gray-100 flex flex-col font-sans select-none antialiased">
      {/* 1. Cybernetic Animated Background Overlay */}
      <CyberBackground />
      <MouseTracker />

      {/* 2. Fixed Floating Header Navbar */}
      <Navbar />

      {/* 3. Main Content Sections */}
      <main className="flex-grow">
        {/* Landing Section (Command Center Interface) */}
        <Hero />

        {/* Developer Profile Section */}
        <About />

        {/* Technology Toolkit Grid */}
        <Skills />

        {/* Featured Case Studies / Projects */}
        <Projects />

        {/* Verified Credentials */}
        <Certificates />

        {/* Live Telemetry Contact Link Form */}
        <Contact />
      </main>

      {/* 4. Global Stats Telemetry Footer */}
      <Footer />
    </div>
  );
}
