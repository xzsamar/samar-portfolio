const skills = {
  Frontend: [
    "React",
    "JavaScript",
    "HTML",
    "CSS",
    "Tailwind CSS",
  ],

  Backend: [
    "Node.js",
    "Express.js",
    "REST APIs",
    "Socket.IO",
  ],

  Database: [
    "MongoDB",
    "SQL",
  ],

  Languages: [
    "Java",
    "Python",
    "C",
  ],

  AI_ML: [
    "Machine Learning",
    "Deep Learning",
    "Computer Vision",
  ],

  Tools: [
    "Git",
    "GitHub",
    "VS Code",
  ],
};

export default function Skills() {
  return (
    <section
      id="skills"
      className="max-w-6xl mx-auto px-8 py-32"
    >
      <p className="text-blue-400 mb-3 tracking-wider">
        03 / SKILLS
      </p>

      <h2 className="text-5xl font-bold mb-16">
        Technologies I Work With
      </h2>

      <div className="grid md:grid-cols-2 gap-8">

        {Object.entries(skills).map(([category, items]) => (

          <div
            key={category}
            className="
              bg-zinc-900
              border
              border-zinc-800
              rounded-3xl
              p-6
            "
          >

            <h3 className="text-xl font-semibold mb-5">
              {category.replace("_", " & ")}
            </h3>

            <div className="flex flex-wrap gap-3">

              {items.map((skill) => (

                <span
                  key={skill}
                  className="
                    px-4
                    py-2
                    rounded-full
                    bg-zinc-800
                    text-sm
                  "
                >
                  {skill}
                </span>

              ))}

            </div>

          </div>

        ))}

      </div>
    </section>
  );
}