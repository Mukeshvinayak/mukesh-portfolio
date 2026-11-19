import SkillCard from "../components/SkillCard";
import { useRef } from "react";
import { useScrollAnimation } from "../hooks/useScrollAnimation";
import {
  FaCode,
  FaServer,
  FaDatabase,
  FaTools,
} from "react-icons/fa";

function Skills() {

    const skillsRef = useRef(null);

useScrollAnimation(skillsRef);
  const skillCategories = [
    {
      title: "Frontend Development",
      icon: <FaCode />,
      skills: [
        "HTML",
        "CSS",
        "JavaScript",
        "React.js",
        "Tailwind CSS",
        "Gsap",
      ],
    },
    {
      title: "Backend Development",
      icon: <FaServer />,
      skills: [
        "Java",
        "Node.js",
        "Express.js",
        "Spring Boot",
        "Javascript"
      ],
    },
    {
      title: "Database",
      icon: <FaDatabase />,
      skills: [
        "MongoDB",
        "MySQL",
        "PostgreSQL"
      ],
    },
    {
      title: "Tools & Technologies",
      icon: <FaTools />,
      skills: [
        "Git",
        "GitHub",
        "IntelliJ IDEA",
        "VS Code",
        "Postman",
        "Thunder Client",

      ],
    },
  ];

  return (
    <section
  ref={skillsRef}
  id="skills"
  className="relative py-24 overflow-hidden"
>
      <div className="container-custom">

        {/* SECTION HEADING */}

       <div
  data-scroll="heading"
  className="w-full flex flex-col items-center justify-center text-center mb-16"
>
  <p className="text-purple-400 uppercase tracking-widest text-sm mb-3 text-center">
    My Technical Expertise
  </p>

  <h2 className="text-4xl sm:text-5xl font-bold text-center">
    My <span className="gradient-text">Skills</span>
  </h2>

  <p className="text-gray-400 mt-5 w-full max-w-2xl mx-auto text-center leading-7">
    Technologies and tools I use to build modern,
    scalable and user-friendly applications.
  </p>
</div>

        {/* SKILL CARDS */}

      {/* SKILL CARDS */}

<div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 max-w-5xl mx-auto">

  {skillCategories.map((category) => (

    <div
      key={category.title}
      data-scroll="item"
    >
      <SkillCard
        title={category.title}
        icon={category.icon}
        skills={category.skills}
      />
    </div>

  ))}

</div>

      </div>
    </section>
  );
}

export default Skills;