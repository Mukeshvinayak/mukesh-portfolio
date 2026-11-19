import { useState, useEffect } from "react";
import { FaBars, FaTimes } from "react-icons/fa";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Skills", href: "#skills" },
    { name: "Experience", href: "#experience" },
    { name: "Projects", href: "#projects" },
    { name: "Education", href: "#education" },
    { name: "Contact", href: "#contact" },
  ];

  useEffect(() => {
    const sections = navLinks
      .map((link) => document.querySelector(link.href))
      .filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      {
        rootMargin: "-20% 0px -65% 0px",
      }
    );

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <nav className="fixed top-0 left-0 w-full z-50
      bg-[#080b14]/80 backdrop-blur-xl
      border-b border-white/10">

      <div className="container-custom h-20
        flex items-center justify-between">

        {/* LOGO */}
        <a href="#home" onClick={closeMenu}
          className="text-2xl font-bold">
          Mukesh<span className="gradient-text">.</span>
        </a>

        {/* DESKTOP NAVIGATION */}
        <div className="hidden lg:flex items-center gap-7">

          {navLinks.map((link) => {
            const sectionId = link.href.substring(1);

            return (
              <a
                key={link.name}
                href={link.href}
                className={`text-sm font-medium transition-all duration-300
                  ${
                    activeSection === sectionId
                      ? "text-purple-400"
                      : "text-gray-400 hover:text-purple-400"
                  }`}
              >
                {link.name}

                {activeSection === sectionId && (
                  <span className="block h-0.5 bg-purple-500 mt-1 rounded-full" />
                )}
              </a>
            );
          })}

        </div>

        {/* MOBILE MENU BUTTON */}
        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          className="lg:hidden text-white text-xl"
        >
          {menuOpen ? <FaTimes /> : <FaBars />}
        </button>

      </div>

    {/* MOBILE NAVIGATION */}
<div
  className={`lg:hidden absolute top-20 left-0 w-full
    bg-[#080b14]/95 backdrop-blur-xl
    border-b border-white/10
    transition-all duration-300 ease-in-out
    ${
      menuOpen
        ? "opacity-100 visible translate-y-0"
        : "opacity-0 invisible -translate-y-3"
    }`}
>
  <div className="px-6 py-6 flex flex-col gap-2">

    {navLinks.map((link) => {
      const sectionId = link.href.substring(1);

      return (
        <a
          key={link.name}
          href={link.href}
          onClick={closeMenu}
          className={`flex items-center justify-between
            px-4 py-3 rounded-xl text-sm font-medium
            transition-all duration-300
            ${
              activeSection === sectionId
                ? "bg-purple-500/10 text-purple-400 border border-purple-500/20"
                : "text-gray-300 hover:bg-white/5 hover:text-purple-400"
            }`}
        >
          {link.name}

          {activeSection === sectionId && (
            <span className="w-2 h-2 rounded-full bg-purple-400" />
          )}
        </a>
      );
    })}

  </div>
</div>

    </nav>
  );
}

export default Navbar;