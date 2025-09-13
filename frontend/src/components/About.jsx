import React from "react";
import { FaBullseye, FaLightbulb, FaCheckCircle, FaAward } from "react-icons/fa";

function About() {
  const features = [
    {
      icon: <FaBullseye size={30} />,
      title: "Mission-Driven",
      description:
        "We're committed to delivering software solutions that make a real impact on your business.",
    },
    {
      icon: <FaLightbulb size={30} />,
      title: "Innovation First",
      description:
        "We stay ahead of technology trends to provide cutting-edge solutions for our clients.",
    },
    {
      icon: <FaCheckCircle size={30} />,
      title: "Quality Assured",
      description:
        "Every project undergoes rigorous testing and quality assurance processes.",
    },
    {
      icon: <FaAward size={30} />,
      title: "Excellence",
      description:
        "We strive for excellence in every aspect of our work, from code to customer service.",
    },
  ];

  return (
    <section
      id="about"
      className="py-20 bg-gray-900 text-white relative overflow-hidden"
    >
      <div className="container mx-auto px-6 text-center">
        {/* Title */}
        <h2 className="text-4xl font-extrabold mb-6 animate-fadeInUp">
          About <span className="text-yellow-400">TRIOTRICK</span>
        </h2>
        <p className="text-lg text-gray-300 max-w-3xl mx-auto mb-12 animate-fadeInUp delay-200">
          Founded with a vision to bridge the gap between innovative technology
          and practical business solutions, TRIOTRICK has been at the forefront
          of software development, delivering exceptional results for clients
          worldwide.
        </p>

        {/* Features Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-gray-800 rounded-lg p-6 shadow-lg hover:shadow-yellow-400/30 
                         hover:-translate-y-2 transition-transform duration-300 
                         animate-fadeInUp"
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              <div className="flex justify-center items-center w-14 h-14 mx-auto mb-4 rounded-full bg-gray-700 text-yellow-400">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
              <p className="text-gray-400 text-sm">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Animations */}
      <style>
        {`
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
        `}
      </style>
    </section>
  );
}

export default About;
