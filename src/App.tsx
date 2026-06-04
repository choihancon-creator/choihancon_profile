/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Header from "./components/Header";
import Hero from "./components/Hero";
import About from "./components/About";
import Courses from "./components/Courses";
import Channel from "./components/Channel";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen bg-brand-dark flex flex-col selection:bg-brand-cyan/20 selection:text-white">
      {/* Sleek top navigation */}
      <Header />
      
      {/* Main landing screen segments */}
      <main className="flex-grow">
        <Hero />
        <About />
        <Courses />
        <Channel />
        <Contact />
      </main>
      
      {/* Footer copyright segment */}
      <Footer />
    </div>
  );
}
