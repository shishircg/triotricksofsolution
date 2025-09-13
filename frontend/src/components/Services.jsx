import React from "react";
import { FaGlobe, FaPaintBrush, FaRocket, FaMobileAlt, FaDatabase } from "react-icons/fa";

function Services() {
  const services = [
    {
      icon: <FaGlobe className="text-indigo-500 text-3xl" />,
      title: "Web Development",
      desc: "Responsive and modern websites built with React & Tailwind.",
      features: ["Responsive Design", "SEO Friendly", "Modern Frameworks"],
    },
    {
      icon: <FaPaintBrush className="text-yellow-500 text-3xl" />,
      title: "UI/UX Design",
      desc: "Clean, user-friendly, and accessible design principles.",
      features: ["User Research", "Wireframing", "Prototyping"],
    },
    {
      icon: <FaRocket className="text-green-500 text-3xl" />,
      title: "Performance Optimization",
      desc: "Fast, scalable, and optimized web solutions.",
      features: ["Code Optimization", "Caching", "Best Practices"],
    },
    {
      icon: <FaMobileAlt className="text-pink-500 text-3xl" />,
      title: "Mobile Development",
      desc: "Cross-platform mobile applications for iOS and Android.",
      features: ["React Native", "Flutter", "App Store Deployment"],
    },
    {
      icon: <FaDatabase className="text-blue-500 text-3xl" />,
      title: "Backend Development",
      desc: "Robust backend systems with APIs, databases, and server logic.",
      features: ["REST APIs", "GraphQL", "Database Design", "Microservices"],
    },
  ];

  return (
    <section id="services" className="py-20 bg-gray-900 text-white">
      <div className="container mx-auto px-6">
        {/* Section Heading */}
        <h2 className="text-4xl font-extrabold text-center mb-12">
          Our <span className="text-yellow-400">Services</span>
        </h2>

        {/* Service Cards */}
        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-gray-800 rounded-lg p-6 shadow-lg hover:shadow-yellow-400/20 
                         hover:-translate-y-2 transition-transform duration-300"
            >
              <div className="flex justify-center items-center w-14 h-14 mx-auto mb-4 rounded-full bg-gray-700">
                {service.icon}
              </div>
              <h3 className="text-xl font-semibold text-center mb-2">
                {service.title}
              </h3>
              <p className="text-gray-400 text-center mb-4">{service.desc}</p>
              <ul className="text-gray-300 text-sm space-y-2">
                {service.features.map((feature, i) => (
                  <li key={i} className="flex items-center">
                    <span className="h-2 w-2 bg-yellow-400 rounded-full mr-2"></span>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Services;
