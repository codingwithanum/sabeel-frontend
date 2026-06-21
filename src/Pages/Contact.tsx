

import { MapPin, Phone, Mail, Clock3, Send } from "lucide-react";

const contactInfo = [
  {
    icon: MapPin,
    title: "Address",
    text: "Sabeel Academy, Islamabad, Pakistan",
  },
  {
    icon: Phone,
    title: "Phone",
    text: "+92 300 1234567",
  },
  {
    icon: Mail,
    title: "Email",
    text: "info@sabeelacademy.com",
  },
  {
    icon: Clock3,
    title: "Working Hours",
    text: "Mon - Sat | 9:00 AM - 8:00 PM",
  },
];

const Contact = () => {
  return (
    <section
      className="relative overflow-hidden bg-linear-to-b from-green-950 via-green-900 to-green-950 py-20 px-6"
      id="contact"
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-[0.06] pointer-events-none">
        <svg className="w-full h-full">
          <defs>
            <pattern
              id="contactPattern"
              width="80"
              height="80"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M40 0 L49 31 L80 40 L49 49 L40 80 L31 49 L0 40 L31 31 Z"
                fill="none"
                stroke="#F4A340"
                strokeWidth="0.6"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#contactPattern)" />
        </svg>
      </div>

      {/* Glow Effects */}
      <div className="absolute top-10 left-10 w-72 h-72 bg-[#F4A340]/20 blur-3xl rounded-full" />
      <div className="absolute bottom-10 right-10 w-72 h-72 bg-green-400/10 blur-3xl rounded-full" />

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Heading */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-2 rounded-full border border-[#F4A340]/30 bg-[#F4A340]/10 text-[#F4A340] text-sm font-medium">
            Contact Us
          </span>

          <h2 className="mt-5 text-4xl md:text-5xl lg:text-6xl font-bold text-white">
            Get In <span className="text-[#F4A340]">Touch</span>
          </h2>
          <div className="w-28 h-1 bg-[#F4A340] mx-auto mt-4 rounded-full" />

          <p className="mt-6 text-gray-300 text-lg max-w-2xl mx-auto leading-relaxed">
            Have questions about our Quran, Arabic, or Islamic Studies courses?
            We're here to guide you every step of the way and help you begin
            your learning journey.
          </p>

          
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
          {/* Left Side */}
          <div className="flex flex-col h-full">
            <div className="space-y-5">
              {contactInfo.map((item, index) => {
                const Icon = item.icon;

                return (
                  <div
                    key={index}
                    className="group relative overflow-hidden bg-white/95 backdrop-blur-xl rounded-3xl p-6 border border-white/50 shadow-xl transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl"
                  >
                    <div className="absolute inset-0 bg-linear-to-r from-[#F4A340]/0 via-[#F4A340]/5 to-[#F4A340]/0 opacity-0 group-hover:opacity-100 transition duration-300" />

                    <div className="relative flex items-start gap-4">
                      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#F4A340]/10 border border-[#F4A340]/20">
                        <Icon className="w-6 h-6 text-[#F4A340]" />
                      </div>

                      <div>
                        <h3 className="text-lg font-semibold text-green-950 group-hover:text-[#F4A340] transition-colors">
                          {item.title}
                        </h3>

                        <p className="text-gray-600 mt-1">
                          {item.text}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Why Contact Us */}
            <div className="mt-5 flex-1 bg-white/10 backdrop-blur-xl border border-white/10 rounded-3xl p-6">
              <h3 className="text-xl font-semibold text-white mb-3">
                Why Contact Us?
              </h3>

              <p className="text-gray-300 leading-relaxed">
                Our dedicated team is available to answer your questions about
                Quran classes, Tajweed, Arabic language learning, and Islamic
                Studies. We are committed to helping students of all ages start
                their educational journey with confidence.
              </p>
            </div>
          </div>

          {/* Right Side */}
          <div className="relative rounded-[30px] p-px bg-linear-to-r from-[#F4A340]/70 via-[#F4A340] to-[#F4A340]/70">
            <div className="bg-white/95 backdrop-blur-xl rounded-[30px] p-8 md:p-10 shadow-2xl h-full">
              <div className="inline-flex items-center gap-2 rounded-full bg-green-100 px-4 py-2 text-sm font-medium text-green-900 mb-5">
                ✓ We usually reply within 24 hours
              </div>

              <h3 className="text-3xl font-bold text-green-950">
                Send a Message
              </h3>

              <p className="text-gray-600 mt-2">
                Fill out the form below and our team will get back to you soon.
              </p>

              <form className="space-y-5 mt-8">
                <input
                  type="text"
                  placeholder="Full Name"
                  className="w-full rounded-2xl border border-gray-200 bg-gray-50 px-5 py-4 text-gray-800 outline-none transition-all duration-300 focus:border-[#F4A340] focus:ring-4 focus:ring-[#F4A340]/20"
                />

                <input
                  type="email"
                  placeholder="Email Address"
                  className="w-full rounded-2xl border border-gray-200 bg-gray-50 px-5 py-4 text-gray-800 outline-none transition-all duration-300 focus:border-[#F4A340] focus:ring-4 focus:ring-[#F4A340]/20"
                />

                <input
                  type="tel"
                  placeholder="Phone Number"
                  className="w-full rounded-2xl border border-gray-200 bg-gray-50 px-5 py-4 text-gray-800 outline-none transition-all duration-300 focus:border-[#F4A340] focus:ring-4 focus:ring-[#F4A340]/20"
                />

                <textarea
                  rows={4}
                  placeholder="Write your message..."
                  className="w-full rounded-2xl border border-gray-200 bg-gray-50 px-5 py-4 text-gray-800 outline-none resize-none transition-all duration-300 focus:border-[#F4A340] focus:ring-4 focus:ring-[#F4A340]/20"
                />

                <button
                  type="submit"
                  className="group w-full rounded-2xl bg-[#F4A340] py-4 font-semibold text-green-950 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_15px_35px_rgba(244,163,64,0.45)]"
                >
                  <span className="flex items-center justify-center gap-2">
                    Send Message
                    <Send className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </span>
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;