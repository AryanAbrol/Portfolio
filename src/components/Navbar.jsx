import { useState } from "react";
import ThemeToggle from "./ThemeToggle";
import SparkleNavbar from "./lightswind/sparkle-navbar";

const navItems = ["Home", "About", "Projects", "Resume", "Contact"];

const Navbar = ({ activeIndex, onItemClick }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const handleMobileLinkClick = (index) => {
    onItemClick(index);
    setIsMenuOpen(false);
  };

  return (
    <nav className="fixed top-0 left-0 w-full bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm z-50">
      <div className="container mx-auto px-6 md:px-12 py-4 flex justify-between items-center">
        <a href="#" className="font-bold text-2xl text-blue-500">
          Portfolio
        </a>
        <div className="hidden md:flex items-center gap-6">
          <SparkleNavbar
            items={navItems}
            color="#1E90FF"
            activeIndex={activeIndex}
            onItemClick={onItemClick}
          />
          <ThemeToggle />
        </div>
        <div className="md:hidden flex items-center">
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="text-gray-800 dark:text-gray-200 focus:outline-none"
            aria-label="Toggle menu"
            aria-expanded={isMenuOpen}
          >
            <svg
              className={`w-6 h-6 transition-transform duration-300 ${
                isMenuOpen ? "rotate-180" : ""
              }`}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              {isMenuOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16m-7 6h7"
                />
              )}
            </svg>
          </button>
        </div>
      </div>
      {isMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-white/95 dark:bg-gray-900/95 shadow-lg">
          <div className="flex flex-col items-center py-4">
            {navItems.map((item, index) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className={`py-2 text-lg ${
                  activeIndex === index
                    ? "text-blue-500 font-bold"
                    : "text-gray-700 dark:text-gray-300"
                }`}
                onClick={() => handleMobileLinkClick(index)}
              >
                {item}
              </a>
            ))}
            <div className="mt-4">
              <ThemeToggle />
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;