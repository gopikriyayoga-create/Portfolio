import { motion } from "framer-motion";
import profile from "../assets/profile2.png";

const About = () => {
  return (
    <section
      id="about"
      className="bg-slate-800 text-white py-24 px-8"
    >
      <div className="max-w-4xl mx-auto grid lg:grid-cols-2 gap-16 items-center">

        <motion.div
          initial={{ opacity: 0, x: -80 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <img
            src={profile}
            alt="About"
            className="rounded-3xl shadow-2xl"
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 80 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >

          <h2 className="text-5xl font-bold mb-8">
            About Me
          </h2>

          <p className="text-slate-300 leading-9 text-lg">
            I'm Gopinath, an aspiring MERN Stack Developer with
            hands-on experience building full-stack web applications
            using MongoDB, Express.js, React.js, and Node.js.
          </p>

          <p className="mt-6 text-slate-300 leading-9 text-lg">
            I enjoy creating secure, responsive, and scalable web
            applications with modern technologies. My latest project,
            SkillSphere, is a freelancing marketplace featuring
            authentication, role-based access control, payments, and
            deployment.
          </p>

          <div className="grid grid-cols-2 gap-6 mt-10">

            <div className="bg-slate-800 rounded-2xl p-6">
              <h3 className="text-cyan-800 text-4xl font-bold">
                2+
              </h3>
              <p>Major Projects</p>
            </div>

            <div className="bg-slate-800 rounded-2xl p-6">
              <h3 className="text-cyan-800 text-4xl font-bold">
                MERN
              </h3>
              <p>Full Stack</p>
            </div>

          </div>

        </motion.div>

      </div>
    </section>
  );
};

export default About;
