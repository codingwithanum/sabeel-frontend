
import { motion } from "motion/react";

const cards = [
  {
    title: "Qualified Scholars",
    description: "Learn from experienced and trusted Islamic teachers.",
    icon: "📖",
  },
  {
    title: "Flexible Classes",
    description: "Attend online classes anytime from anywhere.",
    icon: "💻",
  },
  {
    title: "Certificates",
    description: "Receive certificates after completing courses.",
    icon: "🎓",
  },
  {
    title: "Live & Recorded",
    description: "Access both live sessions and recorded lessons.",
    icon: "🎥",
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay },
  }),
};

const cardAnimation = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: i * 0.12 },
  }),
};

export default function WhyChooseUs() {
  return (
    <section className="relative py-24 px-6 bg-linear-to-b from-green-950 via-green-900 to-green-950 overflow-hidden">

      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-[0.07] pointer-events-none">
        <svg className="w-full h-full">
          <defs>
            <pattern id="islamicPattern" width="80" height="80" patternUnits="userSpaceOnUse">
              <path
                d="M40 0 L49 31 L80 40 L49 49 L40 80 L31 49 L0 40 L31 31 Z"
                fill="none"
                stroke="#F4A340"
                strokeWidth="0.6"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#islamicPattern)" />
        </svg>
      </div>

      {/* Glow */}
      <div className="absolute top-10 left-10 w-72 h-72 bg-[#F4A340]/20 blur-3xl rounded-full" />
      <div className="absolute bottom-10 right-10 w-72 h-72 bg-green-400/10 blur-3xl rounded-full" />

      <div className="max-w-6xl mx-auto text-center relative z-10">

        <motion.h2
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          custom={0}
          className="text-4xl md:text-5xl font-bold text-white"
        >
          Why Learn <span className="text-[#F4A340]">With Us</span>
        </motion.h2>

        <div className="w-24 h-0.5 bg-[#F4A340] mx-auto mt-4 rounded-full" />

        <motion.p
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          custom={0.1}
          className="mt-6 text-gray-300 max-w-2xl mx-auto"
        >
          We provide authentic Islamic education in a simple, flexible, and student-friendly environment.
        </motion.p>

        <div className="grid gap-6 mt-16 sm:grid-cols-2 lg:grid-cols-4">
          {cards.map((card, i) => (
            <motion.div
              key={card.title}
              variants={cardAnimation}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              custom={i}
              whileHover={{ y: -10, scale: 1.04 }}
              className="relative group rounded-3xl overflow-hidden backdrop-blur-xl bg-white/10 border border-white/20 shadow-xl hover:shadow-[#F4A340]/30 transition-all duration-500 p-6"
            >
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition duration-500">
                <div className="absolute -inset-10 bg-[#F4A340]/10 blur-3xl" />
              </div>

              <div className="absolute top-0 -left-full h-0.5 w-full bg-linear-to-r from-transparent via-[#F4A340] to-transparent group-hover:left-full transition-all duration-1000" />

              <div className="relative z-10 text-white">
                <motion.div
                  whileHover={{ rotate: 10, scale: 1.2 }}
                  className="text-5xl mb-5"
                >
                  {card.icon}
                </motion.div>

                <h3 className="text-xl font-semibold mb-3 text-[#F4A340]">
                  {card.title}
                </h3>

                <p className="text-gray-300 text-sm leading-6">
                  {card.description}
                </p>
              </div>

              <div className="absolute inset-0 bg-linear-to-t from-black/30 to-transparent opacity-40" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}