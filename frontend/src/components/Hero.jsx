import React from "react";
import logo from "../assets/logo.jpg";
import Button from "./Button";
import bg1 from "../assets/bg4.jpg";

function Hero() {
  return (
    <section
      id="home"
      className="relative flex items-center justify-center min-h-[90vh] bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white overflow-hidden pt-28 md:pt-36 pb-32"
      style={{
        backgroundImage: `url(${bg1})`,
        backgroundSize: "cover", // Cover the entire section
        backgroundPosition: "center", // Center the background
        backgroundRepeat: "no-repeat",
      }}
    >
      <div className="container mx-auto text-center px-4 relative z-10">
        {/* Title */}
        <h1 className="absolute top-[40%] md:top-[80%] left-1/2 transform -translate-x-1/2 text-4xl md:text-6xl font-extrabold mb-6 animate-fadeInUp">
          <span className="bg-gradient-to-r from-yellow-400 via-orange-500 to-red-500 bg-clip-text text-transparent">
            TRIOTRICK
          </span>
          <br />
          <span className="text-yellow-200">Software Solutions</span>
        </h1>

        {/* Call-to-action (currently commented out) */}
        {/* 
        <div className="animate-fadeInUp delay-400">
          <Button href="#contact" className="px-8 py-3 text-lg font-semibold">
            Get in Touch →
          </Button>
        </div> 
        */}
      </div>

      {/* Decorative floating shapes */}
      <div className="absolute inset-0 pointer-events-none">
        <span className="absolute top-10 left-10 w-32 h-32 bg-yellow-500 opacity-20 rounded-full blur-3xl animate-pulseSlow"></span>
        <span className="absolute bottom-20 right-20 w-48 h-48 bg-pink-500 opacity-15 rounded-full blur-3xl animate-pulseSlow delay-200"></span>
        <span className="absolute top-1/2 left-1/2 w-64 h-64 bg-blue-500 opacity-10 rounded-full blur-2xl animate-pulseSlow delay-400"></span>
      </div>

      {/* Extra bottom spacing */}
      <div className="mt-24"></div>

      {/* Custom animations */}
      <style>
        {`
          @keyframes float {
            0% { transform: translateY(0px); }
            50% { transform: translateY(-15px); }
            100% { transform: translateY(0px); }
          }
          .animate-float {
            animation: float 4s ease-in-out infinite;
          }

          @keyframes fadeInUp {
            0% { opacity: 0; transform: translateY(20px); }
            100% { opacity: 1; transform: translateY(0); }
          }
          .animate-fadeInUp {
            animation: fadeInUp 1s ease forwards;
          }
          .delay-200 {
            animation-delay: 0.2s;
          }
          .delay-400 {
            animation-delay: 0.4s;
          }

          @keyframes pulseSlow {
            0%, 100% { transform: scale(1); opacity: var(--opacity, 0.2); }
            50% { transform: scale(1.2); opacity: var(--opacity, 0.1); }
          }
          .animate-pulseSlow {
            animation: pulseSlow 6s ease-in-out infinite;
          }
          .delay-200 { animation-delay: 2s; }
          .delay-400 { animation-delay: 4s; }
        `}
      </style>
    </section>
  );
}

export default Hero;
