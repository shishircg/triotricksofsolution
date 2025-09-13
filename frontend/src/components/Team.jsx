import React from "react";
import { Github, Linkedin, Twitter } from "lucide-react";
import { FaQuoteLeft } from "react-icons/fa";
import paras from "../assets/paras.jpg";
import nilesh from "../assets/nilesh.jpg";
import shishir from "../assets/shishir.jpg";
import dipak from "../assets/deepak.jpeg";
import sohan from "../assets/sohan.jpg";

function Team() {
  const team = [
    {
      name: "Paras Subedi",
      role: "CEO & Full-Stack Developer",
      image: paras,
      bio: "Visionary tech leader and full stack developer with expertise in building scalable digital solutions. Passionate about innovation, clean code, and leadership.",
      social: { linkedin: "#", github: "#", twitter: "#" },
    },
    {
      name: "Nilesh Karn",
      role: "CTO & Backend Architect",
      image: nilesh,
      bio: "Backend architecture expert with deep knowledge of cloud, scalability, and performance optimization.",
      social: { linkedin: "#", github: "#", twitter: "#" },
    },
    {
      name: "Shishir Chandra Gautam",
      role: "Lead Frontend Developer",
      image: shishir,
      bio: "Passionate about crafting beautiful UIs and smooth UX with React and TypeScript.",
      social: { linkedin: "#", github: "#", twitter: "#" },
    },
    {
      name: "Dipak Shanki",
      role: "Full-Stack Developer & Data Science",
      image: dipak,
      bio: "MERN developer and data enthusiast using analytics and ML to drive business success.",
      social: { linkedin: "#", github: "https://github.com/dipak-shaaki", twitter: "#" },
    },
    {
      name: "Sohan Acchami",
      role: "Mobile Developer",
      image: sohan,
      bio: "Specialist in React Native & Flutter with multiple published apps.",
      social: { linkedin: "#", github: "#", twitter: "#" },
    },
  ];

  return (
    <section id="team" className="py-20" style={{ backgroundColor: "rgb(16,24,40)" }}>
      <div className="container mx-auto px-6">
        {/* Section Heading */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-extrabold mb-4 text-white">
            Meet Our <span className="text-yellow-500">Team</span>
          </h2>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto">
            Our diverse team of experts combines creativity, experience, and technical expertise to deliver world-class software solutions.
          </p>
        </div>

        {/* Team Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {team.map((member, index) => (
            <div
              key={index}
              className="group bg-gray-800 rounded-xl shadow-lg hover:shadow-2xl 
                         transition-all duration-300 p-6 text-center border border-gray-700"
            >
              {/* Image */}
              <div className="w-28 h-28 mx-auto mb-6 rounded-full overflow-hidden shadow-md ring-4 ring-gray-700 group-hover:scale-105 transition-transform">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Name & Role */}
              <h3 className="text-xl font-bold text-white">{member.name}</h3>
              <p className="text-sm font-medium text-yellow-400 uppercase tracking-wide mb-4">
                {member.role}
              </p>

              {/* Bio */}
              <p className="text-gray-300 text-sm mb-6 leading-relaxed relative">
                <FaQuoteLeft className="absolute -top-3 -left-3 text-yellow-600 opacity-30 text-lg" />
                {member.bio}
              </p>

              {/* Socials */}
              <div className="flex justify-center gap-4">
                {member.social.linkedin && (
                  <a
                    href={member.social.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-400 hover:text-blue-500 transition"
                  >
                    <Linkedin className="h-5 w-5" />
                  </a>
                )}
                {member.social.github && (
                  <a
                    href={member.social.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-400 hover:text-white transition"
                  >
                    <Github className="h-5 w-5" />
                  </a>
                )}
                {member.social.twitter && (
                  <a
                    href={member.social.twitter}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-400 hover:text-sky-400 transition"
                  >
                    <Twitter className="h-5 w-5" />
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Team;
