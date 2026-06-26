import { useState } from "react";
import { NavLink } from "react-router-dom";
import { Menu, X, GraduationCap } from "lucide-react";

const navItems = [
  { name: "Home", path: "/" },
  { name: "About Us", path: "/about-us" },
  { name: "Classes", path: "/classes" },
  { name: "Results", path: "/results" },
  { name: "Contact Us", path: "/contact" },
];

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 backdrop-blur-xl bg-white/75 border-b border-sky-100 shadow-sm">
      <nav className="max-w-7xl mx-auto flex items-center justify-between px-5 lg:px-8 h-20">

        {/* Logo */}
        <NavLink
          to="/"
          className="flex items-center gap-3"
        >
          <div className="overflow-hidden ">
            <img src="./Logo1.png" alt="" className="w-[150px] h-[80px]"/>
          </div>
        </NavLink>

        {/* Desktop Menu */}

        <ul className="hidden md:flex items-center gap-2">

          {navItems.map((item) => (
            <li key={item.path}>
              <NavLink
                to={item.path}
                className={({ isActive }) =>
                  `relative px-5 py-2 rounded-full text-[15px] font-medium transition-all duration-300 ${
                    isActive
                      ? "bg-gradient-to-r from-cyan-500 via-sky-500 to-blue-600 text-white shadow-lg"
                      : "text-slate-700 hover:bg-sky-100 hover:text-sky-700"
                  }`
                }
              >
                {item.name}
              </NavLink>
            </li>
          ))}

        </ul>

        {/* Mobile Button */}

        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden p-2 rounded-lg bg-gradient-to-r from-cyan-500 to-blue-600 text-white"
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

      </nav>

      {/* Mobile Menu */}

      <div
        className={`md:hidden overflow-hidden transition-all duration-500 ${
          menuOpen ? "max-h-[500px]" : "max-h-0"
        }`}
      >
        <div className="px-5 pb-5 bg-white/95 backdrop-blur-xl">

          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              onClick={() => setMenuOpen(false)}
              className={({ isActive }) =>
                `block mt-3 rounded-xl px-5 py-3 font-medium transition-all duration-300 ${
                  isActive
                    ? "bg-gradient-to-r from-cyan-500 via-sky-500 to-blue-600 text-white"
                    : "hover:bg-sky-100 text-slate-700"
                }`
              }
            >
              {item.name}
            </NavLink>
          ))}

        </div>
      </div>
    </header>
  );
};

export default Navbar;