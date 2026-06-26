import { useRef } from "react";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";

const toppers = [
  {
    id: 1,
    name: "Ayush Bhatt",
    class: "Class X",
    percentage: "98.6%",
    math: "92",
    image: "./std-1.png",
  },
  {
    id: 2,
    name: "Arush Gangwar",
    class: "Class XII",
    percentage: "93%",
    math: "98",
    image: "./std-5.png",
  },
  {
    id: 3,
    name: "Sejal Mehra",
    class: "Class X",
    percentage: "94%",
    math: "95",
    image: "./std-3.png",
  },
  {
    id: 4,
    name: "Jigyasa Joshi",
    class: "Class X",
    percentage: "94%",
    math: "95",
    image: "./std-4.png",
  },
  {
    id: 5,
    name: "Shubham rawat",
    class: "Class X",
    percentage: "93.5%",
    math: "94",
    image: "./std-2.png",
  },
  {
    id: 6,
    name: "Nisha Chand",
    class: "Class X",
    percentage: "93.5%",
    math: "98",
    image: "./std-6.png",
  },
  
];

const StudentResults = () => {
  const sliderRef = useRef(null);

  const scrollLeft = () => {
    sliderRef.current?.scrollBy({
      left: -320,
      behavior: "smooth",
    });
  };

  const scrollRight = () => {
    sliderRef.current?.scrollBy({
      left: 320,
      behavior: "smooth",
    });
  };

  return (
    <section className="relative overflow-hidden bg-slate-950 py-20">
      <div className="relative w-full">
        {/* Heading */}

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-7xl mx-auto px-6 lg:px-10"
        >
          <span className="rounded-full bg-cyan-500/20 text-sm px-5 py-2 text-cyan-300">
            Student Results
          </span>

          <h2 className="mt-5 text-4xl font-bold text-white">
            Our<span className="bg-gradient-to-r from-cyan-500 via-sky-500 to-blue-600 bg-clip-text text-transparent">{" "}Top{" "}</span>Performers
          </h2>

          <p className="mt-4 max-w-2xl mx-auto text-slate-400">
            We are proud of our students who consistently achieve outstanding
            results through dedication and proper guidance.
          </p>

          <div className="mt-4 text-sm text-cyan-300">
            ← Scroll or Use Arrow Buttons →
          </div>
        </motion.div>

        {/* Slider */}

        <div className="relative mt-16 ">
          {/* Left Blur */}

          <div className="pointer-events-none absolute left-0 top-0 z-10 h-full w-24 bg-gradient-to-r from-slate-950 via-slate-950/80 to-transparent"></div>

          {/* Right Blur */}

          <div className="pointer-events-none absolute right-0 top-0 z-10 h-full w-24 bg-gradient-to-l from-slate-950 via-slate-950/80 to-transparent"></div>

          {/* Left Button */}

          <button
            onClick={scrollLeft}
            className="absolute left-2 top-1/2 z-20 -translate-y-1/2 rounded-full bg-white/10 p-3 backdrop-blur-md transition hover:bg-cyan-500"
          >
            <ChevronLeft className="text-white" />
          </button>

          {/* Right Button */}

          <button
            onClick={scrollRight}
            className="absolute right-2 top-1/2 z-20 -translate-y-1/2 rounded-full bg-white/10 p-3 backdrop-blur-md transition hover:bg-cyan-500"
          >
            <ChevronRight className="text-white" />
          </button>

          {/* Cards */}

          <div
            ref={sliderRef}
            className="scrollbar-hide flex gap-8 overflow-x-auto scroll-smooth px-14 py-5"
          >
            {toppers.map((student, index) => (
              <motion.div
                key={student.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{
                  delay: index * 0.15,
                }}
                viewport={{ once: true }}
                whileHover={{
                  y: -8,
                  scale: 1.02,
                }}
                className="group min-w-[280px] max-w-[280px] flex-shrink-0 rounded-3xl border border-slate-700 bg-white/5 p-8 backdrop-blur-xl transition-all duration-500 hover:border-cyan-400 hover:bg-white/10 hover:shadow-[0_0_40px_rgba(34,211,238,0.25)]"
              >
                {/* Image */}

                <div className="relative flex justify-center">
                  <img
                    src={student.image}
                    alt={student.name}
                    className="h-28 w-28 rounded-full border-4 border-cyan-400 object-cover"
                  />

                  <span className="absolute -bottom-2 rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 px-4 py-1 text-sm font-bold text-white">
                    {student.percentage}
                  </span>
                </div>

                {/* Name */}

                <h3 className="mt-6 text-center text-xl font-bold text-white">
                  {student.name}
                </h3>

                <p className="mt-2 text-center text-cyan-300">
                  {student.class}
                </p>

                {/* Marks */}

                <div className="mt-6 rounded-2xl bg-white/5 p-4">
                  <div className="flex justify-between">
                    <span className="text-slate-300">Mathematics</span>

                    <span className="font-semibold text-cyan-300">
                      {student.math}
                    </span>
                  </div>

                  {student.physics && (
                    <div className="mt-3 flex justify-between">
                      <span className="text-slate-300">Physics</span>

                      <span className="font-semibold text-cyan-300">
                        {student.physics}
                      </span>
                    </div>
                  )}
                </div>

                {/* Badge */}

                <div className="mt-6 flex justify-center">
                  <span className="rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 px-5 py-2 text-sm font-semibold text-white">
                    Outstanding Performance
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default StudentResults;