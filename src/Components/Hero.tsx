import hero from "../assets/images/hero.png";
import { Link } from "react-router-dom";

const Hero = () => {
  return (
    <section
      className="relative w-full min-h-[80vh] md:min-h-[90vh] overflow-hidden"
      aria-label="Online Islamic Courses"
    >
      {/* Background Image */}
      <img
        src={hero}
        alt="Online Islamic Courses"
        loading="eager"
        className="
          absolute inset-0
          w-full h-full
          object-cover
          object-center
          md:scale-105
        "
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-linear-to-r from-[#0B2E1E]/75 via-black/40 to-transparent" />

      {/* Warm Accent Glow */}
      <div className="absolute inset-0 bg-linear-to-t from-[#F4A340]/10 via-transparent to-transparent" />

      {/* Content */}
      <div className="relative z-10 flex items-center min-h-[80vh] md:min-h-[90vh]">
        <div className="w-full max-w-2xl px-5 sm:px-8 md:px-16 text-white py-12 md:py-0">
          
          {/* Badge */}
          <div className="inline-block mb-5 px-4 py-1 border border-[#E7E1B1] text-[#E7E1B1] text-xs md:text-sm rounded-full tracking-wide bg-black/10 backdrop-blur-sm">
            Trusted by Students Worldwide
          </div>

          {/* Heading */}
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-5xl font-bold leading-tight mb-5">
            Learn Islam Online with{" "}
            <span className="text-[#E7E1B1]">
              Trusted Scholars
            </span>
            <br />
            <span className="text-[#F4A340]">
              Anytime, Anywhere
            </span>
          </h1>
          <div className="w-64 h-1 bg-linear-to-r from-transparent via-[#F4A340] to-transparent mx-auto mt-4 mb-4 rounded-full" />

          {/* Description */}
          <p className="text-sm sm:text-base md:text-lg text-gray-200 mb-8 leading-relaxed max-w-xl">
            Join live and self-paced Islamic courses covering Quran,
            Hadith, Fiqh, Aqeedah, and Islamic studies. Learn with
            authenticity, clarity, and guidance from trusted scholars.
          </p>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 w-full sm:w-auto">
            
            {/* Explore Courses */}
            <div className="relative inline-block group w-full sm:w-auto">
              <div className="absolute inset-0 translate-x-1 translate-y-1 bg-[#F4A340] rounded-lg opacity-0 group-hover:opacity-100 transition-opacity"></div>

               <Link to="/all-courses">
              <button className="relative w-full sm:w-auto bg-[#F4A340] hover:bg-[#E7E1B1] text-[#0B2E1E] px-6 py-3 rounded-lg border-2 border-dashed border-[#E7E1B1] transition-transform duration-300 hover:-translate-y-2 hover:translate-x-4">
                Explore Courses
              </button>
              </Link>
            </div>

            {/* Join Now */}
            <div className="relative inline-block group w-full sm:w-auto">
              <div className="absolute inset-0 translate-x-1 translate-y-1 bg-[#F4A340] rounded-lg opacity-0 group-hover:opacity-100 transition-opacity"></div>

              <button className="relative w-full sm:w-auto bg-[#F4A340] hover:bg-[#E7E1B1] text-[#0B2E1E] px-6 py-3 rounded-lg border-2 border-dashed border-[#E7E1B1] transition-transform duration-300 hover:-translate-y-2 hover:translate-x-4">
                Join Now
              </button>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
// import hero from "../assets/images/hero.png";

// const Hero = () => {
//   return (
//     <section
//       className="relative w-full min-h-[75vh] lg:min-h-[80vh] overflow-hidden"
//       aria-label="Learn Quran Online"
//     >
//       {/* Background Image */}
//       <img
//         src={hero}
//         alt="Students learning Quran online with qualified Islamic teachers"
//         className="absolute inset-0 w-full h-full object-cover"
//         loading="eager"
//       />

//       {/* Overlay */}
//       <div className="absolute inset-0 bg-linear-to-r from-[#0B2E1E]/60 via-[#0B2E1E]/35 to-transparent" />

//       {/* Decorative Pattern Overlay */}
//       <div className="absolute inset-0 bg-[radial-gradient(circle_at_left,rgba(244,163,64,0.08),transparent_45%)]" />

//       {/* Content */}
//       <div className="relative z-10 flex items-center min-h-[75vh] lg:min-h-[80vh]">
//         <div className="px-6 md:px-12 lg:px-20 w-full">
//           <div className="flex items-start gap-6 max-w-2xl">
//             {/* Gold Accent Line */}
//             <div className="hidden md:block w-1 h-56 rounded-full bg-[#F4A340] mt-2" />

//             <div>
//               {/* Badge */}
//               <div className="inline-block mb-5 px-4 py-2 border border-[#E7E1B1] text-[#E7E1B1] text-xs md:text-sm rounded-full backdrop-blur-sm">
//                 Trusted by Students Worldwide
//               </div>

//               {/* Heading */}
//               <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.1] text-white mb-5">
//                 Learn Quran &
//                 <span className="block text-[#E7E1B1]">
//                   Islamic Studies
//                 </span>
//                 <span className="block text-[#F4A340]">
//                   Online
//                 </span>
//               </h1>

//               {/* Description */}
//               <p className="text-base md:text-lg text-gray-100 leading-relaxed max-w-xl mb-8">
//                 Join live and self-paced Quran, Tajweed, Arabic, Hadith,
//                 Fiqh, and Islamic Studies classes taught by qualified
//                 scholars. Learn from anywhere in the world at your own pace.
//               </p>

//               {/* Buttons - YOUR ORIGINAL STYLE */}
//               <div className="flex flex-col sm:flex-row gap-x-6 gap-y-4">
//                 {/* Explore Courses */}
//                 <div className="relative inline-block group">
//                   <div className="absolute inset-0 translate-x-1 translate-y-1 bg-[#F4A340] rounded-lg opacity-0 group-hover:opacity-100 transition-opacity"></div>

//                   <button className="relative bg-[#F4A340] hover:bg-[#E7E1B1] text-[#0B2E1E] px-6 py-3 rounded-lg border-2 border-dashed border-[#E7E1B1] transition-transform duration-300 hover:-translate-y-2 hover:translate-x-4">
//                     Explore Courses
//                   </button>
//                 </div>

//                 {/* Join Now */}
//                 <div className="relative inline-block group">
//                   <div className="absolute inset-0 translate-x-1 translate-y-1 bg-[#F4A340] rounded-lg opacity-0 group-hover:opacity-100 transition-opacity"></div>

//                   <button className="relative bg-[#F4A340] hover:bg-[#E7E1B1] text-[#0B2E1E] px-6 py-3 rounded-lg border-2 border-dashed border-[#E7E1B1] transition-transform duration-300 hover:-translate-y-2 hover:translate-x-4">
//                     Join Now
//                   </button>
//                 </div>
//               </div>

//               {/* Small Feature Tags */}
//               <div className="flex flex-wrap gap-3 mt-10">
//                 <span className="px-3 py-1 rounded-full bg-white/10 text-white text-sm backdrop-blur-sm">
//                   📖 Quran
//                 </span>

//                 <span className="px-3 py-1 rounded-full bg-white/10 text-white text-sm backdrop-blur-sm">
//                   🎓 Tajweed
//                 </span>

//                 <span className="px-3 py-1 rounded-full bg-white/10 text-white text-sm backdrop-blur-sm">
//                   🌍 Worldwide
//                 </span>

//                 <span className="px-3 py-1 rounded-full bg-white/10 text-white text-sm backdrop-blur-sm">
//                   💻 Online Classes
//                 </span>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default Hero;