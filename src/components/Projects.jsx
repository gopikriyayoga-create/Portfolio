import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";

import skillsphereImg from "../assets/skillsphere.png";
import cryptoImg from "../assets/Crypto.png";
import spotifyImg from "../assets/Spotify.png";

const projects = [
  {
    title: "SkillSphere",
    image: skillsphereImg,
    description:
      "A full-stack freelancing marketplace featuring JWT authentication, Role-Based Access Control (Client, Freelancer, Admin), project management, proposals, contracts, task tracking, Razorpay payments, and responsive dashboards.",
    tech: [
      "React",
      "Node.js",
      "Express",
      "MongoDB",
      "Tailwind CSS",
      "JWT",
      "Razorpay",
    ],
    github: "https://github.com/gopikriyayoga-create/Skillsphere",
    live: "https://skillsphere-sandy.vercel.app",
  },
  {
    title: "Crypto Dashboard",
    image: cryptoImg,
    description:
      "A real-time cryptocurrency analytics platform providing live prices, interactive charts, portfolio tracking, top gainers/losers, and market news using external APIs.",
    tech: [
      "React",
      "Express",
      "MongoDB",
      "Chart.js",
      "REST API",
      "Tailwind CSS",
    ],
    github: "https://github.com/gopikriyayoga-create/Crypto-Mern",
    live: "https://crypto-mern.vercel.app/",
  },
  {
    title: "Spotify Clone",
    image: spotifyImg,
    description:
      "A responsive Spotify-inspired music streaming interface built with React, featuring a modern UI and smooth user experience.",
    tech: [
      "React",
      "JavaScript",
      "CSS",
    ],
    github: "https://github.com/gopikriyayoga-create/Spotify-clone",
    live: "#",
  },
];

const Projects = () => {
  return (
    <section id="projects" className="bg-slate-900 py-30 px-8">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-5xl font-bold text-center text-white mb-16">
          Featured Projects
        </h2>

        <div className="grid lg:grid-cols-3 gap-10">
          {projects.map((project) => (
            <div
              key={project.title}
              className="bg-slate-800 rounded-3xl overflow-hidden shadow-xl hover:-translate-y-3 transition duration-300"
            >
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-56 object-cover"
              />

              <div className="p-6">
                <h3 className="text-2xl font-bold text-white">
                  {project.title}
                </h3>

                <p className="text-slate-300 mt-4">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mt-5">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="bg-cyan-900 text-white px-3 py-1 rounded-full text-xs"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex gap-4 mt-6">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2 bg-slate-700 px-4 py-2 rounded-xl text-white hover:bg-slate-600"
                  >
                    <FaGithub />
                    GitHub
                  </a>

                  {project.live !== "#" && (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-2 bg-cyan-800 px-4 py-2 rounded-xl text-white hover:bg-cyan-700"
                    >
                      <FaExternalLinkAlt />
                      Live
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;