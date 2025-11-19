import { motion } from "framer-motion";
import { Link } from "react-router-dom";

const Home = () => {
  return (
    <div className="font-inter bg-[#f8faff] text-gray-800">

      {/* HERO */}
      <section className="min-h-[80vh] flex flex-col justify-center items-center text-center px-6 bg-gradient-to-br from-[#0504aa] via-blue-700 to-indigo-800 text-white">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-4xl sm:text-6xl font-extrabold leading-tight mb-4"
        >
          Unlock Skills. Build Careers.
          <br />
          <span className="text-blue-300">Transform Communities.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="max-w-2xl text-blue-100 text-lg sm:text-xl mb-8"
        >
          Nigeria faces a 19.6% youth unemployment crisis. Sankofa-Lab equips 
          young people with modern skills + real apprenticeship pathways.
        </motion.p>

        <Link
          to="/roles"
          className="bg-white text-blue-700 px-8 py-3 rounded-full font-semibold shadow hover:bg-blue-50 transition"
        >
          Get Started
        </Link>
      </section>


      {/* PROBLEM STATEMENT */}
      <section className="px-6 py-20 md:px-16 bg-white text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
          The Challenge We Are Solving
        </h2>

        <p className="max-w-3xl mx-auto text-gray-600 text-lg">
          Nigeria’s youth unemployment sits at <span className="font-bold">19.6%</span>.
          Young people struggle due to:
        </p>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 mt-10 max-w-5xl mx-auto">
          {[
            "Mismatch between youth skills and job-market needs",
            "Poor-quality apprenticeship programs with low trust",
            "Lack of collaboration between training centres & industry",
            "Limited access to digital tools for modern work",
          ].map((item, i) => (
            <motion.div
              key={i}
              whileHover={{ y: -5 }}
              className="p-6 bg-[#f4f6ff] rounded-2xl shadow border border-gray-100"
            >
              <p className="text-gray-700 font-medium">{item}</p>
            </motion.div>
          ))}
        </div>
      </section>


      {/* VALUE PROPOSITION */}
      <section className="py-20 px-6 md:px-16 bg-gradient-to-b from-blue-50 to-white">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-10">
          Our Value Proposition
        </h2>

        <div className="max-w-6xl mx-auto grid sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {[
            {
              title: "Hybrid Apprenticeship Model",
              desc: "Digital learning + real mentorship from industry experts.",
            },
            {
              title: "Structured Learning Paths",
              desc: "Each role has an 8-course track curated for real employability.",
            },
            {
              title: "Job Placement Pipeline",
              desc: "We connect learners directly with vetted employers and SMEs.",
            },
            {
              title: "Start-Your-Business Toolkit",
              desc: "Tools, templates, and mini-funding guidance for entrepreneurs.",
            },
            {
              title: "Skill + Culture Innovation",
              desc: "We merge traditional skills with modern tools and digital markets.",
            },
            {
              title: "Impact-Driven Progress Tracking",
              desc: "Badges, certificates & progress dashboards built for growth.",
            },
          ].map((v, i) => (
            <motion.div
              key={i}
              whileHover={{ y: -6 }}
              className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100"
            >
              <h3 className="font-semibold text-lg mb-2">{v.title}</h3>
              <p className="text-gray-600">{v.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>


      {/* ROLES PREVIEW */}
      <section className="py-20 px-6 md:px-16 bg-white text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-10">
          Who Is Sankofa-Lab For?
        </h2>

        <div className="flex flex-wrap justify-center gap-6">
          {["Student", "Entrepreneur", "Tech Talent", "Business Owner"].map(
            (r, i) => (
              <div
                key={i}
                className="px-6 py-4 bg-[#0504aa] text-white rounded-2xl shadow hover:bg-blue-800 transition"
              >
                {r}
              </div>
            )
          )}
        </div>

        <Link
          to="/roles"
          className="mt-10 inline-block bg-[#0504aa] text-white px-8 py-3 rounded-full font-semibold hover:bg-blue-800 transition"
        >
          Choose Your Path
        </Link>
      </section>


      {/* FOOTER CTA */}
      <section className="py-20 px-6 md:px-16 text-center text-white bg-[#0504aa]">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">
          Join the Next Generation of African Innovators
        </h2>
        <p className="text-blue-100 mb-8">
          Start a journey that blends culture, technology, and real impact.
        </p>

        <Link
          to="/elab"
          className="bg-white text-blue-700 px-8 py-3 rounded-full font-semibold hover:bg-blue-50 transition"
        >
          Explore Courses
        </Link>
      </section>
    </div>
  );
};

export default Home;
