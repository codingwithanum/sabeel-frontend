import { Star } from "lucide-react";

type TestimonialType = {
  id: number;
  name: string;
  role: string;
  image: string;
  review: string;
};

const testimonials: TestimonialType[] = [
  {
    id: 1,
    name: "Ahmed Khan",
    role: "Quran Hifz Student",
    image:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e",
    review:
      "The teachers are extremely knowledgeable and supportive. My Tajweed improved significantly within just a few months.",
  },
  {
    id: 2,
    name: "Fatima Noor",
    role: "Islamic Studies Student",
    image:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330",
    review:
      "I love the structured lessons and the spiritual environment of the academy. It made learning Islam much easier for me.",
  },
  {
    id: 3,
    name: "Usman Ali",
    role: "Arabic Language Student",
    image:
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d",
    review:
      "The online classes are interactive and professional. I can now understand basic Arabic conversations confidently.",
  },
];

const Testimonial = () => {
  return (
    <section className="relative py-24 overflow-hidden bg-linear-to-b from-green-950 via-green-900 to-green-950">
      {/* Islamic Pattern */}
      <div className="absolute inset-0 opacity-[0.07] pointer-events-none">
        <svg className="w-full h-full">
          <defs>
            <pattern
              id="islamicPattern"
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
          <rect
            width="100%"
            height="100%"
            fill="url(#islamicPattern)"
          />
        </svg>
      </div>

      {/* Glow Orbs */}
      <div className="absolute top-10 left-10 w-72 h-72 bg-[#F4A340]/20 blur-3xl rounded-full" />
      <div className="absolute bottom-10 right-10 w-72 h-72 bg-green-400/10 blur-3xl rounded-full" />

      <div className="relative z-10 mx-auto max-w-7xl px-6">
        {/* Heading */}
        <div className="mx-auto mb-16 max-w-3xl text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white">
            What Our{" "}
            <span className="text-[#F4A340]">
              Students Say
            </span>
          </h2>

          <div className="w-24 h-0.75 bg-[#F4A340] mx-auto mt-4 rounded-full" />

          <p className="mt-6 text-gray-300 text-lg">
            Discover how students around the world are benefiting from our
            Quran, Arabic, and Islamic Studies programs through dedicated
            scholars and engaging online classes.
          </p>
        </div>

        {/* Testimonials */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.id}
              className="group relative overflow-hidden rounded-3xl border border-white/20 bg-white/10 backdrop-blur-xl p-8 shadow-xl transition-all duration-500 hover:-translate-y-2 hover:shadow-[#F4A340]/30"
            >
              {/* Hover Glow */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition duration-500">
                <div className="absolute -inset-10 bg-[#F4A340]/10 blur-3xl" />
              </div>

              {/* Top Shine */}
              <div className="absolute top-0 -left-full h-0.5 w-full bg-linear-to-r from-transparent via-[#F4A340] to-transparent group-hover:left-full transition-all duration-1000" />

              <div className="relative z-10">
                {/* Stars */}
                <div className="mb-5 flex">
                  {[...Array(5)].map((_, index) => (
                    <Star
                      key={index}
                      className="h-5 w-5 fill-[#F4A340] text-[#F4A340]"
                    />
                  ))}
                </div>

                {/* Review */}
                <p className="mb-6 leading-relaxed text-gray-300">
                  “{testimonial.review}”
                </p>

                {/* User */}
                <div className="flex items-center gap-4">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="h-14 w-14 rounded-full border-2 border-[#F4A340]/40 object-cover"
                  />

                  <div>
                    <h4 className="font-semibold text-[#F4A340]">
                      {testimonial.name}
                    </h4>

                    <p className="text-sm text-gray-300">
                      {testimonial.role}
                    </p>
                  </div>
                </div>
              </div>

              {/* Bottom Fade */}
              <div className="absolute inset-0 bg-linear-to-t from-black/20 to-transparent opacity-40" />
            </div>
          ))}
        </div>

        {/* Stats */}
        <div className="mt-20 grid gap-6 rounded-3xl border border-white/20 bg-white/10 backdrop-blur-xl p-10 text-center text-white md:grid-cols-3">
          <div>
            <h3 className="text-4xl font-bold text-[#F4A340]">
              10K+
            </h3>
            <p className="mt-2 text-gray-300">
              Active Students
            </p>
          </div>

          <div>
            <h3 className="text-4xl font-bold text-[#F4A340]">
              50+
            </h3>
            <p className="mt-2 text-gray-300">
              Qualified Scholars
            </p>
          </div>

          <div>
            <h3 className="text-4xl font-bold text-[#F4A340]">
              4.9/5
            </h3>
            <p className="mt-2 text-gray-300">
              Student Satisfaction
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonial;