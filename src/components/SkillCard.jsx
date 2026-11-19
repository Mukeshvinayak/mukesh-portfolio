function SkillCard({ title, skills, icon }) {
return (
<article    className="glass-card group h-full p-6 sm\:p-7    border border-white/10    hover\:border-purple-500/50    hover:-translate-y-1    hover\:shadow-[0_10px_40px_rgba(139,92,246,0.10)]    transition-all duration-300"  >

<div className="flex items-center gap-4 mb-6">


    <span className="flex items-center justify-center
    w-12 h-12 rounded-xl bg-purple-500/10
    text-2xl text-purple-400
    group-hover:bg-purple-500/20
    transition-colors duration-300">
      {icon}
    </span>

    <h3 className="text-lg sm:text-xl font-semibold
    group-hover:text-purple-300 transition-colors">
      {title}
    </h3>

  </div>

  {/* Technology Badges */}
  <div className="flex flex-wrap gap-2.5">

    {skills.map((skill) => (
      <span
        key={skill}
        className="px-3.5 py-2 rounded-lg
        bg-white/[0.04]
        border border-white/10
        text-gray-300 text-sm
        hover:text-white
        hover:bg-purple-500/10
        hover:border-purple-500/40
        transition-all duration-300"
      >
        {skill}
      </span>
    ))}

  </div>

  {/* Bottom Accent */}
  <div className="mt-6 h-px w-full bg-gradient-to-r
  from-purple-500/40 via-cyan-400/20 to-transparent" />

</article>


);
}

export default SkillCard;
