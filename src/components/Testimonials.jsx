import { motion } from "framer-motion";
import { FaQuoteLeft, FaStar } from "react-icons/fa";

const testimonials = [
  {
    id: 1,
    name: "Sakshi Pandey",
    class: "Class XII",
    image: "./testimoni-1.png",
    review:
      "The teaching style is amazing. Every concept is explained in a simple and practical way. My confidence in Mathematics improved significantly.",
  },
  {
    id: 2,
    name: "Shivanshi",
    class: "Class X",
    image: "./testimoni-2.png",
    review:
      "Regular tests, practice, and teacher's guidance helped me perform exceptionally well in my board examinations.",
  },
  {
    id: 3,
    name: "Rajat",
    class: "Class X",
    image: "./testimoni-3.png",
    review:
      "The structured study plan and regular practice helped me achieve excellent marks in my board exams. Highly recommended coaching..",
  },
];

const Testimonials = () => {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-white via-sky-50 to-white py-15">

      {/* Background Blur */}
      <div className="inset-0 z-0 overflow-hidden">

      <div className="absolute top-30 left-0 h-72 w-90 rounded-full bg-sky-200 blur-3xl"></div>

      <div className="absolute bottom-0 right-0 h-96 w-96 rounded-full bg-blue-300 blur-3xl"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10">

        {/* Heading */}

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <span className="rounded-full text-sm bg-sky-100 px-5 py-2 text-sky-700 font-semibold">
            Testimonials
          </span>

          <h2 className="mt-5 text-4xl font-bold text-slate-900">
            What Our<span className="bg-gradient-to-r from-cyan-500 via-sky-500 to-blue-600 bg-clip-text text-transparent">{" "}Students Say</span> 
          </h2>

          <p className="mt-4 max-w-2xl mx-auto text-slate-600">
            The trust and success of our students inspire us to continue
            delivering quality education every day.
          </p>
        </motion.div>

        {/* Cards */}

        <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-3">

          {testimonials.map((item, index) => (

            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: .6,
                delay: index * .15,
              }}
              viewport={{ once: true }}
              whileHover={{
                y: -8,
              }}
              className="group relative overflow-hidden rounded-3xl border border-sky-100 bg-white p-8 shadow-lg transition-all duration-500 hover:shadow-2xl"
            >

              {/* Decorative Blur */}

              <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-cyan-300/20 blur-3xl"></div>

              {/* Quote */}

              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-lg">

                <FaQuoteLeft />

              </div>

              {/* Review */}

              <p className="md:mt-6 mt-4 leading-8 text-slate-600 italic">

                "{item.review}"

              </p>

              {/* Stars */}

              <div className="md:mt-6 mt-4 flex gap-1 text-yellow-400">

                {[...Array(5)].map((_, i) => (

                  <FaStar key={i} />

                ))}

              </div>

              {/* User */}

              <div className="md:mt-8 mt-6  flex items-center gap-4">

                <img
                  src={item.image}
                  alt={item.name}
                  className="h-16 w-16 rounded-full border-4 border-sky-200 object-cover"
                />

                <div>

                  <h3 className="font-bold text-slate-900">
                    {item.name}
                  </h3>

                  <p className="text-sky-600 text-sm">
                    {item.class}
                  </p>

                </div>

              </div>

            </motion.div>

          ))}

        </div>

      </div>

    </section>
  );
};

export default Testimonials;