import React from 'react'
import Hero from '../components/Hero'
import { IoCheckmarkDone } from "react-icons/io5";
import { PiMathOperationsFill } from "react-icons/pi";
import { motion } from "framer-motion";
import {
    GraduationCap,
    Users,
    Trophy,
    BookOpen,
    Calculator,
    BookCheck,
    BookOpenCheck,Pi,
    SquareRadical,
    Atom,
    ArrowRight
} from "lucide-react";
import WhyChooseUs from '../components/WhyChooseUs';
import StudentResults from '../components/StudentResults';
import Testimonials from '../components/Testimonials';

const stats = [
    {
        id: 1,
        icon: GraduationCap,
        number: "10+",
        title: "Years Experience",
        desc: "Dedicated teaching in Mathematics & Physics",
        gradient:"bg-gradient-to-r from-yellow-400 to-orange-500",
    },
    {
        id: 2,
        icon: Users,
        number: "1000+",
        title: "Students Guided",
        desc: "Helping students achieve academic excellence",
         gradient:"bg-gradient-to-r from-pink-500 to-rose-500",
    },
    {
        id: 3,
        icon: Trophy,
        number: "98%",
        title: "Board Results",
        desc: "Outstanding academic performance every year",
         gradient:"bg-gradient-to-r from-indigo-500 to-blue-600",
    },
    {
        id: 4,
        icon: BookOpen,
        number: "9th–12th",
        title: "Classes",
        desc: "Comprehensive coaching for senior classes",
         gradient:"bg-gradient-to-r from-emerald-500 to-green-500",
    },
];
const classes = [
    {
        id: 1,
        title: "Class IX",
        subjects: "Mathematics & Physics Foundation",
        description:
            "Build strong fundamentals with concept-based learning, regular practice, and doubt-solving sessions.",
        icon:<Pi />   
    },
    {
        id: 2,
        title: "Class X",
        subjects: "Board Exams Preparation",
        description:
            "Focused preparation for board exams with chapter-wise tests, revision, and important questions.",
            icon:<BookOpenCheck />
    },
    {
        id: 3,
        title: "Class XI",
        subjects: "Advanced Mathematics & Physics",
        description:
            "Strengthen analytical thinking and prepare for higher-level concepts through structured learning.",
            icon:<SquareRadical />
    },
    {
        id: 4,
        title: "Class XII",
        subjects: "Board + Competitive Foundation",
        description:
            "Comprehensive preparation with numericals, derivations, sample papers, and regular assessments.",
            icon:<BookCheck />
    },
];
const features = [
    "Weekly Tests & Assessments",
    "Regular Doubt Solving Sessions",
    "Practice Worksheets & Notes",
    "Complete Board Exam Preparation",
];

const Home = () => {
    return (
        <section className="relative overflow-hidden bg-white">
            {/* Background Gradient */}
            <div className="absolute z-0 inset-0">
                <div className="absolute -top-40 -left-40 h-96 w-96 rounded-full bg-sky-400 blur-3xl opacity-30" />
                <div className="absolute top-10 right-0 h-[450px] w-[450px] rounded-full bg-sky-400 blur-3xl opacity-30" />
                <div className="absolute top-100 -left-30 h-[400px] w-[450px] rounded-full bg-blue-300 blur-3xl opacity-30" />
                <div className="absolute top-250 -right-30 h-[400px] w-[450px] rounded-full bg-blue-400 blur-3xl opacity-30" />
                <div className="absolute top-340 -left-30 h-[400px] w-[450px] rounded-full bg-blue-400 blur-3xl opacity-30" />
                <div className="absolute top-500 -right-30 h-[400px] w-[450px] rounded-full bg-blue-400 blur-3xl opacity-30" />
            </div>
            {/* hero section */}
            <Hero />
            {/* stats section */}
            <div className=" relative z-10 max-w-7xl mx-auto px-6 lg:px-10 my-22 py-5">

                {/* Heading */}

                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: .6 }}
                    viewport={{ once: true }}
                    className="text-center mb-14"
                >
                    <span className="inline-block px-4 py-2 rounded-full bg-sky-100 text-sky-700 font-medium text-sm">
                        Our Achievements
                    </span>

                    <h2 className="mt-5 md:text-5xl text-4xl font-bold text-slate-900">
                        Excellence in{" "}<span className="bg-gradient-to-r from-cyan-500 via-sky-500 to-blue-600 bg-clip-text text-transparent">Every Step</span>
                    </h2>

                    <p className="mt-4 text-slate-600 max-w-2xl mx-auto">
                        We focus on conceptual learning, consistent practice,
                        and academic success through quality teaching.
                    </p>
                </motion.div>

                {/* Cards */}

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7">

                    {stats.map((item, index) => {

                        const Icon = item.icon;

                        return (

                            <motion.div
                                key={item.id}
                                initial={{ opacity: 0, y: 60 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{
                                    duration: .6,
                                    delay: index * .15,
                                }}
                                viewport={{ once: true }}
                                whileHover={{
                                    y: -10,
                                    scale: 1.03,
                                }}
                                className="relative overflow-hidden rounded-3xl border border-sky-100 bg-white p-8 shadow-lg transition-all duration-300 hover:shadow-2xl"
                            >

                                {/* Gradient Circle */}

                                <div className={`absolute -right-10 -top-10 h-28 w-28 rounded-full ${item.gradient} opacity-30 blur-2xl`}></div>

                                {/* Icon */}

                                <div className={`flex md:h-16 md:w-16 h-12 w-12 items-center justify-center rounded-2xl ${item.gradient} shadow-lg`}>

                                    <Icon
                                        className="text-white"
                                        size={30}
                                    />

                                </div>

                                {/* Number */}

                                <h3 className="mt-7 md:text-5xl text-4xl font-extrabold bg-gradient-to-r from-cyan-500 to-blue-600 bg-clip-text text-transparent">

                                    {item.number}

                                </h3>

                                {/* Title */}

                                <h4 className="mt-3 text-xl font-semibold text-slate-800">

                                    {item.title}

                                </h4>

                                {/* Description */}

                                <p className="mt-3 text-slate-500 leading-7">

                                    {item.desc}

                                </p>

                            </motion.div>

                        );

                    })}

                </div>

            </div>
            {/* classes */}
            <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10 my-22">

                {/* Heading */}

                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: .6 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <span className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-sky-100 text-sky-700 font-medium text-sm">

                        <GraduationCap size={18} />

                        Our Classes

                    </span>

                    <h2 className="mt-5 text-4xl md:text-5xl font-bold text-slate-900">
                        Coaching for
                        <span className="bg-gradient-to-r from-cyan-500 via-sky-500 to-blue-600 bg-clip-text text-transparent">
                            {" "}Class 9th to 12th
                        </span>
                    </h2>

                    <p className="mt-5 max-w-2xl mx-auto text-slate-600 leading-8">
                        Personalized coaching for every class with concept clarity,
                        regular tests, practice sessions, and board-focused preparation.
                    </p>
                </motion.div>

                {/* Cards */}

                <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-4">

                    {classes.map((item, index) => (

                        <motion.div
                            key={item.id}
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{
                                duration: 0.6,
                                delay: index * 0.15,
                            }}
                            viewport={{ once: true }}
                            whileHover={{
                                y: -8,
                            }}
                            className="group relative flex h-full flex-col overflow-hidden rounded-3xl  border-sky-300 bg-white p-7 shadow-lg transition-all duration-500 hover:border-sky-300 hover:shadow-2xl border-4 border-double"
                        >
                            {/* Background Decoration */}

                            <div className="absolute -right-10 -top-10 h-36 w-36 rounded-full bg-sky-200/30 blur-3xl"></div>

                            <div className="absolute -left-10 bottom-0 h-24 w-24 rounded-full bg-cyan-200/30 blur-3xl"></div>

                            {/* Header */}

                            <div className="flex items-center justify-between">
                                <div className=" text-sky-600">
                                    {item.icon}
                                </div>

                                <span className="rounded-full bg-sky-100 px-4 py-2 text-xs font-semibold uppercase tracking-wide text-sky-700">
                                    {item.title}
                                </span>

                            </div>

                            {/* Subject */}

                            <h3 className="mt-6 text-xl font-semibold text-slate-900">
                                {item.subjects}
                            </h3>

                            {/* Description */}

                            <p className="mt-3 text-[15px] leading-7 text-slate-600">
                                {item.description}
                            </p>

                            {/* Divider */}

                            <div className="my-6 h-px bg-slate-200"></div>

                            {/* Features */}

                            <div className="space-y-3">

                                {features.map((feature, i) => (

                                    <div
                                        key={i}
                                        className="flex items-center gap-3 rounded-xl bg-sky-50 px-3 py-2 transition group-hover:bg-sky-100">
                                        <IoCheckmarkDone className='text-blue-600'>
                                        </IoCheckmarkDone><span className="text-sm font-medium text-slate-700">
                                            {feature}
                                        </span>

                                    </div>

                                ))}

                            </div>

                

                            
                        </motion.div>

                    ))}

                </div>

            </div>

            {/* studentResult */}
            <StudentResults  />
            {/* whychoose us */}
            <WhyChooseUs/>
            {/* testimonial */}
            <Testimonials/>


        </section>
    )
}

export default Home
