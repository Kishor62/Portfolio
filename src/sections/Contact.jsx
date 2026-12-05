import { useState } from "react";
import { motion } from "framer-motion";
import {
  Mail,
  Send,
  Loader2,
  CheckCircle,
  AlertCircle,
  Github,
  Linkedin,
} from "lucide-react";
import SectionHeading from "../components/SectionHeading";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle");

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setErrors((prev) => ({
      ...prev,
      [name]: "",
    }));
  };

  // Validate form
  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = "Please enter your name";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Please enter your email";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Please enter a valid email";
    }

    if (!formData.subject.trim()) {
      newErrors.subject = "Please enter a subject";
    }

    if (!formData.message.trim()) {
      newErrors.message = "Please enter your message";
    } else if (formData.message.trim().length < 10) {
      newErrors.message = "Message must be at least 10 characters";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setStatus("loading");

    try {
      // Open email application with form details
      const recipient = "your-email@example.com";

      const subject = encodeURIComponent(formData.subject);

      const body = encodeURIComponent(
        `Name: ${formData.name}\n` +
          `Email: ${formData.email}\n\n` +
          `Message:\n${formData.message}`,
      );

      window.location.href = `mailto:${recipient}?subject=${subject}&body=${body}`;

      setStatus("success");

      setFormData({
        name: "",
        email: "",
        subject: "",
        message: "",
      });
    } catch (error) {
      console.error("Contact form error:", error);
      setStatus("error");
    }
  };

  const inputClass = (error) =>
    `w-full px-4 py-3.5 rounded-xl
    bg-[#111827]/80 border text-sm text-white
    placeholder:text-slate-500
    outline-none transition-all duration-300
    focus:bg-cyan-400/[0.04]
    focus:ring-4 ${
      error
        ? "border-red-500/50 focus:border-red-400/60 focus:ring-red-500/10"
        : "border-cyan-400/15 focus:border-cyan-400/60 focus:ring-cyan-400/10"
    }`;

  return (
    <section id="contact" className="section-padding relative">
      <div className="container-custom">
        <SectionHeading title="Get In Touch" subtitle="Contact Me" />

        <div className="grid lg:grid-cols-5 gap-8 lg:gap-12 max-w-6xl mx-auto">
          {/* Left contact information */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-2 space-y-6"
          >
            <div>
              <h3 className="text-2xl sm:text-3xl font-bold text-white mb-4">
                Let&apos;s work together
              </h3>

              <p className="text-slate-400 leading-relaxed">
                Have a project idea, internship opportunity, or just want to
                connect? Feel free to send me a message. I&apos;d love to hear
                from you.
              </p>
            </div>

            {/* Email card */}
            <div
              className="flex items-center gap-4 p-4 rounded-2xl
              border border-cyan-400/15 bg-[#0b1120]/70
              backdrop-blur-xl"
            >
              <div
                className="w-12 h-12 rounded-xl
                bg-cyan-400/10 border border-cyan-400/20
                flex items-center justify-center"
              >
                <Mail className="w-5 h-5 text-cyan-400" />
              </div>

              <div className="min-w-0">
                <p className="text-xs text-slate-500 mb-1">Email Me</p>

                <a
                  href="mailto:kumarsharmakishor948@gmail.com"
                  className="text-sm text-white hover:text-cyan-400
                    transition-colors break-all"
                >
                  kumarsharmakishor948@gmail.com
                </a>
              </div>
            </div>

            {/* Social links */}
            <div>
              <p className="text-sm font-medium text-slate-400 mb-3">
                Connect with me
              </p>

              <div className="flex gap-3">
                <a
                  href="https://github.com/Kishor62"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub"
                  className="w-11 h-11 rounded-xl
                    border border-white/10 bg-white/[0.03]
                    flex items-center justify-center
                    text-slate-400 hover:text-cyan-400
                    hover:border-cyan-400/30
                    hover:bg-cyan-400/5
                    transition-all duration-300"
                >
                  <Github className="w-5 h-5" />
                </a>

                <a
                  href="https://www.linkedin.com/in/kishor-kumar-6a95792a7"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn"
                  className="w-11 h-11 rounded-xl
                    border border-white/10 bg-white/[0.03]
                    flex items-center justify-center
                    text-slate-400 hover:text-cyan-400
                    hover:border-cyan-400/30
                    hover:bg-cyan-400/5
                    transition-all duration-300"
                >
                  <Linkedin className="w-5 h-5" />
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right contact form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-3"
          >
            <form
              onSubmit={handleSubmit}
              noValidate
              className="relative overflow-hidden rounded-3xl
                border border-cyan-400/20
                bg-[#0b1120]/90 backdrop-blur-xl
                p-5 sm:p-6 md:p-8
                space-y-6
                shadow-[0_0_40px_rgba(34,211,238,0.08)]"
            >
              {/* Background glow */}
              <div
                className="absolute -top-32 -right-32
                w-72 h-72 rounded-full
                bg-cyan-500/10 blur-[100px]
                pointer-events-none"
              />

              <div
                className="absolute -bottom-32 -left-32
                w-72 h-72 rounded-full
                bg-violet-500/10 blur-[100px]
                pointer-events-none"
              />

              {/* Form heading */}
              <div className="relative flex items-center gap-3">
                <div
                  className="w-11 h-11 rounded-xl
                  bg-cyan-400/10 border border-cyan-400/20
                  flex items-center justify-center"
                >
                  <Mail className="w-5 h-5 text-cyan-400" />
                </div>

                <div>
                  <h3 className="text-xl sm:text-2xl font-bold text-white">
                    Send Me a Message
                  </h3>

                  <p className="text-xs sm:text-sm text-slate-500 mt-1">
                    Let&apos;s discuss your next project
                  </p>
                </div>
              </div>

              {/* Name and Email */}
              <div className="relative grid sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="name"
                    className="block text-sm font-medium
                      text-slate-300 mb-2"
                  >
                    Your Name
                  </label>

                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className={inputClass(errors.name)}
                    placeholder="Enter your name"
                  />

                  {errors.name && (
                    <p className="mt-2 text-xs text-red-400">{errors.name}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-medium
                      text-slate-300 mb-2"
                  >
                    Email Address
                  </label>

                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className={inputClass(errors.email)}
                    placeholder="you@example.com"
                  />

                  {errors.email && (
                    <p className="mt-2 text-xs text-red-400">{errors.email}</p>
                  )}
                </div>
              </div>

              {/* Subject */}
              <div className="relative">
                <label
                  htmlFor="subject"
                  className="block text-sm font-medium
                    text-slate-300 mb-2"
                >
                  Subject
                </label>

                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  className={inputClass(errors.subject)}
                  placeholder="What would you like to discuss?"
                />

                {errors.subject && (
                  <p className="mt-2 text-xs text-red-400">{errors.subject}</p>
                )}
              </div>

              {/* Message */}
              <div className="relative">
                <label
                  htmlFor="message"
                  className="block text-sm font-medium
                    text-slate-300 mb-2"
                >
                  Your Message
                </label>

                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  value={formData.message}
                  onChange={handleChange}
                  className={`${inputClass(errors.message)} resize-none`}
                  placeholder="Tell me about your project or idea..."
                />

                {errors.message && (
                  <p className="mt-2 text-xs text-red-400">{errors.message}</p>
                )}
              </div>

              {/* Submit button */}
              <div className="relative">
                <button
                  type="submit"
                  disabled={status === "loading"}
                  className="group w-full sm:w-auto
                    inline-flex items-center justify-center
                    gap-3 px-7 py-3.5 rounded-xl
                    font-semibold text-sm text-slate-950
                    bg-gradient-to-r from-cyan-400 to-blue-500
                    hover:from-cyan-300 hover:to-blue-400
                    shadow-lg shadow-cyan-500/20
                    hover:shadow-cyan-500/40
                    hover:-translate-y-0.5
                    transition-all duration-300
                    disabled:opacity-60
                    disabled:cursor-not-allowed"
                >
                  {status === "loading" ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send
                        className="w-4 h-4
                        transition-transform group-hover:translate-x-1"
                      />
                      Send Message
                    </>
                  )}
                </button>
              </div>

              {/* Success message */}
              {status === "success" && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="relative flex items-center gap-3
                    rounded-xl border border-emerald-400/20
                    bg-emerald-400/[0.06] p-4
                    text-sm text-emerald-300"
                >
                  <CheckCircle className="w-5 h-5 shrink-0" />

                  <span>
                    Email application opened. Please send the message from your
                    email app.
                  </span>
                </motion.div>
              )}

              {/* Error message */}
              {status === "error" && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="relative flex items-start gap-3
                    rounded-xl border border-amber-400/20
                    bg-amber-400/[0.06] p-4
                    text-sm text-amber-300"
                >
                  <AlertCircle className="w-5 h-5 mt-0.5 shrink-0" />

                  <span>
                    Something went wrong. Please try contacting me directly by
                    email.
                  </span>
                </motion.div>
              )}
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
