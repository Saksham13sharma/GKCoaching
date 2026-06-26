import { motion } from "framer-motion";
import { useState } from "react";
import toast from "react-hot-toast";
import {
    MapPin,
    Phone,
    Mail,
    Clock,
    User,
    BookOpen,
    GraduationCap,
    MessageSquare,
} from "lucide-react";

const Contact = () => {

    const initialFormData = {
  name: "",
  phone: "",
  class: "",
  subject: "",
  message: "",
};

   const [formData, setFormData] = useState(initialFormData);
    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };
    const handleSubmit = (e) => {
        e.preventDefault();
        if (
  !formData.name ||
  !formData.phone ||
  !formData.class ||
  !formData.subject
) {
  toast.error("Please fill all fields!");
  return;
}
toast.success("Opening WhatsApp...");
        const whatsappNumber = "+91cd9917758306"; // <-- Apna number

        const text = `
🎓 *New Admission Enquiry*

👤 Name: ${formData.name}
📞 Phone: ${formData.phone}
🏫 Class: ${formData.class}
📚 Subject: ${formData.subject}

📝 Message:
${formData.message}
  `;

        const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
            text
        )}`;

        window.open(url, "_blank");
        toast.success("Enquiry sent successfully!");
        // Reset Form
  setFormData(initialFormData);
    };
    return (
        <section className="relative overflow-hidden bg-gradient-to-br from-cyan-50 via-white to-blue-50 py-20">

            {/* Background Blur */}
            <div className="absolute -top-20 -left-20 h-72 w-72 rounded-full bg-cyan-300/20 blur-3xl"></div>
            <div className="absolute bottom-0 right-0 h-96 w-96 rounded-full bg-blue-400/20 blur-3xl"></div>

            <div className="relative z-10 max-w-7xl mx-auto px-6">

                {/* Heading */}

                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-12"
                >
                    <span className="px-5 py-2 rounded-full bg-sky-100 text-sky-700 font-medium">
                        Contact Us
                    </span>

                    <h2 className="mt-5 text-4xl md:text-5xl font-extrabold text-slate-900">
                        Get In<span className=" bg-gradient-to-r from-cyan-400 via-sky-400 to-blue-500 bg-clip-text text-transparent">{" "}Touch
                        </span>
                    </h2>

                    <p className="mt-4 text-slate-600 max-w-2xl mx-auto">
                        Have questions about admissions or classes? Contact us today.
                    </p>
                </motion.div>

                {/* Google Map */}

                <div className="overflow-hidden rounded-3xl shadow-xl mb-12">
                    <iframe src="https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d481.61721811221844!2d80.1021580319204!3d29.072910039056424!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e1!3m2!1sen!2sin!4v1782471085528!5m2!1sen!2sin" className="w-full h-50"></iframe>
                </div>

                {/* Contact + Form */}

                <div className="grid lg:grid-cols-2 gap-10">

                    {/* Contact Info */}

                    <motion.div
                        initial={{ opacity: 0, x: -40 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="rounded-3xl bg-white p-8 shadow-xl"
                    >

                        <h3 className="text-2xl font-bold text-slate-900 mb-8">
                            Contact Information
                        </h3>

                        <div className="space-y-6">

                            <div className="flex gap-4">
                                <div className="h-12 w-12 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 flex items-center justify-center">
                                    <MapPin className="text-white" />
                                </div>
                                <div>
                                    <h4 className="font-semibold">Address</h4>
                                    <p className="text-slate-600">
                                        Near Mandi Samiti Tanakpur, Uttarakhand
                                    </p>
                                </div>
                            </div>

                            <div className="flex gap-4">
                                <div className="h-12 w-12 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 flex items-center justify-center">
                                    <Phone className="text-white" />
                                </div>
                                <div>
                                    <h4 className="font-semibold">Phone</h4>
                                    <p className="text-slate-600">+91 9917758306</p>
                                </div>
                            </div>

                            <div className="flex gap-4">
                                <div className="h-12 w-12 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 flex items-center justify-center">
                                    <Mail className="text-white" />
                                </div>
                                <div>
                                    <h4 className="font-semibold">Email</h4>
                                    <p className="text-slate-600">
                                        rajeevbhagwatitkp@gmail.com
                                    </p>
                                </div>
                            </div>

                            <div className="flex gap-4">
                                <div className="h-12 w-12 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 flex items-center justify-center">
                                    <Clock className="text-white" />
                                </div>
                                <div>
                                    <h4 className="font-semibold">Timing</h4>
                                    <p className="text-slate-600">
                                        Mon - Sat <br />
                                        8:00 AM - 7:00 PM
                                    </p>
                                </div>
                            </div>
                            <div className="flex justify-center items-center">
                                <div className="border-t-2 border-sky-500 w-full"></div>
                                <img src="./Logo1.png" alt="" className="w-[200px] h-[100px]"/>
                                <div className="border-t-2 border-sky-500 w-full"></div>
                            </div>

                        </div>

                    </motion.div>

                    {/* Form */}

                    <motion.form
                        onSubmit={handleSubmit}
                        initial={{ opacity: 0, x: 40 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="rounded-3xl bg-white p-8 shadow-xl space-y-5"
                    >

                        <h3 className="text-2xl font-bold text-slate-900">
                            Admission Enquiry
                        </h3>

                        <div className="relative">
                            <User className="absolute left-4 top-4 text-slate-400" size={18} />
                            <input
                                type="text"
                                name="name"
                                placeholder="Student Name"
                                className="w-full rounded-xl border pl-11 pr-4 py-3 outline-none focus:border-cyan-500"
                                value={formData.name}
                                onChange={handleChange}
                            />
                        </div>

                        <div className="relative">
                            <Phone className="absolute left-4 top-4 text-slate-400" size={18} />
                            <input
                                type="tel"
                                name="phone"
                                placeholder="Phone Number"
                                value={formData.phone}
                                onChange={handleChange}
                                className="w-full rounded-xl border pl-11 pr-4 py-3 outline-none focus:border-cyan-500"
                            />
                        </div>

                        <div className="grid sm:grid-cols-2 gap-4">

                            <div className="flex justify-between px-4  rounded-xl items-center overflow-hidden border focus:border-cyan-300">
                                <GraduationCap
                                    className=" text-slate-400" size={18} />
                                <select
                                    name="class"
                                    value={formData.class}
                                    onChange={handleChange}
                                    className="w-full bg-transparent py-3 pl-3 outline-none"
                                >
                                    <option value="">Select Class</option>
                                    <option value="9th">9th</option>
                                    <option value="10th">10th</option>
                                    <option value="11th">11th</option>
                                    <option value="12th">12th</option>
                                </select>
                            </div>

                            <div className="relative">
                                <BookOpen className="absolute left-4 top-4 text-slate-400" size={18} />
                                <select
                                    name="subject"
                                    value={formData.subject}
                                    onChange={handleChange}
                                    className="w-full rounded-xl border pl-11 pr-4 py-3 outline-none focus:border-cyan-500"
                                >
                                    <option value="">Select Subject</option>
                                    <option value="Mathematics">Mathematics</option>
                                    <option value="Physics">Physics</option>
                                    <option value="Other">Other</option>
                                </select>
                            </div>

                        </div>

                        <div className="relative">
                            <MessageSquare className="absolute left-4 top-4 text-slate-400" size={18} />
                            <textarea
                                name="message"
                                value={formData.message}
                                onChange={handleChange}
                                rows="5"
                                placeholder="Write your message..."
                                className="w-full rounded-xl border pl-11 pr-4 py-3 outline-none focus:border-cyan-500 resize-none"
                            />
                        </div>

                        <button type="submit"
                            className="w-full rounded-xl bg-gradient-to-r from-cyan-500 via-sky-500 to-blue-600 py-3 font-semibold text-white transition hover:scale-[1.02]"
                        >
                            Send Enquiry
                        </button>

                    </motion.form>

                </div>

            </div>

        </section>
    );
};

export default Contact;