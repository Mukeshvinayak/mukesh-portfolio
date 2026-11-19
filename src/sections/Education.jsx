import { useRef } from "react";
import { FaGraduationCap, FaCertificate } from "react-icons/fa";
import { useScrollAnimation } from "../hooks/useScrollAnimation";

function Education() {
  const educationRef = useRef(null);
  useScrollAnimation(educationRef);

  const certifications = [
    "Python – Infosys Springboard",
    "Frontend Development",
    "SQL Certification",
    "Java Developer",
    "Javascript"
  ];

  return (
    <section
      ref={educationRef}
      id="education"
      className="relative py-20 sm:py-24"
    >
      <div className="container-custom">

        {/* Heading */}
        <div
          data-scroll="heading"
          className="text-center mb-12 sm:mb-16"
        >
          <p className="text-purple-400 uppercase tracking-widest text-sm mb-3">
            Academic Background
          </p>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold">
            Education & <span className="gradient-text">Certifications</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 items-stretch">

          {/* Education Card */}
          <article
            data-scroll="item"
            className="glass-card group h-full p-6 sm:p-8 border border-white/10 hover:border-purple-500/50 hover:-translate-y-1 transition-all duration-300"
          >
            <div className="flex items-center gap-4 mb-8">

              <span className="flex items-center justify-center w-12 h-12 rounded-xl bg-purple-500/10 text-2xl text-purple-400 group-hover:bg-purple-500/20 transition-colors">
                <FaGraduationCap />
              </span>

              <h3 className="text-xl sm:text-2xl font-bold">
                Education
              </h3>
            </div>

            <h4 className="text-xl font-semibold mb-3 group-hover:text-purple-300 transition-colors">
              Bachelor of Engineering
            </h4>

            <p className="text-purple-400 font-medium mb-2">
              Electronics and Communication Engineering
            </p>

            <p className="text-gray-400">
              Panimalar Engineering College
            </p>

            <div className="mt-6 inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-white/5 border border-white/10">
              <span className="w-2 h-2 rounded-full bg-cyan-400" />
              <span className="text-sm text-gray-300">
                Graduated
              </span>
            </div>

            <div className="mt-8 h-px w-full bg-gradient-to-r from-purple-500/40 via-cyan-400/20 to-transparent" />
          </article>

          {/* Certifications Card */}
          <article
            data-scroll="item"
            className="glass-card group h-full p-6 sm:p-8 border border-white/10 hover:border-purple-500/50 hover:-translate-y-1 transition-all duration-300"
          >
            <div className="flex items-center gap-4 mb-8">

              <span className="flex items-center justify-center w-12 h-12 rounded-xl bg-purple-500/10 text-2xl text-purple-400 group-hover:bg-purple-500/20 transition-colors">
                <FaCertificate />
              </span>

              <h3 className="text-xl sm:text-2xl font-bold">
                Certifications
              </h3>
            </div>

            <div className="space-y-5">
              {certifications.map((certificate) => (
                <div
                  key={certificate}
                  className="flex items-start gap-3 border-b border-white/10 pb-4 last:border-b-0"
                >
                  <span className="text-cyan-400 mt-1">✦</span>

                  <p className="text-gray-300 leading-6">
                    {certificate}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-8 h-px w-full bg-gradient-to-r from-purple-500/40 via-cyan-400/20 to-transparent" />
          </article>

        </div>
      </div>
    </section>
  );
}

export default Education;