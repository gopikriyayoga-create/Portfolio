const Education = () => {
  return (
    <section className="bg-slate-950 py-24 px-8">
      <div className="max-w-5xl mx-auto">

        <h2 className="text-5xl font-bold text-center text-white mb-16">
          Education & Certification
        </h2>

        <div className="space-y-8">

          <div className="bg-slate-900 p-8 rounded-3xl shadow-lg">
            <h3 className="text-2xl font-bold text-cyan-800">
              AI Enhanced Full Stack Development (MERN)
            </h3>

            <p className="text-slate-300 mt-2">
              Illinois Tech, USA | Entri Elevate
            </p>

            <p className="text-slate-400 mt-1">
              September 2025 – April 2026
            </p>
          </div>

          <div className="bg-slate-900 p-8 rounded-3xl shadow-lg">
            <h3 className="text-2xl font-bold text-cyan-800">
              Diploma in Automobile Engineering
            </h3>

            <p className="text-slate-300 mt-2">
              Thangam Muthu Polytechnic College
            </p>
          </div>

        </div>

      </div>
    </section>
  );
};

export default Education;