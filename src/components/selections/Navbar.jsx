import { useEffect } from "react";

export const Navbar = ({ menuOpen, setMenuOpen }) => {
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
  }, [menuOpen]);

  return (
    <nav
      className="fixed top-0 w-full z-40 
                 bg-[rgba(10,15,10,0.9)] backdrop-blur-md 
                 border-b border-green-500/30 
                 shadow-[0_0_15px_rgba(34,197,94,0.3)] 
                 transition-all duration-300"
    >
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          {/* Logo / Name */}
          <a
            href="#home"
            className="font-mono text-4xl md:text-5xl font-bold tracking-wide"
          >
            <span className="bg-linear-to-r from-green-400 to-lime-300 bg-clip-text text-transparent">
              KM
            </span>
          </a>

          {/* Burger Menu (Mobile) */}
          <div
            className="w-7 h-5 relative cursor-pointer md:hidden text-green-400 text-3xl transition hover:text-green-300"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            &#9776;
          </div>

          {/* Navigation Links */}
          <div className="hidden md:flex items-center space-x-8">
            <a
              href="#home"
              className="text-green-300 hover:text-white transition-all duration-200 hover:drop-shadow-[0_0_6px_rgba(34,197,94,0.8)]"
            >
              Home
            </a>
            <a
              href="#about"
              className="text-green-300 hover:text-white transition-all duration-200 hover:drop-shadow-[0_0_6px_rgba(34,197,94,0.8)]"
            >
              About
            </a>
            <a
              href="#projects"
              className="text-green-300 hover:text-white transition-all duration-200 hover:drop-shadow-[0_0_6px_rgba(34,197,94,0.8)]"
            >
              Projects
            </a>
            <a
              href="#contact"
              className="text-green-300 hover:text-white transition-all duration-200 hover:drop-shadow-[0_0_6px_rgba(34,197,94,0.8)]"
            >
              Contact
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
};
