import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  GraduationCap,
  ArrowRight,
  PhoneCall,
  School,
  Users,
  Trophy,
  Target,
  Mails,
  Eye,
  Phone,
  ChevronRight,
} from "lucide-react";

const journey = [
  {
    id: 1,
    year: "2014",
    title: "The Beginning",
    icon: School,
    description:
      "GK Coaching Classes started with a vision to provide quality Mathematics and Physics education to students from Class 9th to 12th.",
  },
  {
    id: 2,
    year: "2018",
    title: "Growing Trust",
    icon: Users,
    description:
      "More students joined us through positive results, concept-based teaching and personal attention.",
  },
  {
    id: 3,
    year: "2023",
    title: "Excellent Results",
    icon: Trophy,
    description:
      "Our students consistently achieved excellent board examination results with strong academic performance.",
  },
  {
    id: 4,
    year: "Today",
    title: "Continuing Excellence",
    icon: GraduationCap,
    description:
      "Today GK Coaching continues helping students build confidence, concepts and achieve academic success.",
  },
];

const AboutHero = () => {
  return (
    <section className="overflow-hidden">
      <div className="relative h-[100vh] md:h-screen">
        <img
          src="./About-banner.jfif"
          alt="Banner"
          className="absolute inset-0 h-full w-full object-cover"
        />

        <div className="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-slate-900/70 to-slate-900/50"></div>
        <div className="absolute z-0 inset-0">
          <div className="absolute top-150 -left-30 h-[400px] w-[450px] rounded-full bg-blue-400 blur-3xl opacity-30" />
          <div className="absolute top-250 -right-30 h-[400px] w-[450px] rounded-full bg-blue-400 blur-3xl opacity-30" />
          <div className="absolute top-340 -left-30 h-[400px] w-[450px] rounded-full bg-blue-400 blur-3xl opacity-30" />
          <div className="absolute top-500 -right-30 h-[400px] w-[450px] rounded-full bg-blue-400 blur-3xl opacity-30" />
          <div className="absolute top-580 -left-30 h-[400px] w-[450px] rounded-full bg-blue-400 blur-3xl opacity-30" />
        </div>

        <div className="relative z-20 flex h-full items-center">
          <div className="max-w-7xl items-center py-20 mx-auto w-full px-6 lg:px-10 grid sm:grid-cols-1 md:grid-cols-2 gap-10 md:gap-4">
            <motion.div
              initial={{ opacity: 0, y: 60 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }} >
              <span className="inline-flex items-center gap-2 rounded-full bg-cyan-500/20 px-5 
              py-2 text-cyan-300 backdrop-blur-md text-sm">
                <GraduationCap size={18} />
                About GK Coaching
              </span>

              <h1 className="mt-6 text-4xl lg:text-5xl font-extrabold text-white">
                <span className=" bg-gradient-to-r from-cyan-400 via-sky-400 to-blue-500 bg-clip-text text-transparent">
                  GK Coaching
                </span>{" "}Classes
              </h1>

              <h2 className="mt-5 text-2xl font-semibold text-white">
                Mr. Rajeev Joshi
              </h2>

              <p className="mt-3 max-w-2xl text-slate-300">
                We provide quality Mathematics and Physics coaching for
                students of Classes 9th–12th with concept-based learning,
                regular practice, and personal guidance.
              </p>

              <div className="md:mt-8 mt-5 flex flex-wrap gap-4">
                <a href="tel:9917758306">
                  <button className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 md:px-7 md:py-3 px-4 py-2 text-white font-semibold hover:scale-105 transition">
                    <PhoneCall size={18} />
                    Call Now
                  </button>
                </a>
                <Link to="/classes">
                  <button className="flex items-center gap-2 rounded-xl border border-white/30 bg-white/10 md:px-7 md:py-3 px-4 py-2 text-white backdrop-blur-md hover:bg-white/20 transition">
                    Explore Classes
                    <ArrowRight size={18} />
                  </button>
                </Link>
              </div>


            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 60 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: .8 }}
              className="relative flex justify-center"
            >

              {/* coaching Image */}
              <div className="relative">

                <div className="absolute inset-0 rounded-full bg-gradient-to-r from-cyan-400 to-blue-600 blur-3xl opacity-30 scale-110" />

                <img
                  src="./coachingImg.jpeg"
                  alt="Teacher"
                  className="relative w-[260px] lg:w-[350px] md:h-[450px] h-[350px] rounded-[40px] object-cover shadow-2xl"
                />

                {/* Floating Card */}

                <motion.div
                  animate={{ y: [0, -10, 0] }}
                  transition={{
                    repeat: Infinity,
                    duration: 4,
                  }}
                  className="absolute lg:-left-14 -left-15 md:top-10 top-5 rounded-2xl bg-white/90 backdrop-blur-lg shadow-xl lg:px-5 px-3 lg:py-4 py-2"
                >
                  <h3 className="lg:text-3xl md:text-2xl sm:text-xl  font-bold text-sky-600">
                    10+
                  </h3>
                  <p className="text-sm text-slate-600">
                    Years Experience
                  </p>
                </motion.div>

                <motion.div
                  animate={{ y: [0, 10, 0] }}
                  transition={{
                    repeat: Infinity,
                    duration: 5,
                  }}
                  className="absolute lg:-right-15 -right-14 md:bottom-10 bottom-5 rounded-2xl bg-white/90 backdrop-blur-lg shadow-xl lg:px-5 px-3 lg:py-4 py-2"
                >
                  <h3 className="lg:text-3xl md:text-2xl sm:text-xl font-bold text-sky-600">
                    500+
                  </h3>
                  <p className="text-sm text-slate-600">
                    Students Guided
                  </p>
                </motion.div>

              </div>

            </motion.div>
          </div>
        </div>
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-6 py-15">
        {/* Heading */}

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: .6 }}
          className="text-center"
        >
          <span className="inline-block rounded-full bg-sky-100 px-5 py-2 text-sky-700 font-medium">
            Our Journey
          </span>

          <h2 className="mt-5 text-4xl font-bold text-slate-900">
            Our Journey of{" "}<span className=" bg-gradient-to-r from-cyan-400 via-sky-500 to-blue-500 bg-clip-text text-transparent">
              Excellence
            </span>
          </h2>

          <p className="mt-4 max-w-2xl mx-auto text-slate-600 leading-7">
            Every milestone reflects our dedication towards quality education,
            student success and continuous improvement.
          </p>
        </motion.div>

        {/* Timeline */}

        <div className="relative mt-20">
          {/* Vertical Line */}

          <div className="absolute left-7 top-0 h-full w-1 rounded-full bg-gradient-to-b from-cyan-400 via-sky-500 to-blue-600"></div>

          {journey.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, x: -40 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{
                  duration: .6,
                  delay: index * .15,
                }}
                viewport={{ once: true }}
                className="relative flex gap-6 mb-12"
              >
                {/* Icon */}

                <div className="relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 shadow-xl">
                  <Icon size={24} className="text-white" />
                </div>

                {/* Card */}

                <div className="flex-1 rounded-3xl bg-white  border-sky-300 p-6 shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl border-4 border-double">
                  <span className="inline-block rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 px-4 py-1 text-sm font-semibold text-white">
                    {item.year}
                  </span>

                  <h3 className="mt-4 text-2xl font-bold text-slate-900">
                    {item.title}
                  </h3>

                  <p className="mt-3 leading-7 text-slate-600">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      <div className=" relative z-10 max-w-7xl mx-auto px-6 lg:px-10">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <span className="rounded-full bg-sky-100 px-5 py-2 text-sky-700 font-medium">
            Our Mission
          </span>

          <h2 className="mt-5 text-4xl font-bold text-slate-900">
            Shaping Bright <br /> <span className=" bg-gradient-to-r from-cyan-400 via-sky-500 to-blue-500 bg-clip-text text-transparent">
              {" "}Futures
            </span>
          </h2>

          <p className="mt-4 max-w-2xl mx-auto text-slate-600">
            We focus on concept-based learning, disciplined practice,
            and personal guidance to help every student achieve
            academic excellence.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="mt-16 grid gap-8 lg:grid-cols-2">
          <motion.div
            whileHover={{ y: -8 }}
            className="rounded-3xl border outline-3 outline-offset-2 outline-double outline-cyan-500  border-sky-100 bg-gradient-to-br from-white to-sky-50 p-8 shadow-lg"
          >
            <div className="flex gap-4 items-center justify-start">

              <Target className="text-blue-500" />


              <h3 className=" text-2xl font-bold text-slate-900">
                Our Mission
              </h3>
            </div>


            <p className="mt-4 leading-7 text-slate-600">
              To provide quality Mathematics and Physics education
              through concept-based teaching, regular assessments,
              and individual attention so that every student can
              achieve academic success with confidence.
            </p>
          </motion.div>

          <motion.div
            whileHover={{ y: -8 }}
            className="rounded-3xl border outline-3 outline-offset-2 outline-double outline-cyan-500  border-sky-100 bg-gradient-to-br from-white to-sky-50 p-8 shadow-lg"
          >
            <div className="flex gap-4 items-center justify-start">

              <Eye className="text-blue-500" />


              <h3 className=" text-2xl font-bold text-slate-900">
                Our Vission
              </h3>
            </div>

            <p className="mt-4 leading-7 text-slate-600">
              To become one of the most trusted coaching institutes by
              inspiring students to think logically, learn confidently,
              and build a strong foundation for higher education.
            </p>
          </motion.div>
        </div>

        {/* CTA */}
        <div className="mt-20 mb-15 overflow-hidden rounded-[40px] bg-gradient-to-r from-cyan-600 via-sky-600 to-blue-700 px-8 py-16 text-center text-white shadow-2xl">
          <h2 className="text-4xl font-bold">
            Admissions Open for Classes 9th – 12th
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-sky-100 leading-7">
            Join GK Coaching Classes and strengthen your
            concepts in Mathematics & Physics with experienced
            guidance and regular practice.
          </p>

          <div className="mt-10 flex flex-wrap justify-center gap-5">
            <Link to="/contact">
              <button className="flex items-center gap-2 rounded-xl border border-white/30 bg-white/10 px-8 py-4 font-semibold backdrop-blur-md transition hover:bg-white/20">
                <Mails size={18} />
                Contact Us
              </button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutHero;