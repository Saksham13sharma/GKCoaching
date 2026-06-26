import { FaWhatsapp, FaPhoneAlt } from "react-icons/fa";
import { motion } from "framer-motion";

const FloatingContact = () => {
  const phone = "+919917758306"; // Apna Number

  const whatsappMessage = encodeURIComponent(
    "Hello Sir, I want to know about admission in GK Coaching."
  );

  return (
    <div className="fixed bottom-6 right-5 z-[999] flex flex-col gap-4">

      {/* WhatsApp */}

      <motion.a
        href={`https://wa.me/${phone}?text=${whatsappMessage}`}
        target="_blank"
        rel="noopener noreferrer"
        whileHover={{ scale: 1.12 }}
        whileTap={{ scale: 0.95 }}
        className="group relative flex h-10 w-10 items-center justify-center rounded-full bg-[#25D366] text-white shadow-2xl"
      >
        <FaWhatsapp size={22} />

        <span className="absolute right-16 whitespace-nowrap rounded-lg bg-slate-900 px-3 py-2 text-sm text-white opacity-0 transition-all duration-300 group-hover:opacity-100">
          WhatsApp
        </span>
      </motion.a>

      {/* Call */}

      <motion.a
        href={`tel:+${phone}`}
        whileHover={{ scale: 1.12 }}
        whileTap={{ scale: 0.95 }}
        className="group relative flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-2xl"
      >
        <FaPhoneAlt size={18} />

        <span className="absolute right-16 whitespace-nowrap rounded-lg bg-slate-900 px-3 py-2 text-sm text-white opacity-0 transition-all duration-300 group-hover:opacity-100">
          Call Now
        </span>
      </motion.a>

    </div>
  );
};

export default FloatingContact;