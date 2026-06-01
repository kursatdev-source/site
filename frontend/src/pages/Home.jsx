import React from "react";
import Header from "../components/Header";
import Hero from "../components/Hero";
import ProblemSolution from "../components/ProblemSolution";
import Services from "../components/Services";
import Process from "../components/Process";
import WhyUs from "../components/WhyUs";
import Packages from "../components/Packages";
import Testimonials from "../components/Testimonials";
import Academy from "../components/Academy";
import FAQ from "../components/FAQ";
import Contact from "../components/Contact";
import Footer, { WhatsAppButton } from "../components/Footer";

const Home = () => {
  return (
    <div className="bg-[#0a1020] min-h-screen overflow-x-hidden">
      <Header />
      <main>
        <Hero />
        <ProblemSolution />
        <Services />
        <Process />
        <WhyUs />
        <Packages />
        <Testimonials />
        <Academy />
        <FAQ />
        <Contact />
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
};

export default Home;
