import { motion } from "framer-motion";

export default function Experience() {
  return (
    <section
      id="experience"
      className="max-w-6xl mx-auto px-8 py-32"
    >
      <p className="text-blue-400 mb-3 tracking-wider">
        02 / EXPERIENCE
      </p>

      <h2 className="text-5xl font-bold mb-20">
        Professional Experience
      </h2>

      <div className="space-y-12">

        {/* Skill Sync */}

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="
            bg-zinc-900
            border
            border-zinc-800
            rounded-3xl
            p-8
            hover:border-blue-500
            transition-all
          "
        >
          <div className="flex flex-col md:flex-row md:justify-between md:items-center">

            <div>
              <h3 className="text-3xl font-bold">
                Full Stack Development Intern
              </h3>

              <p className="text-blue-400 mt-2">
                Skill Sync • Bangalore
              </p>
            </div>

            <p className="text-zinc-500 mt-4 md:mt-0">
              Jan 2026 – May 2026
            </p>

          </div>

          <p className="text-zinc-400 mt-6 leading-relaxed">
            Worked on the development of a full-stack
            Project Management Tool using the MERN stack.
            Contributed to both frontend and backend
            development while implementing secure
            authentication and task management features.
          </p>

          <ul className="mt-6 space-y-4 text-zinc-400">

            <li>
              • Developed responsive frontend interfaces using React.js
              for project tracking and task management.
            </li>

            <li>
              • Built RESTful APIs using Node.js and Express.js
              for seamless frontend-backend communication.
            </li>

            <li>
              • Integrated MongoDB for efficient storage and
              retrieval of user and project data.
            </li>

            <li>
              • Implemented JWT-based authentication and
              protected routes to ensure application security.
            </li>

            <li>
              • Worked with Socket.IO to enable real-time
              collaboration features.
            </li>

            <li>
              • Performed API testing, debugging, and deployment
              using GitHub and Render.
            </li>

          </ul>

          <div className="flex flex-wrap gap-3 mt-8">

            <span className="px-4 py-2 rounded-full bg-zinc-800">
              React
            </span>

            <span className="px-4 py-2 rounded-full bg-zinc-800">
              Node.js
            </span>

            <span className="px-4 py-2 rounded-full bg-zinc-800">
              Express
            </span>

            <span className="px-4 py-2 rounded-full bg-zinc-800">
              MongoDB
            </span>

            <span className="px-4 py-2 rounded-full bg-zinc-800">
              JWT
            </span>

            <span className="px-4 py-2 rounded-full bg-zinc-800">
              Socket.IO
            </span>

          </div>

        </motion.div>

        {/* Inlighn */}

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="
            bg-zinc-900
            border
            border-zinc-800
            rounded-3xl
            p-8
            hover:border-blue-500
            transition-all
          "
        >
          <div className="flex flex-col md:flex-row md:justify-between md:items-center">

            <div>
              <h3 className="text-3xl font-bold">
                Web Development Intern
              </h3>

              <p className="text-blue-400 mt-2">
                Inlighn Global Tech • Bangalore
              </p>
            </div>

            <p className="text-zinc-500 mt-4 md:mt-0">
              Jul 2025 – Aug 2025
            </p>

          </div>

          <p className="text-zinc-400 mt-6 leading-relaxed">
            Worked on real-world web development projects
            using React and modern frontend technologies.
            Focused on performance optimization, API integration,
            and responsive UI development.
          </p>

          <ul className="mt-6 space-y-4 text-zinc-400">

            <li>
              • Developed interactive user interfaces using
              React.js and modern JavaScript.
            </li>

            <li>
              • Integrated REST APIs and handled dynamic
              data rendering within applications.
            </li>

            <li>
              • Collaborated using Git and GitHub version
              control workflows.
            </li>

            <li>
              • Optimized frontend performance and improved
              overall user experience.
            </li>

            <li>
              • Ensured responsive design and cross-browser
              compatibility.
            </li>

          </ul>

          <div className="flex flex-wrap gap-3 mt-8">

            <span className="px-4 py-2 rounded-full bg-zinc-800">
              React
            </span>

            <span className="px-4 py-2 rounded-full bg-zinc-800">
              JavaScript
            </span>

            <span className="px-4 py-2 rounded-full bg-zinc-800">
              REST APIs
            </span>

            <span className="px-4 py-2 rounded-full bg-zinc-800">
              Git
            </span>

            <span className="px-4 py-2 rounded-full bg-zinc-800">
              Frontend Development
            </span>

          </div>

        </motion.div>

      </div>
    </section>
  );
}