import { useRef } from "react";
import Button from "../components/Button";

import {
  FaGithub,
  FaLinkedinIn,
  FaEnvelope,
} from "react-icons/fa";

import profileImage from "../assets/images/profile.png";

import { useHeroAnimation } from "../hooks/useHeroAnimation";
import { useMagneticEffect } from "../hooks/useMagneticEffect";

function Hero() {
  const heroRef = useRef(null);

  useHeroAnimation(heroRef);
  useMagneticEffect(heroRef);

  return (
    <section
      ref={heroRef}
      id="home"
      className="relative min-h-0 lg:min-h-screen flex items-start lg:items-center overflow-hidden pt-24 pb-8 sm:pt-28 sm:pb-10 lg:py-12"
    >
      {/* Background Effects */}
      <div
        data-hero="glow"
        aria-hidden="true"
        className="absolute top-20 right-0 w-72 h-72 bg-purple-600/20 blur-[120px] rounded-full pointer-events-none"
      />

      <div
        aria-hidden="true"
        className="absolute bottom-10 left-0 w-72 h-72 bg-cyan-500/10 blur-[120px] rounded-full pointer-events-none"
      />

      {/* Main Container */}
      <div className="container-custom relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-5 sm:gap-7 lg:gap-16 items-center">

        {/* Left Content */}
        <div className="hero-content relative z-10">

          {/* Greeting */}
          <p
            data-hero="greeting"
            className="text-purple-400 font-medium tracking-widest uppercase mb-4 text-sm sm:text-base"
          >
            Hello, I'm
          </p>

          {/* Name */}
          <h1
            data-hero="name"
            aria-label="Mukesh"
            className="text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-bold leading-tight"
          >
            {"Mukesh".split("").map((letter, index) => (
              <span
                key={index}
                className="hero-letter inline-block"
                aria-hidden="true"
              >
                {letter}
              </span>
            ))}

            <span className="gradient-text">.</span>
          </h1>

          {/* Designation */}
          <h2
            data-hero="role"
            className="text-2xl sm:text-3xl lg:text-4xl font-semibold mt-3"
          >
            Full Stack
            <span className="gradient-text"> Developer</span>
          </h2>

          {/* Description */}
          <p
            data-hero="description"
            className="text-gray-400 leading-7 sm:leading-8 mt-5 max-w-lg text-sm sm:text-base"
          >
            I'm an ECE graduate and Full Stack Developer skilled in building
            responsive web applications, developing backend systems,
            designing REST APIs, system architecture, and API testing.
            Passionate about creating efficient and scalable digital solutions.
          </p>

          {/* Action Buttons */}
          <div
            data-hero="buttons"
            className="flex flex-wrap items-center gap-4 mt-7"
          >
            <Button
              href="#projects"
              className="min-w-[145px] shadow-lg shadow-purple-500/20"
            >
              View Projects →
            </Button>

            <Button
              href="/resume.pdf"
              variant="secondary"
              className="min-w-[160px] border border-purple-400/50 hover:border-purple-400"
            >
              Download Resume ↓
            </Button>
          </div>

          {/* Social Links */}
          <div
            data-hero="socials"
            className="flex items-center gap-5 mt-7"
          >
            <a
              href="https://github.com/Mukeshvinayak"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="w-11 h-11 rounded-full border border-white/10 bg-white/5 flex items-center justify-center text-gray-300 text-xl hover:text-white hover:bg-purple-600 hover:border-purple-500 hover:-translate-y-1 transition-all duration-300"
            >
              <FaGithub />
            </a>

            <a
              href="https://linkedin.com/in/mukesh-v2905832"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="w-11 h-11 rounded-full border border-white/10 bg-white/5 flex items-center justify-center text-gray-300 text-xl hover:text-white hover:bg-purple-600 hover:border-purple-500 hover:-translate-y-1 transition-all duration-300"
            >
              <FaLinkedinIn />
            </a>

            <a
              href="mailto:mukeshvinayak44@gmail.com"
              aria-label="Email"
              className="w-11 h-11 rounded-full border border-white/10 bg-white/5 flex items-center justify-center text-gray-300 text-xl hover:text-white hover:bg-purple-600 hover:border-purple-500 hover:-translate-y-1 transition-all duration-300"
            >
              <FaEnvelope />
            </a>
          </div>
        </div>

        {/* Right Visual */}
        <div className="hero-visual relative flex justify-center items-center w-full mt-0 lg:mt-0">

          {/* Profile Background Glow */}
          <div
            aria-hidden="true"
            className="absolute w-64 h-64 sm:w-80 sm:h-80 lg:w-96 lg:h-96 bg-purple-600/20 blur-[100px] rounded-full pointer-events-none"
          />

          {/* Profile Image */}
          <div
            data-hero="image"
            className="relative z-10 w-full max-w-[220px] sm:max-w-[280px] md:max-w-[360px] lg:max-w-[400px] aspect-square rounded-3xl border border-purple-500/30 p-2 bg-white/5 backdrop-blur-sm shadow-[0_0_60px_rgba(139,92,246,0.15)]"
          >
            <img
              src={profileImage}
              alt="Mukesh - Full Stack Developer"
              fetchPriority="high"
              className="w-full h-full object-cover rounded-2xl"
            />
          </div>

          {/* Floating Label */}
          <div
            data-hero="label"
            className="absolute bottom-4 right-0 sm:right-4 z-20 glass-card px-3 sm:px-4 py-3 border border-white/10 shadow-xl backdrop-blur-xl"
          >
            <p className="text-xs text-gray-400 mb-1">
              ✦ My Passion
            </p>

            <p className="font-semibold gradient-text text-xs sm:text-base">
              Building Web Applications
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}

export default Hero;