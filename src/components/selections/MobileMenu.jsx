import { useEffect } from "react";

export const MobileMenu = ({ menuOpen, setMenuOpen }) => {
  return (
    <div
      className={`fixed top-0 right-0 z-50 
                  transition-all duration-300 ease-in-out
                  ${menuOpen ? "w-64 h-auto opacity-100" : "w-0 h-0 opacity-0 pointer-events-none"}`}
    >
      {/* Menu Panel */}
      <div
        className={`relative bg-[rgba(10,20,10,0.95)] backdrop-blur-md 
                    border-l border-green-500/30 rounded-bl-2xl shadow-lg
                    transition-all duration-500 ease-in-out
                    ${menuOpen ? "p-6 w-64" : "p-0 w-0"}`}
      >
        {/* Close Button (top-right inside the panel) */}
        <button
          onClick={() => setMenuOpen(false)}
          className="absolute top-3 right-3 text-green-400 text-3xl 
                     hover:text-green-300 focus:outline-none cursor-pointer transition"
          aria-label="Close Menu"
        >
          &times;
        </button>

        {/* Navigation Links (left-aligned but panel on the right) */}
        <nav
          className={`flex flex-col items-start text-left space-y-4 mt-10 transition-all duration-300
                      ${menuOpen ? "opacity-100 translate-x-0" : "opacity-0 translate-x-4"}`}
        >
          {["Home", "About", "Projects", "Contact"].map((link, i) => (
            <a
              key={i}
              href={`#${link.toLowerCase()}`}
              onClick={() => setMenuOpen(false)}
              className="text-lg font-semibold text-green-300 hover:text-white 
                         hover:translate-x-2 transition-transform duration-300"
            >
              {link}
            </a>
          ))}
        </nav>
      </div>
    </div>
  );
};
