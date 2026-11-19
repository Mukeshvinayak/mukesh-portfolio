function ProjectCard({ project }) {
  const hasGithub =
    project.github && project.github !== "#";

  const hasDemo =
    project.demo && project.demo !== "#";

  return (
    <article className="glass-card group h-full flex flex-col overflow-hidden border border-white/10 hover:border-purple-500/50 hover:-translate-y-1 hover:shadow-[0_10px_40px_rgba(139,92,246,0.10)] transition-all duration-300">

      {/* Project Image */}
      {/* Project Image */}
<div className="relative h-52 sm:h-56 overflow-hidden bg-[#0b1020] flex items-center justify-center">

  <img
    src={project.image}
    alt={`${project.title} project preview`}
    loading="lazy"
    className="w-full h-full object-contain transition-transform duration-500"
  />



        <div className="absolute inset-0 bg-gradient-to-t from-[#080b14]/40 to-transparent opacity-60" />
      </div>

      {/* Project Details */}
      <div className="flex flex-1 flex-col p-6">

        <h3 className="text-xl font-bold mb-3 group-hover:text-purple-300 transition-colors">
          {project.title}
        </h3>

        <p className="text-gray-400 text-sm sm:text-base leading-7 mb-5">
          {project.description}
        </p>

        {/* Technologies */}
        <div className="flex flex-wrap gap-2 mb-6">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="text-xs px-3 py-2 rounded-lg bg-purple-500/10 text-purple-300 border border-purple-500/20 hover:bg-purple-500/20 transition-colors"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Project Links */}
        <div className="flex items-center gap-5 mt-auto pt-4 border-t border-white/10">

          {hasGithub && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View ${project.title} source code on GitHub`}
              className="text-sm font-medium text-gray-300 hover:text-purple-400 transition-colors"
            >
              GitHub <span aria-hidden="true">↗</span>
            </a>
          )}

          {hasDemo && (
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View ${project.title} live demo`}
              className="text-sm font-medium text-gray-300 hover:text-cyan-400 transition-colors"
            >
              Live Demo <span aria-hidden="true">↗</span>
            </a>
          )}

          {!hasGithub && !hasDemo && (
            <span className="text-sm text-gray-500">
              https://msschennai.in/
            </span>
          )}

        </div>
      </div>
    </article>
  );
}

export default ProjectCard;