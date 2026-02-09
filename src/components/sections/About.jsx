import { RevealOnScroll } from "../RevealOnScroll";

export const About = () => {
  const skillGroups = [
    {
      title: "Front end",
      skills: ["React", "Tailwind CSS", "HTML5", "CSS3"],
    },
    {
      title: "Backend",
      skills: [
        "Node.js (Express)",
        "Python (Flask / FastAPI)",
        "REST API design",
        "Authentication & Authorization",
      ],
    },
    {
      title: "Cloud & DevOps",
      skills: [
        "AWS (EC2, S3, IAM, VPC, Load Balancers)",
        "Docker",
        "CI/CD (GitHub Actions)",
        "Linux",
        "Infrastructure basics (3-tier architecture)",
      ],
    },
    {
      title: "Databases",
      skills: ["MongoDB", "PostgreSQL / MySQL"],
    },
    {
      title: "AI / Data",
      skills: ["Python for AI/ML", "OpenAI API", "Data processing & analysis"],
    },
  ];

  return (
    <section
      id="about"
      className="min-h-screen flex items-center justify-center py-20"
    >
      <RevealOnScroll>
        <div className="max-w-5xl mx-auto px-4">
          <h2 className="text-3xl font-bold mb-8 bg-gradient-to-r from-blue-500 to-cyan-400 bg-clip-text text-transparent text-center">
            {" "}
            About Me
          </h2>

          <div className="rounded-xl p-8 border-white/10 border hover:-translate-y-1 transition-all">
              <p className="text-gray-300 mb-6">
                I’m a software-focused engineer working with Python, Docker,
                DevOps, and AI-powered systems, with nearly two years of
                experience in product management. I’ve built and automated
                backend workflows, containerized applications with Docker, and
                integrated AI into practical tools. In my roles, I worked in
                Agile environments, collaborating with cross-functional teams and
                contributing to CI/CD pipelines to ship reliable, production-ready
                software. I focus on building systems that are scalable,
                efficient, and grounded in real user needs.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {skillGroups.map((group) => (
                <div
                  key={group.title}
                  className="rounded-xl p-5 bg-white/5 border border-white/10 hover:-translate-y-1 transition-all"
                >
                  <h3 className="text-lg font-semibold mb-3">{group.title}</h3>
                  <div className="flex flex-wrap gap-2">
                    {group.skills.map((tech) => (
                      <span
                        key={tech}
                        className="bg-white/5 text-gray-200 border border-white/10 py-1 px-3 rounded-full text-xs hover:bg-white/10 transition"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
              </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
            <div className="p-6 rounded-xl border-white/10 border hover:-translate-y-1 transition-all">
              <h3 className="text-xl font-bold mb-4"> 🏫 Education </h3>
              <ul className="list-disc list-inside text-gray-300 space-y-2">
                <li>
                  <strong> Bachelors of Technology, Computer Science </strong> -
                  RK University (2020-2024)
                </li>
                <li>
                  <strong>
                    Masters of Quantum Information Technology{" "}
                  </strong>
                  - University of Gdańsk (2025-2027)
                </li>
              </ul>
            </div>
            <div className="p-6 rounded-xl border-white/10 border hover:-translate-y-1 transition-all">
              <h3 className="text-xl font-bold mb-4"> 💼 Work Experience </h3>
              <div className="space-y-4 text-gray-300">
                <div>
                  <h4 className="font-semibold">
                    {" "}
                    Product Manager at Wadi Al Falah (2024-2025){" "}
                  </h4>
                </div>

                <div>
                  <h4 className="font-semibold">
                    {" "}
                    Product Manager at Al Bashawri Opticals (2023-2024){" "}
                  </h4>
                </div>
              </div>
            </div>
          </div>
        </div>
      </RevealOnScroll>
    </section>
  );
};
