import React, { useState } from "react";
import toast from "react-hot-toast";
import { Github, Linkedin, Twitter, Facebook, Instagram, Youtube } from "lucide-react";
import logo from "../assets/logo.jpg";

function Footer() {
  const [email, setEmail] = useState("");

  const handleSubscribe = async () => {
    if (!email) {
      toast.error("⚠️ Please enter your email");
      return;
    }

    try {
      const res = await fetch("http://localhost:5000/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });

      const data = await res.json();
      if (res.ok) {
        toast.success("✅ Subscribed successfully!");
        setEmail(""); 
      } else {
        toast.error("❌ " + data.message);
      }
    } catch (err) {
      console.error(err);
      toast.error("⚠️ Subscription failed");
    }
  };

  return (
    <footer className="bg-[rgb(16,24,40)] text-gray-300 py-12 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <div className="relative p-1 rounded-lg bg-white/5">
                <img src={logo} alt="Triotrick Logo" className="h-10 w-10 object-contain" />
              </div>
              <span className="text-2xl font-bold uppercase tracking-tight text-white">TRIOTRICK</span>
            </div>
            <p className="text-sm">
              Crafting innovative software solutions that transform businesses and drive digital success.
            </p>
            <div className="flex space-x-2">
              {[Github, Linkedin, Twitter, Facebook, Instagram, Youtube].map((Icon, idx) => (
                <a
                  key={idx}
                  href="#"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 bg-gray-800 rounded hover:bg-yellow-500 transition text-white"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Services */}
          <div className="space-y-4">
            <h3 className="font-semibold text-white">Services</h3>
            <ul className="space-y-2 text-sm">
              {["Web Development", "Mobile Development", "Cloud Solutions", "UI/UX Design", "Consulting"].map((service, idx) => (
                <li key={idx} className="hover:text-yellow-500 transition-colors cursor-pointer">
                  {service}
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div className="space-y-4">
            <h3 className="font-semibold text-white">Company</h3>
            <ul className="space-y-2 text-sm">
              {["About Us", "Our Team", "Careers", "Blog", "Contact"].map((page, idx) => (
                <li key={idx} className="hover:text-yellow-500 transition-colors cursor-pointer">
                  {page}
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div className="space-y-4">
            <h3 className="font-semibold text-white">Stay Updated</h3>
            <p className="text-sm">Subscribe to our newsletter for the latest updates and insights.</p>
            <div className="flex space-x-2">
              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="flex-1 p-2 rounded bg-gray-800 text-white border border-gray-700 focus:outline-none focus:ring-2 focus:ring-yellow-500"
              />
              <button
                onClick={handleSubscribe}
                className="bg-yellow-500 text-gray-900 px-4 py-2 rounded hover:bg-yellow-600 transition"
              >
                Subscribe
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-700 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-sm">&copy; 2025 TRIOTRICK. All rights reserved.</p>
          <div className="flex space-x-4 mt-4 md:mt-0 text-sm">
            {["Privacy Policy", "Terms of Service", "Cookie Policy"].map((item, idx) => (
              <span key={idx} className="hover:text-yellow-500 transition-colors cursor-pointer">
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
