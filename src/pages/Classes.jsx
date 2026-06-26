import { motion } from "framer-motion";
import { Calculator, Atom, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const subjects = [
  {
    id: 1,
    title: "Mathematics",
    icon: Calculator,
    classes: "Classes 9th – 12th",
    gradient:"bg-gradient-to-r from-yellow-400 via-amber-500 to-orange-500",
    description:
      "Build strong concepts with NCERT-based learning, regular practice, and board exam preparation. Concept-based Mathematics coaching for Classes 9th–12th with complete syllabus coverage for both CBSE and UK Board students.",
    features: [
      "Concept Building",
      "Weekly Tests",
      "Board Preparation",
      "Personal Guidance",
    ],
  },
  {
    id: 2,
    title: "Physics",
    icon: Atom,
    classes: "Classes 11th – 12th",
    gradient:"bg-gradient-to-r from-green-500 via-emerald-500 to-teal-500",
    description:
      "Understand Physics through conceptual teaching, numerical practice, and exam-oriented preparation. Develop a strong foundation in Physics with theory, numerical problem-solving, and comprehensive preparation for CBSE and UK Board students.",
    features: [
      "Theory + Numericals",
      "Doubt Sessions",
      "Board Preparation",
      "Small Batch Size",
    ],
  },
];

const Classes = () => {
  return (
    <section className="relative py-24 bg-slate-50">
      <div className="absolute z-0 inset-0">
                <div className="absolute top-10 -left-30 h-[400px] w-[450px] rounded-full bg-blue-400 blur-3xl opacity-30" />
                <div className="absolute top-60 -right-30 h-[400px] w-[450px] rounded-full bg-blue-400 blur-3xl opacity-30" />
                <div className="absolute top-150 -left-30 h-[250px] w-[450px] rounded-full bg-blue-400 blur-3xl opacity-30" />
            </div>
      <div className="relative z-10 max-w-6xl mx-auto px-6">
        <div className="text-center">
          <span className="rounded-full bg-sky-100 px-5 py-2 text-sky-700 font-medium">
            Subjects
          </span>

          <h2 className="mt-5 md:text-5xl text-4xl font-extrabold text-slate-900 ">
            Classes{" "}<span className=" bg-gradient-to-r from-cyan-400 via-sky-500 to-blue-500 bg-clip-text text-transparent">
                  We Offer
                </span>
          </h2>

          <p className="mt-4 max-w-2xl mx-auto text-slate-600">
            We provide specialized coaching in Mathematics and Physics
            with concept-based teaching and regular practice.
          </p>
        </div>

        <div className="mt-14 grid gap-8 md:grid-cols-2">
          {subjects.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.2 }}
                viewport={{ once: true }}
                whileHover={{ y: -8 }}
                className="group relative overflow-hidden rounded-3xl border border-sky-100 bg-white p-8 shadow-lg hover:shadow-2xl transition"
              >
                {/* Background Circle */}
                <div className="absolute -right-12 -top-12 h-40 w-40 rounded-full bg-gradient-to-r from-cyan-300 to-blue-400 opacity-20 blur-3xl group-hover:opacity-40 transition"></div>

                <div className="flex items-center gap-4">
                  <div className={`flex h-16 w-16 items-center justify-center rounded-2xl ${item.gradient}`}>
                    <Icon className="text-white" size={30} />
                  </div>

                  <div>
                    <h3 className="text-2xl font-bold text-slate-900">
                      {item.title}
                    </h3>

                    <p className="text-sky-600 font-medium">
                      {item.classes}
                    </p>
                  </div>
                </div>

                <p className="mt-6 leading-7 text-slate-600">
                  {item.description}
                </p>

                <div className="mt-6 grid grid-cols-2 gap-3">
                  {item.features.map((feature) => (
                    <div
                      key={feature}
                      className="rounded-xl bg-sky-50 px-4 py-3 text-sm font-medium text-slate-700"
                    >
                      ✓ {feature}
                    </div>
                  ))}
                </div>

                <Link to="/contact" className="mt-8 flex items-center gap-2 font-semibold text-sky-600 group-hover:gap-3 transition">
                  Contact Us
                  <ArrowRight size={18} />
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Classes;