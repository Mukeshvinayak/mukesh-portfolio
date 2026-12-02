import { useRef } from "react";
import { useScrollAnimation } from "../hooks/useScrollAnimation";

function About() {
  const aboutRef = useRef(null);

  useScrollAnimation(aboutRef);

  return (
    <section
      ref={aboutRef}
      id="about"
      className="relative py-12 sm:py-16 lg:py-20 overflow-hidden"
    >
      <div className="container-custom">

        {/* SECTION HEADING */}
        <div className="mb-10 sm:mb-12" data-scroll="heading">

          <p className="text-purple-400 uppercase tracking-widest text-sm mb-3">
            Get to know me
          </p>

          <h2 className="text-4xl sm:text-5xl font-bold">
            About <span className="gradient-text">Me</span>
          </h2>
        </div>

        {/* MAIN CONTENT */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12 items-center">

          {/* LEFT CONTENT */}
          <div data-scroll="item">

            <h3 className="text-2xl font-semibold mb-6">
              Passionate about building
              <span className="gradient-text">
                {" "}digital experiences.
              </span>
            </h3>

            <p className="text-gray-400 leading-8 mb-5">
              I'm Mukesh, a Full Stack Developer and Electronics and
              Communication Engineering graduate passionate about building
              modern, responsive, and scalable web applications.
              I have hands-on experience in frontend and backend development,
              REST API integration, API testing, and system design.
            </p>

            <p className="text-gray-400 leading-8">
              Having worked with a startup and completed a web development
              internship, I focus on delivering professional, efficient,
              and user-friendly solutions. I'm adaptable to different
              programming languages and frameworks, with a strong commitment
              to learning and delivering quality projects.
            </p>

          </div>

          {/* RIGHT CONTENT */}
          <div
            data-scroll="item"
            className="grid grid-cols-1 sm:grid-cols-2 gap-5"
          >

            <div className="glass-card p-6">
              <h3 className="text-3xl font-bold gradient-text mb-3">
                5+
              </h3>

              <p className="text-gray-400">
                Web Development Projects
              </p>
            </div>

            <div className="glass-card p-6">
              <h3 className="text-3xl font-bold gradient-text mb-3">
                2+
              </h3>

              <p className="text-gray-400">
                Internship Experience
              </p>
            </div>

            <div className="glass-card p-6 sm:col-span-2">
              <h3 className="text-xl font-semibold mb-3">
                Leadership & Collaboration
              </h3>

              <p className="text-gray-400 leading-7">
                Conducted IoT and Robotics workshops for juniors,
                sharing technical knowledge and encouraging
                practical learning.
              </p>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}

export default About;