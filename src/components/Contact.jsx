import {
  FaEnvelope,
  FaPhone,
  FaLinkedin,
  FaGithub,
} from "react-icons/fa";

const Contact = () => {
  return (
    <section
      id="contact"
      className="bg-slate-900 py-24 px-8"
    >
      <div className="max-w-5xl mx-auto">

        <h2 className="text-5xl font-bold text-center text-white mb-16">
          Contact Me
        </h2>

        <div className="grid md:grid-cols-2 gap-10">
          <div className="mb-10">
  <h3 className="text-3xl font-bold text-white">
    Let's Connect
  </h3>

  <p className="text-slate-400 mt-4 leading-8">
    I'm currently seeking opportunities as a MERN Stack Developer.
    If you have a project, internship, or full-time role, feel free
    to reach out. I'd love to hear from you.
  </p>
</div>

          <div className="space-y-8">

  <div className="flex items-center gap-5">
    <FaEnvelope className="text-cyan-400 text-3xl" />

    <a
      href="mailto:gopikriyayoga@gmail.com"
      className="text-slate-300 hover:text-cyan-400 transition"
    >
      gopikriyayoga@gmail.com
    </a>
  </div>

  <div className="flex items-center gap-5">
    <FaPhone className="text-cyan-400 text-3xl" />

    <a
      href="tel:+919360707249"
      className="text-slate-300 hover:text-cyan-400 transition"
    >
      +91 9360707249
    </a>
  </div>

  <div className="flex items-center gap-5">
    <FaLinkedin className="text-cyan-400 text-3xl" />

    <a
      href="https://linkedin.com/in/gopinath-m1b0"
      target="_blank"
      rel="noreferrer"
      className="text-slate-300 hover:text-cyan-400 transition"
    >
      linkedin.com/in/gopinath-m1b0
    </a>
  </div>

  <div className="flex items-center gap-5">
    <FaGithub className="text-cyan-400 text-3xl" />

    <a
      href="https://github.com/gopikriyayoga-create"
      target="_blank"
      rel="noreferrer"
      className="text-slate-300 hover:text-cyan-400 transition"
    >
      github.com/gopikriyayoga-create
    </a>
  </div>

</div>

          <form className="space-y-5">

            <input
              type="text"
              placeholder="Your Name"
              className="w-full p-4 rounded-xl bg-slate-800 text-white"
            />

            <input
              type="email"
              placeholder="Your Email"
              className="w-full p-4 rounded-xl bg-slate-800 text-white"
            />

            <textarea
              rows="5"
              placeholder="Message"
              className="w-full p-4 rounded-xl bg-slate-800 text-white"
            />

           <button
  type="submit"
  className="w-full bg-cyan-800 hover:bg-cyan-600 py-4 rounded-xl text-white font-semibold transition duration-300"
>
  Send Message
</button>

          </form>

        </div>

      </div>
    </section>
  );
};

export default Contact;