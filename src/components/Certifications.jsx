const certifications = [
  {
    title: "IBM AI Fundamentals",
    issuer: "IBM",
  },
  {
    title: "Build a Computer Vision App with Azure Cognitive Services",
    issuer: "Microsoft Azure",
  },
  {
    title: "Tata Group Data Analytics Simulation",
    issuer: "Tata Group",
  },
];

export default function Certifications() {
  return (
    <section
      id="certifications"
      className="max-w-6xl mx-auto px-8 py-32"
    >
      <p className="text-blue-400 mb-3 tracking-wider">
        CERTIFICATIONS
      </p>

      <h2 className="text-5xl font-bold mb-16">
        Certifications & Learning
      </h2>

      <div className="grid md:grid-cols-3 gap-6">

        {certifications.map((cert, index) => (
          <div
            key={index}
            className="
              bg-zinc-900
              border
              border-zinc-800
              rounded-3xl
              p-6
              hover:border-blue-500
              transition
            "
          >

            <h3 className="text-xl font-semibold">
              {cert.title}
            </h3>

            <p className="text-zinc-500 mt-3">
              {cert.issuer}
            </p>

          </div>
        ))}

      </div>
    </section>
  );
}