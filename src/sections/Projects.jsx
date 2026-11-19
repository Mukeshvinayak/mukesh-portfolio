import ProjectCard from "../components/ProjectCard";
import { useRef } from "react";
import { useScrollAnimation } from "../hooks/useScrollAnimation";
import Project1 from "../assets/images/Project1.png";
import Project3 from "../assets/images/Project3.png";
import Project2 from "../assets/images/Project2.png";
function Projects() {
  const projectsRef = useRef(null);

  useScrollAnimation(projectsRef);

  const projects = [
    {
      title: "SalonFlow",
      description:
        "A salon appointment booking platform designed to manage services, employees, bookings and customer appointments.",
      image: Project1,
      technologies: ["Tailwind CSS", "React", "Node.js", "Express", "MongoDB"],
      github: "#",
      demo: "https://github.com/Mukeshvinayak/Salonflow",
    },
    {
      title: "Multisolutions and Systems",
      description:
        "A corporate service website offering end-to-end IT support, hardware repairs, and security installations for businesses and homeowners. ",
      image: Project3,
      technologies: ["HTML", "CSS", "JavaScript"],
      github: "#",
      demo: "https://msschennai.in/",
    },
    {
      title: "Portfolio Website",
      description:
        "A personal developer portfolio showcasing my technical skills, professional experience and projects.",
      image: Project2,
      technologies: ["React", "Vite", "Tailwind CSS", "GSAP"],
      github: "#",
      demo: "https://mukeshvinayak.github.io/Portfolio/",
    },
  ];

  return (
    <section
      ref={projectsRef}
      id="projects"
      className="relative py-20 sm:py-24"
    >
      <div className="container-custom">

        {/* SECTION HEADING */}
       <div className="w-full text-center flex flex-col items-center mb-16">

  <p className="text-purple-400 uppercase tracking-widest text-sm mb-3">
    What I've Built
  </p>

  <h2 className="text-4xl sm:text-5xl font-bold">
    My <span className="gradient-text">Projects</span>
  </h2>

  <p className="text-gray-400 mt-5 max-w-xl text-center leading-7">
    Some of the projects I've developed while exploring
    modern web technologies.
  </p>

</div>

        {/* PROJECT GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 items-stretch">

          {projects.map((project) => (
            <div
              key={project.title}
              data-scroll="item"
              className="h-full"
            >
              <ProjectCard project={project} />
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Projects;