const About = () => {
  return (
    <section className="min-h-screen py-16 px-6 lg:px-20 bg-linear-to-b from-green-950 via-green-900 to-green-950 relative overflow-hidden">

      {/* background glow */}
      <div className="absolute top-10 left-10 w-72 h-72 bg-[#F4A340]/20 blur-3xl rounded-full"></div>
      <div className="absolute bottom-10 right-10 w-72 h-72 bg-green-400/10 blur-3xl rounded-full"></div>

      <div className="max-w-6xl mx-auto relative z-10">

        {/* Heading */}
        <div className="text-center mb-14">
          <h1 className="text-4xl md:text-5xl font-bold text-white">
            About <span className="text-[#F4A340]">Sabeel Academy</span>
          </h1>

          <div className="w-24 h-0.75 bg-[#F4A340] mx-auto mt-4 rounded-full" />

          <p className="mt-6 text-gray-300 max-w-2xl mx-auto leading-7">
            A modern Islamic learning platform dedicated to teaching Quran,
            Tajweed, Hifz, and Islamic studies with clarity, authenticity, and care.
          </p>
        </div>

        {/* Content Grid */}
        <div className="grid md:grid-cols-2 gap-10 items-center">

          {/* Left Text */}
          <div className="text-gray-300 space-y-5 leading-7">
            <h2 className="text-2xl font-bold text-white">
              Our Mission
            </h2>
            <p>
              At Sabeel Academy, our mission is to make authentic Islamic education
              accessible to everyone around the world. We aim to help students of all
              ages build a strong connection with the Quran and Islamic teachings.
            </p>

            <h2 className="text-2xl font-bold text-white mt-6">
              What We Offer
            </h2>
            <ul className="space-y-2">
              <li>✔ Quran Reading with Tajweed</li>
              <li>✔ Hifz (Memorization) Programs</li>
              <li>✔ Islamic Studies (Fiqh, Hadith, Aqeedah)</li>
              <li>✔ Arabic Language Courses</li>
              <li>✔ Kids Friendly Islamic Learning</li>
            </ul>

            <h2 className="text-2xl font-bold text-white mt-6">
              Why Choose Us
            </h2>
            <p>
              We provide qualified teachers, structured learning paths, and
              flexible online classes so students can learn comfortably from anywhere.
            </p>
          </div>

          {/* Right Card Section */}
          <div className="grid gap-6">

            <div className="bg-white rounded-3xl p-6 shadow-2xl hover:-translate-y-2 transition-all duration-300">
              <h3 className="text-xl font-bold text-green-900 mb-2">
                Qualified Teachers
              </h3>
              <p className="text-gray-600 text-sm">
                Learn from experienced and certified Islamic scholars.
              </p>
            </div>

            <div className="bg-white rounded-3xl p-6 shadow-2xl hover:-translate-y-2 transition-all duration-300">
              <h3 className="text-xl font-bold text-green-900 mb-2">
                Flexible Timings
              </h3>
              <p className="text-gray-600 text-sm">
                Study at your own schedule, from anywhere in the world.
              </p>
            </div>

            <div className="bg-white rounded-3xl p-6 shadow-2xl hover:-translate-y-2 transition-all duration-300">
              <h3 className="text-xl font-bold text-green-900 mb-2">
                Structured Learning
              </h3>
              <p className="text-gray-600 text-sm">
                Step-by-step courses designed for beginners to advanced learners.
              </p>
            </div>

          </div>
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <button className="bg-[#F4A340] text-white px-8 py-4 rounded-full font-semibold hover:bg-green-900 transition-all duration-300">
            Join Sabeel Academy Today
          </button>
        </div>

      </div>
    </section>
  );
};

export default About;
