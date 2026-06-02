import projects from "../data/projects";
import { FaGithub } from "react-icons/fa";

export default function Projects() {
  const featuredProjects = projects.filter(
    (project) => project.featured
  );

  const otherProjects = projects.filter(
    (project) => !project.featured
  );

  return (
    <section
      id="projects"
      className="max-w-6xl mx-auto px-8 py-32"
    >
      <p className="text-blue-400 mb-3 tracking-wider">
        01 / PROJECTS
      </p>

      <h2 className="text-5xl font-bold mb-20">
        Selected Work
      </h2>

      {/* Featured Projects */}

      <div className="space-y-24">
        {featuredProjects.map((project, index) => (
          <div
            key={index}
            className="grid lg:grid-cols-2 gap-10 items-center"
          >
            <div className="overflow-hidden rounded-3xl border border-zinc-800">
              <img
                src={project.image}
                alt={project.title}
                className="
                  w-full
                  h-full
                  object-cover
                  hover:scale-105
                  transition-all
                  duration-500
                "
              />
            </div>

            <div>
              <p className="text-blue-400 mb-3">
                Featured Project
              </p>

              <h3 className="text-4xl font-bold">
                {project.title}
              </h3>

              <p className="text-zinc-400 mt-6 leading-relaxed">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-3 mt-6">
                {project.tech.map((tech, i) => (
                  <span
                    key={i}
                    className="
                      px-4
                      py-2
                      rounded-full
                      bg-zinc-900
                      border
                      border-zinc-800
                      text-sm
                    "
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="mt-8">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  className="
                    inline-flex
                    items-center
                    gap-2
                    text-blue-400
                    hover:text-blue-300
                    transition
                  "
                >
                  <FaGithub />
                  View Source Code
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Other Projects */}

      <div className="mt-32">
        <h3 className="text-3xl font-bold mb-10">
          Other Projects
        </h3>

        <div className="grid md:grid-cols-2 gap-6">
          {otherProjects.map((project, index) => (
            <div
              key={index}
              className="
                bg-zinc-900
                border
                border-zinc-800
                rounded-3xl
                p-6
                hover:border-blue-500
                transition-all
              "
            >
              <h4 className="text-2xl font-semibold">
                {project.title}
              </h4>

              <p className="text-zinc-400 mt-4">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2 mt-5">
                {project.tech.map((tech, i) => (
                  <span
                    key={i}
                    className="
                      px-3
                      py-1
                      rounded-full
                      bg-zinc-800
                      text-xs
                    "
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="mt-6">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  className="
                    inline-flex
                    items-center
                    gap-2
                    text-blue-400
                    hover:text-blue-300
                    transition
                  "
                >
                  <FaGithub />
                  View Source Code
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}