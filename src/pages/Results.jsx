import { motion } from "framer-motion";
import {
    Trophy,
    Medal,
    GraduationCap,
    Users,
    ClipboardCheck,
    BookOpen,
    TrophyIcon,
} from "lucide-react";
import StudentResults from "../components/StudentResults";

const highlights = [
    {
        icon: Trophy,
        title: "98% Success Rate",
        color: "from-yellow-400 to-orange-500",
    },
    {
        icon: Medal,
        title: "90+ Scorers Every Year",
        color: "from-pink-500 to-rose-500",
    },
    {
        icon: BookOpen,
        title: "Concept Based Learning",
        color: "from-cyan-500 to-blue-600",
    },
    {
        icon: ClipboardCheck,
        title: "Weekly Tests",
        color: "from-teal-500 to-cyan-500",
    },
    {
        icon: Users,
        title: "Personal Guidance",
        color: "from-indigo-500 to-blue-600",
    },
    {
        icon: GraduationCap,
        title: "Board Exam Preparation",
        color: "from-emerald-500 to-green-500",
    },
];

const Results = () => {
    return (
        <div className="relative overflow-hidden">
            {/* Background */}
                <div className="absolute inset-0 bg-gradient-to-br from-cyan-50 via-white to-blue-50"></div>

                <div className="absolute -top-20 left-0 h-96 w-96 rounded-full bg-cyan-400/20 blur-[120px]"></div>

                <div className="absolute bottom-0 right-0 h-[420px] w-[420px] rounded-full bg-blue-500/20 blur-[140px]"></div>
            <section className="py-10 md:mb-10">

                

                <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10">

                    {/* Banner */}

                    <div className="relative overflow-hidden rounded-[40px] h-[430px] md:h-[420px] shadow-2xl">
                        <div className="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-slate-900/70 to-slate-950/80"></div>

                        {/* Decorative Blur */}

                        <div className="absolute -left-20 top-0 h-80 w-80 rounded-full bg-cyan-500/20 blur-3xl"></div>

                        <div className="absolute -right-10 bottom-0 h-96 w-96 rounded-full bg-blue-600/20 blur-3xl"></div>

                        {/* Small Pattern */}

                        <div className="absolute left-8 top-8 grid grid-cols-4 gap-2 opacity-20">
                            {Array.from({ length: 16 }).map((_, i) => (
                                <span
                                    key={i}
                                    className="h-1.5 w-1.5 rounded-full bg-cyan-300"
                                ></span>
                            ))}
                        </div>

                        <div className="absolute right-8 bottom-8 grid grid-cols-4 gap-2 opacity-20">
                            {Array.from({ length: 16 }).map((_, i) => (
                                <span
                                    key={i}
                                    className="h-1.5 w-1.5 rounded-full bg-cyan-300"
                                ></span>
                            ))}
                        </div>

                        {/* Content */}

                        <div className="relative z-20 flex h-full flex-col items-center justify-center px-6 py-10 text-center">

                            <span className="rounded-full border border-cyan-400/40 bg-cyan-500/20 px-5 py-2 text-sm backdrop-blur-md flex justify-center items-center gap-3">
                                <div className="text-amber-300"><TrophyIcon /></div><p className="text-sm text-white" >OUR RESULTS</p>  
                            </span>

                            <h2 className="mt-6 text-3xl  font-extrabold leading-tight text-white md:text-5xl">

                                Why Our Students

                                <span className="block bg-gradient-to-r from-cyan-400 via-sky-400 to-blue-500 bg-clip-text text-transparent">

                                    Perform Better

                                </span>

                            </h2>

                            <div className="mt-6 h-[2px] w-32 rounded-full bg-gradient-to-r from-transparent via-cyan-400 to-transparent"></div>

                            <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-200">

                                Consistent practice, concept-based learning, weekly tests,
                                and personal guidance help our students achieve outstanding
                                academic results in both

                                <span className="font-semibold text-cyan-300">
                                    {" "}CBSE{" "}
                                </span>

                                &

                                <span className="font-semibold text-cyan-300">
                                    {" "}UK Board{" "}
                                </span>

                                examinations every year.

                            </p>

                        </div>

                    </div>

                </div>


            </section>
            <section className="py-20">
                {/* ===========================
      Result Highlights Cards
=========================== */}

                <div className="relative z-20 max-w-7xl mx-auto lg:px-10 px-6 -mt-16 md:-mt-20">

                    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">

                        {highlights.map((item, index) => {

                            const Icon = item.icon;

                            return (

                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, y: 40 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    transition={{
                                        duration: .6,
                                        delay: index * .12,
                                    }}
                                    viewport={{ once: true }}
                                    whileHover={{
                                        y: -8,
                                        scale: 1.02,
                                    }}
                                    className="group relative overflow-hidden rounded-3xl border border-white/30 bg-white/80 backdrop-blur-lg p-7 shadow-xl transition-all duration-300 hover:shadow-2xl"
                                >

                                    {/* Background Glow */}

                                    <div
                                        className={`absolute -right-12 -top-12 h-40 w-40 rounded-full bg-gradient-to-r ${item.color} opacity-50 blur-3xl transition group-hover:opacity-70`}
                                    ></div>

                                    {/* Small Decorative Circle */}

                                    <div className="absolute right-6 top-6 h-3 w-3 rounded-full bg-cyan-400"></div>

                                    {/* Icon */}

                                    <div
                                        className={`flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-r ${item.color} shadow-lg`}
                                    >
                                        <Icon
                                            size={30}
                                            className="text-white"
                                        />
                                    </div>

                                    {/* Title */}

                                    <h3 className="mt-6 text-2xl font-bold text-slate-800">

                                        {item.title}

                                    </h3>

                                    {/* Description */}

                                    <p className="mt-3 leading-7 text-slate-600">

                                        {item.title === "98% Success Rate" &&
                                            "Our students consistently achieve outstanding board examination results through dedicated preparation."}

                                        {item.title === "90+ Scorers Every Year" &&
                                            "Many students secure 90%+ marks every academic year in Mathematics and Physics."}

                                        {item.title === "Concept Based Learning" &&
                                            "Every topic is taught from basic concepts to advanced problem-solving techniques."}

                                        {item.title === "Weekly Tests" &&
                                            "Regular chapter-wise and full syllabus tests ensure continuous improvement."}

                                        {item.title === "Personal Guidance" &&
                                            "Individual attention and doubt-solving sessions help every student perform confidently."}

                                        {item.title === "Board Exam Preparation" &&
                                            "Complete preparation for both CBSE and UK Board examinations with exam-oriented practice."}

                                    </p>

                                </motion.div>

                            );

                        })}

                    </div>

                </div>
            </section>
            <section>
                <StudentResults/>
            </section>


        </div>


    );
};

export default Results;