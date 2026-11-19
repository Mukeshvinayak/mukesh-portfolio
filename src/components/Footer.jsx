import {
  FaGithub,
  FaLinkedinIn,
  FaEnvelope,
  FaArrowUp,
} from "react-icons/fa";

function Footer() {
  const currentYear = new Date().getFullYear();

  const navigation = [
    { name: "Home", link: "#home" },
    { name: "About", link: "#about" },
    { name: "Skills", link: "#skills" },
    { name: "Experience", link: "#experience" },
    { name: "Projects", link: "#projects" },
    { name: "Education", link: "#education" },
    { name: "Contact", link: "#contact" },
  ];

  const socialLinks = [
    {
      icon: <FaGithub />,
      label: "GitHub",
      link: "https://github.com/Mukeshvinayak",
    },
    {
      icon: <FaLinkedinIn />,
      label: "LinkedIn",
      link: "https://www.linkedin.com/in/mukesh-v-2905832ab?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app",
    },
    {
      icon: <FaEnvelope />,
      label: "Email",
      link: "mailto:mukeshvinayak44@gmail.com",
    },
  ];

  return (
    <footer className="relative border-t border-white/10 pt-14 pb-8">

      <div className="container-custom">

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 lg:gap-16 mb-12">

          {/* Brand */}
          <div>
            <a
              href="#home"
              className="inline-block text-2xl font-bold hover:opacity-80 transition-opacity"
            >
              Mukesh<span className="gradient-text">.</span>
            </a>

            <p className="text-gray-400 mt-4 leading-7 max-w-sm">
              Full Stack Developer passionate about building
              modern, responsive and user-friendly web applications.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="text-lg font-semibold mb-5">
              Quick Links
            </h3>

            <div className="grid grid-cols-2 gap-x-6 gap-y-3">
              {navigation.map((item) => (
                <a
                  key={item.name}
                  href={item.link}
                  className="text-gray-400 text-sm hover:text-purple-400 hover:translate-x-1 transition-all duration-300"
                >
                  {item.name}
                </a>
              ))}
            </div>
          </div>

          {/* Social Links */}
          <div>
            <h3 className="text-lg font-semibold mb-5">
              Connect With Me
            </h3>

            <div className="flex gap-4">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.link}
                  target={
                    social.link.startsWith("mailto:")
                      ? undefined
                      : "_blank"
                  }
                  rel={
                    social.link.startsWith("mailto:")
                      ? undefined
                      : "noopener noreferrer"
                  }
                  aria-label={social.label}
                  className="w-11 h-11 rounded-xl glass-card border border-white/10 flex items-center justify-center text-gray-300 hover:text-white hover:bg-purple-600 hover:border-purple-500 hover:-translate-y-1 transition-all duration-300"
                >
                  {social.icon}
                </a>
              ))}
            </div>

            <p className="text-gray-500 text-sm mt-5">
              Feel free to reach out for opportunities and collaborations.
            </p>
          </div>

        </div>

        {/* Copyright */}
        <div className="border-t border-white/10 pt-7 flex flex-col sm:flex-row justify-between items-center gap-5">

          <p className="text-gray-500 text-sm text-center">
            © {currentYear} Mukesh. All rights reserved.
          </p>

          <a
            href="#home"
            aria-label="Back to top"
            className="group flex items-center gap-2 text-gray-400 text-sm hover:text-purple-400 transition-colors"
          >
            Back to top

            <FaArrowUp className="group-hover:-translate-y-1 transition-transform duration-300" />
          </a>

        </div>

      </div>

    </footer>
  );
}

export default Footer;