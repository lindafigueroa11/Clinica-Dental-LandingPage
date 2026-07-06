import React from "react";
import CTA from "./components/CTA.jsx";
import Doctors from "./components/Doctors.jsx";
import FAQ from "./components/FAQ.jsx";
import FloatingWhatsApp from "./components/FloatingWhatsApp.jsx";
import Footer from "./components/Footer.jsx";
import Header from "./components/Header.jsx";
import Hero from "./components/Hero.jsx";
import Location from "./components/Location.jsx";
import Process from "./components/Process.jsx";
import Services from "./components/Services.jsx";
import Testimonials from "./components/Testimonials.jsx";
import TrustSection from "./components/TrustSection.jsx";
import WhyChooseUs from "./components/WhyChooseUs.jsx";

export default function App() {
  return (
    <div className="min-h-screen overflow-hidden bg-white text-slate-800">
      <Header />
      <main>
        <Hero />
        <TrustSection />
        <Services />
        <WhyChooseUs />
        <Process />
        <Doctors />
        <Testimonials />
        <Location />
        <FAQ />
        <CTA />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
