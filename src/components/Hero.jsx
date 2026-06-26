import { motion } from "framer-motion";
import {
  Calculator,
  Atom,
  Award,
  Users,
  ArrowRight,
} from "lucide-react";
import { Link } from "react-router-dom";

const Hero = () => {
  return (
      <div className="relative bg-slate-950 h-screen pt-20 md:pt-14  max-w-7xl mx-auto px-6 lg:px-10">
        <div className="absolute z-0 inset-0 pointer-events-none">
                <div className="absolute -top-40 -left-40 h-96 w-96 rounded-full bg-sky-400 blur-3xl opacity-30" />
                <div className="absolute top-10 right-0 h-[450px] w-[450px] rounded-full bg-sky-400 blur-3xl opacity-30" />
                <div className="absolute top-140 left-0 h-[400px] w-[450px] rounded-full bg-blue-300 blur-3xl opacity-30" />
            </div>
         <div className="relative z-10 ">
        <div className="grid md:grid-cols-2 grid-cols-1 items-center z-10 gap-14 justify-center">


          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: .7 }}
          >
            {/* Badge */}
            <div className="inline-flex items-center gap-2 rounded-full bg-sky-100 px-4 py-2 text-sky-700 text-sm ">
              <Award size={14} />
              Classes 9th • 10th • 11th • 12th
            </div>

            {/* Heading */}
            <h1 className="mt-4 text-4xl lg:text-5xl font-extrabold lg:leading-13  text-white">
              Learn
              <span className="bg-gradient-to-r from-cyan-500 via-sky-500 to-blue-600 bg-clip-text text-transparent">
                {" "}Mathematics{" "}
              </span>
              &
              <span className="bg-gradient-to-r from-cyan-500 via-sky-500 to-blue-600 bg-clip-text text-transparent">
                {" "}Physics{" "}
              </span>
              With Confidence
            </h1>

            {/* Description */}
            <p className="mt-3 text-gray-300 md:leading-7 max-w-xl">
              Build strong concepts through structured learning,
              regular practice, and personal guidance for
              Class 9th to 12th students.
            </p>

            {/* Buttons */}
            <div className="mt-5 flex flex-wrap gap-4">

              <Link to="/classes" className="rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 lg:px-7 lg:py-3 px-4 py-2 text-white font-semibold shadow-lg cursor-pointer hover:scale-105 transition duration-300 flex items-center gap-2">
                Explore Classes
                <ArrowRight size={18} />
              </Link>

              <Link to="/contact" className="rounded-xl border border-sky-300 bg-white lg:px-7 lg:py-3 px-4 py-2 font-semibold text-sky-700 hover:bg-gradient-to-r from-cyan-500 to-blue-600 hover:text-white cursor-pointer transition">
                Contact Us
              </Link>

            </div>

            {/* Features */}
            <div className="lg:mt-6 mt-4 flex flex-wrap gap-6">

              <div className="flex items-center gap-2 text-gray-300">
                <Calculator className="text-sky-600" />
                Maths
              </div>

              <div className="flex items-center gap-2 text-gray-300">
                <Atom className="text-sky-600" />
                Physics
              </div>

              <div className="flex items-center gap-2 text-gray-300">
                <Users className="text-sky-600" />
                Personal Guidance
              </div>

            </div>
          </motion.div>

          {/* Right Side */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: .8 }}
            className="relative flex justify-center"
          >

            {/* Teacher Image */}
            <div className="relative">

              <div className="absolute inset-0 rounded-full bg-gradient-to-r from-cyan-400 to-blue-600 blur-3xl opacity-30 scale-110" />

              <img
                src="./TeacherImg.jpeg"
                alt="Teacher"
                className="relative w-[260px] lg:w-[350px] rounded-[40px] object-cover shadow-2xl"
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
  );
};

export default Hero;