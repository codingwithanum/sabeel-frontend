import logo1 from "../assets/images/logo1.png";
import { Link } from "react-router-dom";
import {
   Mail,
  Phone,
  MapPin,
} from "lucide-react";
import { FaFacebook } from "react-icons/fa";
import { FaInstagramSquare } from "react-icons/fa";
import { FaYoutube } from "react-icons/fa";
import { FaTwitter } from "react-icons/fa";


const Footer = () => {
  return (
    <footer className="bg-emerald-900 text-white">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 py-6 md:grid-cols-2 lg:grid-cols-4">
        
        {/* Logo & About */}
        <div>
          <img
            src={logo1}
            alt="Islamic Academy Logo"
            className="mb-6 w-35"
          />

          <p className="leading-relaxed text-gray-200">
            Learn Quran, Arabic, and Islamic studies with qualified scholars
            through interactive online classes from anywhere in the world.
          </p>

          {/* Social Icons */}
          <div className="mt-6 flex items-center gap-4">
            <a
              href="#"
              className="rounded-full bg-white/10 p-3 transition hover:bg-orange hover:text-white"
            >
              <FaFacebook size={20} />
            </a>

            <a
              href="#"
              className="rounded-full bg-white/10 p-3 transition hover:bg-orange hover:text-white"
            >
              <FaInstagramSquare size={20} />
            </a>

            <a
              href="#"
              className="rounded-full bg-white/10 p-3 transition hover:bg-orange hover:text-white"
            >
              <FaTwitter size={20} />
            </a>

            <a
              href="#"
              className="rounded-full bg-white/10 p-3 transition hover:bg-orange hover:text-white"
            >
              <FaYoutube size={20} />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h2 className="mb-6 text-2xl font-bold">Quick Links</h2>

          <ul className="space-y-4">
            <li>
              <Link
                to="/"
                className="transition hover:text-orange"
              >
                Home
              </Link>
            </li>

            <li>
              <Link
                to="/about-us"
                className="transition hover:text-orange"
              >
                About Us
              </Link>
            </li>

            <li>
              <Link
                to="/courses"
                className="transition hover:text-orange"
              >
                Courses
              </Link>
            </li>

            <li>
              <Link
                to="/contact-us"
                className="transition hover:text-orange"
              >
                Contact Us
              </Link>
            </li>
          </ul>
        </div>

        {/* Courses */}
        <div>
          <h2 className="mb-6 text-2xl font-bold">Popular Courses</h2>

          <ul className="space-y-4 text-gray-200">
            <li className="transition hover:text-orange hover:cursor-pointer">
              Quran Memorization
            </li>

            <li className="transition hover:text-orange hover:cursor-pointer">
              Tajweed Course
            </li>

            <li className="transition hover:text-orange hover:cursor-pointer">
              Arabic Language
            </li>

            <li className="transition hover:text-orange hover:cursor-pointer">
              Islamic Studies
            </li>

            <li className="transition hover:text-orange hover:cursor-pointer">
              Tafseer-ul-Quran
            </li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h2 className="mb-6 text-2xl font-bold">Contact Info</h2>

          <div className="space-y-5">
            <div className="flex items-start gap-3">
              <MapPin className="mt-1 text-orange" size={20} />
              <p className="text-gray-200">
                Islamabad, Pakistan
              </p>
            </div>

            <div className="flex items-center gap-3">
              <Phone className="text-orange" size={20} />
              <p className="text-gray-200">+92 300 1234567</p>
            </div>

            <div className="flex items-center gap-3">
              <Mail className="text-orange" size={20} />
              <p className="text-gray-200">
                info@islamicacademy.com
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10 py-6 text-center text-sm text-gray-300">
        © 2026 Sabeel Islamic Academy. All Rights Reserved.
      </div>
    </footer>
  );
};

export default Footer;