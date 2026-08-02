import { FaGithub, FaLinkedin } from "react-icons/fa";

const Navbar = () => {
  return (
    <nav className="fixed top-0 left-0 w-full bg-slate-600 backdrop-blur-md shadow-lg z-50">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-8 py-5">

        {/* Logo */}
        <a
          href="#"
          className="text-3xl font-bold text-white hover:text-cyan-300 transition"
        >
          Gopinath
        </a>

        {/* Navigation */}
        <ul className="hidden md:flex gap-8 text-white font-medium">

          <li>
            <a
              href="#about"
              className="hover:text-cyan-400 transition"
            >
              About
            </a>
          </li>

          <li>
            <a
              href="#skills"
              className="hover:text-cyan-400 transition"
            >
              Skills
            </a>
          </li>

          <li>
            <a
              href="#projects"
              className="hover:text-cyan-400 transition"
            >
              Projects
            </a>
          </li>

          <li>
            <a
              href="#contact"
              className="hover:text-cyan-400 transition"
            >
              Contact
            </a>
          </li>

        </ul>

        {/* Social Links */}
        <div className="flex gap-5 text-2xl text-white">

          <a
            href="https://github.com/gopikriyayoga-create"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-cyan-400 transition duration-300"
            aria-label="GitHub"
          >
            <FaGithub />
          </a>

          <a
            href="https://linkedin.com/in/gopinath-m1b0"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-cyan-400 transition duration-300"
            aria-label="LinkedIn"
          >
            <FaLinkedin />
          </a>

        </div>

      </div>
    </nav>
  );
};

export default Navbar;