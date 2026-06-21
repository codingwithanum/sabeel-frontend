import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { Link } from "react-router-dom";

const faqData = [
  {
    question: "How do online Quran classes work?",
    answer:
      "Our online classes are conducted live through Zoom or Google Meet. Students interact directly with qualified teachers in one-on-one or group sessions.",
  },
  {
    question: "Do you offer classes for children?",
    answer:
      "Yes, we offer special Quran, Tajweed, Islamic Studies, and Arabic courses designed specifically for children of different age groups.",
  },
  {
    question: "Can I choose my class timings?",
    answer:
      "Absolutely. We provide flexible scheduling options so students can choose timings that suit their daily routine.",
  },
  {
    question: "Are female teachers available?",
    answer:
      "Yes, qualified female teachers are available for sisters and young children upon request.",
  },
  {
    question: "Do you provide certificates after course completion?",
    answer:
      "Yes, students receive certificates after successfully completing selected courses and assessments.",
  },
  {
    question: "How can I enroll in a course?",
    answer:
      "Simply contact us through our website, WhatsApp, or enrollment form. Our team will guide you through the registration process.",
  },
];

const Faq = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="relative py-20 px-4 bg-linear-to-b from-green-950 via-green-900 to-green-950 overflow-hidden">

      {/* Background Glow */}
      <div className="absolute top-10 left-10 w-72 h-72 bg-[#F4A340]/20 blur-3xl rounded-full"></div>
      <div className="absolute bottom-10 right-10 w-72 h-72 bg-green-400/10 blur-3xl rounded-full"></div>

      <div className="max-w-4xl mx-auto relative z-10">

        {/* Heading */}
        <div className="text-center mb-14">
          <h1 className="text-4xl md:text-5xl font-bold text-white">
            Frequently Asked{" "}
            <span className="text-[#F4A340]">Questions</span>
          </h1>

          <div className="w-24 h-1 bg-[#F4A340] mx-auto mt-4 rounded-full"></div>

          <p className="mt-6 text-gray-300 max-w-2xl mx-auto leading-7">
            Find answers to the most common questions about our online Quran,
            Tajweed, Arabic Language, Islamic Studies, and Hifz programs.
          </p>
        </div>

        {/* FAQ Items */}
        <div className="space-y-5">
          {faqData.map((faq, index) => (
            <div
              key={index}
              className="bg-white rounded-3xl overflow-hidden shadow-xl"
            >
              <button
                onClick={() =>
                  setOpenIndex(openIndex === index ? null : index)
                }
                className="w-full flex items-center justify-between p-6 text-left"
              >
                <h3 className="text-lg font-semibold text-green-900 pr-4">
                  {faq.question}
                </h3>

                <ChevronDown
                  className={`text-[#F4A340] transition-transform duration-300 ${
                    openIndex === index ? "rotate-180" : ""
                  }`}
                  size={24}
                />
              </button>

              <div
                className={`grid transition-all duration-300 ease-in-out ${
                  openIndex === index ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                }`}
              >
                <div className="overflow-hidden">
                  <div className="px-6 pb-6 text-gray-600 leading-7">
                    {faq.answer}
                  </div>
                </div>
              </div>

              {openIndex === index && (
                <div className="h-1 bg-[#F4A340]"></div>
              )}
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="mt-16 text-center">
          <div className="bg-white/10 backdrop-blur-md border border-white/10 rounded-3xl p-8">

            <h3 className="text-2xl font-bold text-white mb-3">
              Still Have Questions?
            </h3>

            <p className="text-gray-300 mb-6">
              Our support team is ready to help you choose the right course for
              yourself or your children.
            </p>

            <Link
              to="/contact-us"
              className="inline-block bg-[#F4A340] text-white px-8 py-3 rounded-full font-semibold hover:bg-white hover:text-green-900 transition-all duration-300"
            >
              Contact Us
            </Link>

          </div>
        </div>

      </div>
    </section>
  );
};

export default Faq;