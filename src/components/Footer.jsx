import {

  FaYoutube,
  FaEnvelope,
  FaLocationDot,
  FaClock,
} from "react-icons/fa6";
import { FaPhoneAlt } from "react-icons/fa";

import { Link } from "react-router-dom";



const Footer = () => {
  return (
    <footer className="relative border-t-[1px] border-t-gray-400 overflow-hidden bg-slate-950 text-white">

      {/* Background Blur */}

      <div className="inset-0 z-0 overflow-hidden">
        <div className="absolute  -top-24 -left-24 h-52 w-72 rounded-full bg-cyan-500/20 blur-3xl"></div>

      <div className="absolute bottom-0 right-0 h-80 w-80 rounded-full bg-blue-600/20 blur-3xl"></div>
      </div>

      <div className="relative  z-10 max-w-7xl mx-auto px-6 lg:px-10 pt-18 pb-10">

        <div className=" grid md:gap-12 gap-6 md:grid-cols-2 lg:grid-cols-4">

          {/* About */}

          <div>

            <div
              to="/"
              className="flex"
            >
                <img src="./Logo1.png" alt="" className="w-[150px] h-[80px]" />
             
            </div>

            <p className="mt-5 md:leading-7 text-slate-300">
              Empowering students with conceptual learning,
              regular practice, and personal guidance in
              Mathematics & Physics for Classes IX–XII.
            </p>

            {/* Social */}

            <div className="md:mt-6 mt-3 flex gap-3">
              <Link to="https://www.youtube.com/@whiteboardr.j" className="flex h-11 w-11 items-center justify-center rounded-full bg-slate-800 text-white transition-all duration-300 hover:bg-gradient-to-r hover:from-cyan-500 hover:to-blue-600">
                <FaYoutube />
              </Link>

            </div>

          </div>

          {/* Quick Links */}

          <div>

            <h3 className="text-xl text-sky-500 font-semibold">
              Quick Links
            </h3>

            <ul className="md:mt-6 mt-3 md:space-y-4 space-y-2">

              <li>
                <Link
                  to="/"
                  className="text-slate-300 hover:text-cyan-400 transition"
                >
                  Home
                </Link>
              </li>

              <li>
                <Link
                  to="/about"
                  className="text-slate-300 hover:text-cyan-400 transition"
                >
                  About
                </Link>
              </li>

              <li>
                <Link
                  to="/classes"
                  className="text-slate-300 hover:text-cyan-400 transition"
                >
                  Classes
                </Link>
              </li>

              <li>
                <Link
                  to="/results"
                  className="text-slate-300 hover:text-cyan-400 transition"
                >
                  Results
                </Link>
              </li>

              <li>
                <Link
                  to="/contact"
                  className="text-slate-300 hover:text-cyan-400 transition"
                >
                  Contact
                </Link>
              </li>

            </ul>

          </div>

          {/* Contact */}

          <div>

            <h3 className="text-xl font-semibold text-sky-500">
              Contact Info
            </h3>

            <div className="md:mt-6 mt-3 md:space-y-4 space-y-2">

              <div className="flex gap-3">

                <FaPhoneAlt className="mt-1 text-sky-500" />

                <span className="text-slate-300">
                  +91 9917758306
                </span>

              </div>

              <div className="flex gap-3">

                <FaEnvelope className="mt-1 text-sky-500" />

                <span className="text-slate-300">
                  rajeevbhagwatitkp@gmail.com
                </span>

              </div>

              <div className="flex gap-3">

                <FaLocationDot className="mt-1 text-sky-500" />

                <span className="text-slate-300">
                  Near Mandi Samiti Tanakpur, Uttarakhand
                </span>

              </div>

            </div>

          </div>

          {/* Timings */}

          <div>

            <h3 className="text-xl text-sky-500 font-semibold">
              Coaching Hours
            </h3>

            <div className="md:mt-6 mt-3 space-y-5">

              <div className="flex items-center gap-3">

                <FaClock className="text-sky-500" />

                <span className="text-slate-300">
                  Mon - Sat
                </span>

              </div>

              <p className="text-slate-300">
                8:00 AM – 7:00 PM
              </p>

              <div className="rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-600 p-5">

                <h4 className="font-semibold">
                  Admissions Open
                </h4>

                <p className="mt-2 text-sm text-white/90">
                  Join now for Classes IX–XII and build
                  a strong foundation in Mathematics &
                  Physics.
                </p>

              </div>

            </div>

          </div>

        </div>

        {/* Bottom */}

        <div className="lg:mt-14 mt-6 border-t border-slate-800 md:pt-6 pt-2 flex flex-col md:flex-row justify-between items-center gap-4">

          <p className="text-slate-400 text-sm">
            © {new Date().getFullYear()} GK Coaching. All Rights Reserved.
          </p>
          <p className="text-slate-400 text-sm">
            Created By <a href="https://my-portfolio-d1mn.vercel.app/" className="cursor-pointer text-sky-500 underline">Saksham Sharma</a>
          </p>

        </div>

      </div>
    </footer>
  );
};

export default Footer;