import { useRef, useState } from "react";
import {
  FaEnvelope,
  FaGithub,
  FaLinkedin,
  FaMapMarkerAlt,
} from "react-icons/fa";
import { useScrollAnimation } from "../hooks/useScrollAnimation";

function Contact() {
  const contactRef = useRef(null);
  useScrollAnimation(contactRef);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((previousData) => ({
      ...previousData,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const recipient = "mukeshvinayak44@gmail.com";

    const mailtoLink = `mailto:${recipient}?subject=${encodeURIComponent(
      formData.subject
    )}&body=${encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\n${formData.message}`
    )}`;

    window.location.href = mailtoLink;
  };

  const contactItems = [
    {
      icon: <FaEnvelope />,
      title: "Email",
      value: "mukeshvinayak44@gmail.com",
      link: "mailto:mukeshvinayak44@gmail.com",
    },
    {
      icon: <FaLinkedin />,
      title: "LinkedIn",
      value: "Connect with me",
      link: "https://www.linkedin.com/in/mukesh-v-2905832ab?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app",
    },
    {
      icon: <FaGithub />,
      title: "GitHub",
      value: "Explore my projects",
      link: "https://github.com/Mukeshvinayak",
    },
    {
      icon: <FaMapMarkerAlt />,
      title: "Location",
      value: "Tamil Nadu, India",
      link: null,
    },
  ];

  const inputStyles =
    "w-full p-4 rounded-lg bg-white/5 border border-white/10 outline-none text-white placeholder:text-gray-500 focus:border-purple-500 focus:ring-1 focus:ring-purple-500/30 transition-all duration-300";

  return (
    <section
      ref={contactRef}
      id="contact"
      className="relative py-20 sm:py-24"
    >
      <div className="container-custom">

        {/* Heading */}
     {/* Heading */}
<div
  data-scroll="heading"
  className="w-full mb-12 sm:mb-16 flex flex-col items-center"
>
  <p className="text-purple-400 uppercase tracking-widest text-sm mb-3 text-center">
    Get In Touch
  </p>

  <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-center">
    Let's <span className="gradient-text">Connect</span>
  </h2>

  <p className="text-gray-400 mt-5 max-w-xl leading-7 text-center">
    Have an opportunity or an interesting project?
    I'd love to hear from you.
  </p>
</div>

        {/* Contact Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-10">

          {/* Contact Information */}
          <div className="space-y-5">
            {contactItems.map((item) => (
              <div
                key={item.title}
                data-scroll="item"
                className="glass-card group p-5 sm:p-6 flex items-center gap-5 border border-white/10 hover:border-purple-500/50 hover:-translate-y-1 transition-all duration-300"
              >
                <div className="shrink-0 w-12 h-12 rounded-xl bg-purple-500/10 flex items-center justify-center text-purple-400 text-xl group-hover:bg-purple-500/20 transition-colors">
                  {item.icon}
                </div>

                <div className="min-w-0">
                  <p className="text-gray-400 text-sm mb-1">
                    {item.title}
                  </p>

                  {item.link ? (
                    <a
                      href={item.link}
                      target={
                        item.link.startsWith("mailto:")
                          ? undefined
                          : "_blank"
                      }
                      rel={
                        item.link.startsWith("mailto:")
                          ? undefined
                          : "noopener noreferrer"
                      }
                      className="text-white text-sm sm:text-base break-all hover:text-purple-400 transition-colors"
                    >
                      {item.value}
                    </a>
                  ) : (
                    <p className="text-white text-sm sm:text-base">
                      {item.value}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Contact Form */}
          <form
            onSubmit={handleSubmit}
            className="glass-card p-6 sm:p-8 border border-white/10 space-y-5"
          >
            <div>
              <label
                htmlFor="name"
                className="block text-sm text-gray-300 mb-2"
              >
                Your Name
              </label>

              <input
                id="name"
                type="text"
                name="name"
                placeholder="Enter your name"
                value={formData.name}
                onChange={handleChange}
                autoComplete="name"
                required
                className={inputStyles}
              />
            </div>

            <div>
              <label
                htmlFor="email"
                className="block text-sm text-gray-300 mb-2"
              >
                Your Email
              </label>

              <input
                id="email"
                type="email"
                name="email"
                placeholder="Enter your email"
                value={formData.email}
                onChange={handleChange}
                autoComplete="email"
                required
                className={inputStyles}
              />
            </div>

            <div>
              <label
                htmlFor="subject"
                className="block text-sm text-gray-300 mb-2"
              >
                Subject
              </label>

              <input
                id="subject"
                type="text"
                name="subject"
                placeholder="Enter subject"
                value={formData.subject}
                onChange={handleChange}
                required
                className={inputStyles}
              />
            </div>

            <div>
              <label
                htmlFor="message"
                className="block text-sm text-gray-300 mb-2"
              >
                Your Message
              </label>

              <textarea
                id="message"
                name="message"
                rows="5"
                placeholder="Write your message..."
                value={formData.message}
                onChange={handleChange}
                required
                className={`${inputStyles} resize-none`}
              />
            </div>

            <button
              type="submit"
              className="w-full gradient-button font-semibold text-white hover:shadow-lg hover:shadow-purple-500/20 transition-all duration-300"
            >
              Send Message →
            </button>
          </form>

        </div>
      </div>
    </section>
  );
}

export default Contact;