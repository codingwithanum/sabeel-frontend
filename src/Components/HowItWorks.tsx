const steps = [
  {
    number: "01",
    title: "Sign Up",
    description: "Create your account in just a few simple steps.",
    icon: "📝",
  },
  {
    number: "02",
    title: "Select Course",
    description: "Choose the Islamic course that matches your goals.",
    icon: "📚",
  },
  {
    number: "03",
    title: "Start Learning",
    description: "Attend live classes and access recorded lessons anytime.",
    icon: "💻",
  },
  {
    number: "04",
    title: "Get Certificate",
    description: "Receive your certificate after completing the course.",
    icon: "🎓",
  },
];

const HowItWorks = () => {
  return (
    <section className="bg-[#f8faf7] py-20 px-12 lg:px-6">
      <div className="max-w-7xl mx-auto">

        {/* Heading */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <h2 className="text-4xl md:text-5xl font-bold text-green-800">
            How <span className="text-[#F4A340]">It Works</span>
          </h2>

          <div className="w-24 h-0.75 bg-[#F4A340] mx-auto mt-4 rounded-full" />

          <p className="mt-6 text-gray-600 leading-7">
            Start your Islamic learning journey in four simple steps designed to guide you from signup to certification.
          </p>
        </div>

        {/* Cards */}
        <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-12">
          {steps.map((step, index) => (
            <div key={index} className="relative pt-10">

              {/* Number */}
              <h1 className="absolute -top-10 left-1/2 -translate-x-1/2 text-[70px] font-bold text-green-900/95">
                {step.number}
              </h1>

              {/* Shadow Card */}
              <div className="absolute -bottom-8 left-3 w-full h-70 bg-green-900/95 rounded-xl opacity-80" 
              />

              {/* Left Accent */}
              <div className="absolute -left-4 top-20 -bottom-8 w-40 bg-[#F4A340] rounded-l-lg" />

              {/* Bottom Accent */}
              <div
                className="absolute -bottom-8 left-0 w-50 h-10 bg-[#F4A340] opacity-90"
                style={{
                  clipPath: "polygon(0 0,100% 0,75% 100%,0% 100%)",
                }}
              />

              {/* Main Card */}
              <div className="relative z-10 bg-white border border-[#E7E1B1]/50 rounded-xl shadow-xl min-h-70">
                <div className="flex flex-col items-center text-center px-8 py-10">

                  <div className="text-5xl">{step.icon}</div>

                  <h3 className="mt-6 text-2xl font-bold text-green-900/95">
                    {step.title}
                  </h3>

                  <p className="mt-4 text-green-900/70 leading-relaxed">
                    {step.description}
                  </p>

                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default HowItWorks;