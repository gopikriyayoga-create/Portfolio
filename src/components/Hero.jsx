import { FaGithub, FaLinkedin, FaDownload } from "react-icons/fa";
import profile from "../assets/profilepic.png";

const Hero = () => {
  return (
    <section className="min-h-screen bg-black flex items-center justify-center px-8">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
        <div>
          <p className="text-cyan-800 text-xl">Hello, I'm</p>

          <h1 className="text-6xl font-bold text-white mt-4">Gopinath</h1>

          <h2 className="text-3xl text-slate-300 mt-4">MERN Stack Developer</h2>

          <p className="mt-8 text-lg text-slate-400 leading-8">
            Passionate MERN Stack Developer focused on building scalable
            full-stack web applications using React, Node.js, Express, and
            MongoDB.
          </p>

          <div className="flex gap-5 mt-10">
            <a
              href="/Gopinath-Resume.pdf"
              download="Gopinath-Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-cyan-800 hover:bg-cyan-600 px-8 py-4 rounded-xl flex items-center gap-3 text-white transition"
            >
              <FaDownload />
              Download Resume
            </a>

            <a
              href="#contact"
              className="border border-cyan-800 text-cyan-800 px-8 py-4 rounded-xl hover:bg-cyan-500 hover:text-white transition"
            >
              Contact Me
            </a>
          </div>

          <div className="flex gap-6 mt-10 text-3xl text-white">
            <a
              href="https://github.com/gopikriyayoga-create"
              target="_blank"
              rel="noreferrer"
            >
              <FaGithub className="hover:text-cyan-400 cursor-pointer" />
            </a>

            <a
              href="https://linkedin.com/in/gopinath-m1b0"
              target="_blank"
              rel="noreferrer"
            >
              <FaLinkedin className="hover:text-cyan-400 cursor-pointer" />
            </a>
          </div>
        </div>

        <div className="flex justify-center">
          <img
            src={profile}
            alt="Profile"
            className="w-110 h-130 rounded-full  shadow-2xl"
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;
