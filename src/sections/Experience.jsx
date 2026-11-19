import { useRef } from "react";
import { useScrollAnimation } from "../hooks/useScrollAnimation";

function Experience() {
  const experienceRef = useRef(null);

  useScrollAnimation(experienceRef);

  const experiences = [
    {
      company: "Ogrelix",
      role: "Frontend Developer",
      duration: "Startup Experience",
      type: "Professional Experience",
      description:
        "Worked with a startup company, developing a website for a private client. Contributed to frontend development and gained practical experience building real-world web applications.",
      number: "01",
    },
    {
      company: "Internpe",
      role: "Web Development Intern",
      duration: "1 Month",
      type: "Internship",
      description:
        "Completed a one-month web development internship, gaining practical experience in frontend development and website creation.",
      number: "02",
    },
  ];

  return (
    <section
      ref={experienceRef}
      id="experience"
      className="py-20 sm:py-24"
    >
      <div className="container-custom">

        {/* Section Heading */}
       <div
  data-scroll="heading"
  className="w-full col-span-full flex flex-col items-center justify-center text-center mb-12 sm:mb-16"
>
  <p className="text-purple-400 uppercase tracking-widest text-sm mb-3">
    My Professional Journey
  </p>

  <h2 className="text-4xl sm:text-5xl font-bold">
    Work <span className="gradient-text">Experience</span>
  </h2>

  <p className="text-gray-400 mt-5 w-full max-w-xl mx-auto text-center leading-7">
    My professional journey, practical experience and contributions.
  </p>
</div>

        {/* Experience Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 items-stretch">

          {experiences.map((experience) => (
            <article
              key={experience.company}
              data-scroll="item"
              className="glass-card group relative h-full p-6 sm:p-8
              flex flex-col
              hover:border-purple-500/50
              hover:-translate-y-2
              transition-all duration-300"
            >

              {/* Card Header */}
              <div className="flex justify-between items-center mb-6">
                <span className="text-sm text-cyan-400 font-medium">
                  {experience.type}
                </span>

                <span className="text-4xl font-bold text-white/10">
                  {experience.number}
                </span>
              </div>

              {/* Role */}
              <h3 className="text-xl sm:text-2xl font-bold mb-3
              group-hover:text-purple-400 transition-colors">
                {experience.role}
              </h3>

              {/* Company Details */}
              <div className="flex flex-wrap items-center gap-3 mb-5">

                <span className="text-purple-400 font-semibold">
                  {experience.company}
                </span>

                <span className="text-gray-500">•</span>

                <span className="text-gray-400 text-sm">
                  {experience.duration}
                </span>

              </div>

              {/* Description */}
              <p className="text-gray-400 leading-7 text-sm sm:text-base">
                {experience.description}
              </p>

              {/* Bottom Accent */}
              <div className="mt-7 h-1 w-12 rounded-full
              bg-gradient-to-r from-purple-500 to-cyan-400
              group-hover:w-24 transition-all duration-300" />

            </article>
          ))}

        </div>
      </div>
    </section>
  );
}

export default Experience;