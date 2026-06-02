export default function Contact() {
  return (
    <section
      id="contact"
      className="max-w-6xl mx-auto px-8 py-32"
    >
      <p className="text-blue-400 mb-3 tracking-wider">
        04 / CONTACT
      </p>

      <h2 className="text-5xl font-bold">
        Let's Build Something Together
      </h2>

      <p className="text-zinc-400 mt-6 max-w-2xl text-lg leading-relaxed">
        I'm currently open to Full Stack Developer,
        Software Engineer, and AI-related opportunities.
        Whether you have a job opportunity, project idea,
        or just want to connect, I'd love to hear from you.
      </p>

      <div className="flex flex-wrap gap-4 mt-10">

        <a
          href="mailto:samarahmed200409@gmail.com?subject=Opportunity%20for%20Samar%20Ahmed"
          className="
            bg-blue-500
            hover:bg-blue-600
            transition
            px-6
            py-3
            rounded-xl
            font-medium
          "
        >
          Say Hello
        </a>

        <a
          href="https://www.linkedin.com/in/samar-ahmed009/"
          target="_blank"
          rel="noreferrer"
          className="
            border
            border-zinc-700
            hover:border-zinc-500
            transition
            px-6
            py-3
            rounded-xl
            font-medium
          "
        >
          LinkedIn
        </a>

      </div>

      <div className="mt-12 space-y-2">

        <p className="text-zinc-500">
          📧 samarahmed200409@gmail.com
        </p>

        <p className="text-zinc-500">
          📍 Mangalore, Karnataka, India
        </p>

      </div>

    </section>
  );
}