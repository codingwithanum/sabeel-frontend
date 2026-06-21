import Hero from "../Components/Hero"
import HowItWorks from "../Components/HowItWorks"
import Testimonial from "../Components/Testimonial"
import WhyChooseUs from "../Components/WhyChooseUs"
import Contact from "./Contact"
import Courses from "./Courses"
import Teachers from "./Teachers"


const Home = () => {
  return (
    <div>
      <Hero />
     <WhyChooseUs />
      <Courses />
      <Teachers />
      <HowItWorks/>
      <Testimonial/>
       <Contact />
    </div>
  )
}

export default Home