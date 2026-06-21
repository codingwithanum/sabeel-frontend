import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";
import { Outlet } from "react-router-dom";

const root = () => {
  return (
    <div className="overflow-x-hidden">
      <Navbar />
      <Outlet/>
      <Footer />

    </div>
  )
}

export default root