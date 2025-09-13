import { useState, useEffect } from "react";
import { FiMenu, FiX } from "react-icons/fi";
import logo from "../assets/logo.jpg";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false); // Track scroll state

  const navigation = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Services", href: "#services" },
    { name: "Team", href: "#team" },
    { name: "Contact", href: "#contact" },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50); // Detect scroll
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 transition-all duration-300 ease-in-out">
      <div
        className={`relative max-w-7xl mx-auto px-4 sm:px-6 transition-all duration-300 ease-in-out ${
          scrolled ? "py-2" : "py-6"
        }`}
      >
        {/* Left: logo */}
        <a
          href="/"
          className="absolute left-4 sm:left-6 top-4 md:top-6 flex items-center gap-2 pointer-events-auto rounded-full backdrop-blur-md transition-all"
          style={{
            transform: scrolled ? "scale(0.9)" : "scale(1)",
            transition: "transform 0.3s ease-in-out",
          }}
        >
          <img
            src={logo}
            alt="Triotrick Logo"
            className="h-24 w-24 md:h-20 md:w-20 rounded-full object-cover"
          />
        </a>

        {/* Center: floating pill navbar */}
        <div className="hidden md:block absolute left-1/2 -translate-x-1/2 top-6 pointer-events-auto">
          <nav className="flex items-center gap-8 px-8 py-4 rounded-full bg-white/95 backdrop-blur-xl ring-1 ring-black/10 shadow-[0_12px_40px_rgba(0,0,0,0.25)] transition-all duration-300 ease-in-out">
            {navigation.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className={`text-sm font-medium transition-colors ${
                  item.name === "Home"
                    ? "text-red-500"
                    : "text-gray-700 hover:text-red-500"
                }`}
              >
                {item.name}
              </a>
            ))}
          </nav>
        </div>

        {/* Right: CTA */}
        <a
          href="#contact"
          className={`hidden md:inline-block absolute right-4 sm:right-6 top-4 md:top-6 rounded-full px-5 py-2 font-medium text-white bg-[#f2b705] hover:bg-[#e3a804] shadow-md hover:shadow-lg transition-all pointer-events-auto ${
            scrolled ? "scale-75" : "scale-100"
          } transition-transform`}
        >
          Get Started →
        </a>

        {/* Mobile top bar */}
        <div className="md:hidden flex items-center justify-between py-4 pointer-events-auto">
          <a href="/" className="flex items-center gap-2">
          
           
          </a>
          <button
            className="p-2 rounded-lg text-white/90 hover:bg-white/10 transition"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <FiX size={28} /> : <FiMenu size={28} />}
          </button>
        </div>

        {/* Mobile nav (pill) */}
        {isOpen && (
          <div className="md:hidden mt-2 pointer-events-auto">
            <nav className="mx-1 rounded-2xl bg-white/95 backdrop-blur-xl ring-1 ring-black/10 shadow-[0_12px_40px_rgba(0,0,0,0.25)] p-4">
              {navigation.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  className="block py-2 text-base font-medium text-gray-700 hover:text-red-500"
                  onClick={() => setIsOpen(false)}
                >
                  {item.name}
                </a>
              ))}
              <a
                href="#contact"
                className="mt-4 block text-center rounded-full px-6 py-2 font-medium text-white bg-[#f2b705] hover:bg-[#e3a804] shadow-md hover:shadow-lg transition-all"
                onClick={() => setIsOpen(false)}
              >
                Get Started →
              </a>
            </nav>
          </div>
        )}

        {/* spacer so absolute elements have room; no visual effect */}
        <div className="h-0 md:h-24" />
      </div>
    </header>
  );
}