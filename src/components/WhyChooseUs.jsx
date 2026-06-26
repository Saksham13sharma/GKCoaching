import { motion } from "framer-motion";
import {
  FaUserGraduate,
  FaClipboardCheck,
  FaLightbulb,
  FaChartLine,
  FaUsers,
  FaAward,
} from "react-icons/fa";

const features = [
  {
    icon: <FaUserGraduate />,
    title: "Personal Guidance",
    desc: "Every student receives individual attention to strengthen concepts and improve confidence.",
    gradient: "from-cyan-500 to-blue-600",
  },
  {
    icon: <FaClipboardCheck />,
    title: "Weekly Tests",
    desc: "Regular chapter-wise tests help students evaluate progress consistently.",
    gradient: "from-sky-500 to-cyan-500",
  },
  {
    icon: <FaLightbulb />,
    title: "Concept-Based Learning",
    desc: "We focus on understanding rather than memorization for long-term success.",
    gradient: "from-blue-500 to-indigo-600",
  },
  {
    icon: <FaChartLine />,
    title: "Performance Tracking",
    desc: "Detailed analysis and feedback after every test to identify improvement areas.",
    gradient: "from-sky-600 to-blue-700",
  },
  {
    icon: <FaAward />,
    title: "Board Preparation",
    desc: "Special revision sessions and important questions for board examinations.",
    gradient: "from-cyan-600 to-sky-500",
  },
  {
    icon: <FaUsers />,
    title: "Small Batch Size",
    desc: "Limited students per batch to ensure better interaction and doubt solving.",
    gradient: "from-cyan-500 to-blue-600",
  },
];

const WhyChooseUs = () => {
  return (
    <div className="relative max-w-7xl mx-auto py-15 px-6 lg:px-10 pt-20">
      <div className="absolute inset-0">
        <div className="absolute top-50 left-0 h-[250px] w-[450px] rounded-full bg-sky-400 blur-3xl opacity-20" />
        <div className="absolute top-100 right-0 h-[250px] w-[450px] rounded-full bg-sky-400 blur-3xl opacity-20" />
        <div className="absolute top-150 left-0 h-[250px] w-[450px] rounded-full bg-sky-400 blur-3xl opacity-20" />
        <div className="absolute top-190 right-0 h-[250px] w-[450px] rounded-full bg-sky-400 blur-3xl opacity-20" />
        <div className="absolute top-240 left-0 h-[250px] w-[450px] rounded-full bg-sky-400 blur-3xl opacity-20" />
        <div className="absolute top-280 right-0 h-[220px] w-[450px] rounded-full bg-sky-400 blur-3xl opacity-20" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-20"
      >
        <span className="px-5 py-2 text-sm rounded-full bg-sky-100 text-sky-700 font-medium">
          Why Choose Us
        </span>

        <h2 className="mt-5 text-4xl font-bold text-slate-900">
          A Better<span className="bg-gradient-to-r from-cyan-500 via-sky-500 to-blue-600 bg-clip-text text-transparent">{" "}Way to{" "}</span>Learn
        </h2>

        <p className="mt-4 text-slate-600 max-w-2xl mx-auto">
          We believe every student deserves quality education,
          personal attention and continuous motivation.
        </p>
      </motion.div>

      <div className="relative">

        {/* Center Line */}

        <div className="absolute left-1/2 top-0 hidden md:block h-full w-1 -translate-x-1/2 rounded-full bg-gradient-to-b from-cyan-400 to-blue-600"></div>

        {features.map((item, index) => (

          <motion.div
            key={index}
            initial={{
              opacity: 0,
              x: index % 2 === 0 ? -80 : 80,
            }}
            whileInView={{
              opacity: 1,
              x: 0,
            }}
            transition={{
              duration: 0.7,
            }}
            viewport={{ once: true }}
            className={`relative lg:mb-16 md:mb-10 mb-8 flex items-center ${index % 2 === 0
                ? "md:justify-start"
                : "md:justify-end"
              }`}
          >

            {/* Content */}

            <div className="w-full md:w-[45%] rounded-3xl bg-white py-4 px-5 shadow-lg border border-sky-300">

              <div className="flex items-center gap-6">

                <div
                  className={`flex md:p-6 p-4 text-2xl text-white items-center justify-center rounded-2xl bg-gradient-to-r ${item.gradient} shadow-lg`}
                >
                  {item.icon}
                </div>

                <div>

                  <h3 className="text-xl font-bold text-slate-900">
                    {item.title}
                  </h3>

                  <p className="mt-1 text-slate-600 ">
                    {item.desc}
                  </p>

                </div>

              </div>

            </div>

            {/* Circle */}

            <div className="absolute left-1/2 hidden md:flex h-6 w-6 -translate-x-1/2 items-center justify-center rounded-full bg-white border-4 border-cyan-500"></div>

          </motion.div>

        ))}

      </div>

    </div>
  );
};

export default WhyChooseUs;