import React from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import About from "./components/About";
import Services from "./components/Services";
import Team from "./components/Team";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import { Toaster } from "react-hot-toast";

function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow">
         <Toaster position="top-right" reverseOrder={false} />
        <Hero />
        <About />
        <Services />
        <Team />
        <Contact />
        
      </main>
      <Footer />
    </div>
  );
}

export default App;
