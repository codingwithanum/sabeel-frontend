import { useState } from "react";
import logo1 from "../assets/images/logo1.png";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Search, Menu, X } from "lucide-react";
import { useAuth } from "../context/AuthContext";

const Navbar = () => {
  const [mobileMenu, setMobileMenu] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const { user, logout } = useAuth();

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about-us" },
    { name: "Courses", path: "/courses" },
    { name: "Teachers", path: "/teachers" },
    { name: "FAQ", path: "/faq" },
    { name: "Contact", path: "/contact-us" },
  ];

  return (
    <header className="sticky top-0 z-50 w-full backdrop-blur-lg bg-green-900/95 border-b border-orange-500/30 shadow-lg shadow-orange-500/10">
      <div className="max-w-7xl mx-auto px-5 lg:px-2">
        <div className="flex items-center justify-between h-20">

          {/* Logo */}
          <Link to="/" className="flex items-center gap-3">
            <img
              src={logo1}
              alt="Quran Academy Logo"
              className="h-14 w-auto object-contain"
            />

            <div className="hidden sm:block">
              <h1 className="text-white font-bold text-xl leading-tight">
                Quran Academy
              </h1>
              <p className="text-orange-300 text-xs">
                Learn Quran Online
              </p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((item) => {
              const isActive = location.pathname === item.path;

              return (
                <Link
                  key={item.name}
                  to={item.path}
                  className={`relative text-lg font-medium transition-all duration-300 ${
                    isActive
                      ? "text-orange-400"
                      : "text-white hover:text-orange-400"
                  }`}
                >
                  {item.name}

                  <span
                    className={`absolute left-0 -bottom-2 h-0.5 bg-orange-400 transition-all duration-300 ${
                      isActive ? "w-full" : "w-0 hover:w-full"
                    }`}
                  />
                </Link>
              );
            })}
          </nav>

          {/* Right Section */}
          <div className="flex items-center gap-3">

            {/* Search */}
            <button
              aria-label="Search"
              className="hidden md:flex items-center justify-center h-11 w-11 rounded-full bg-white/10 hover:bg-white/20 text-white transition-all duration-300 hover:scale-105"
            >
              <Search size={20} />
            </button>

            {/* AUTH SECTION */}
            <div className="hidden md:flex items-center gap-3">

              {/* IF USER LOGGED IN */}
              {user ? (
                <>
                  <span className="text-white text-sm font-medium">
                    {user.name}
                  </span>

                  {user.role === "admin" && (
                    <Link to="/admin">
                      <button className="text-orange-400 font-medium">
                        Admin
                      </button>
                    </Link>
                  )}

                  <button
                    onClick={() => {
                      logout();
                      navigate("/login");
                    }}
                    className="text-white hover:text-orange-400 font-medium transition"
                  >
                    Logout
                  </button>
                </>
              ) : (
                <>
                  <Link to="/login">
                    <button className="text-white text-lg hover:text-orange-400 font-medium transition-colors duration-300">
                      Login
                    </button>
                  </Link>

                  <Link to="/register">
                    <button className="bg-orange-500 hover:bg-orange-600 text-white text-lg px-6 py-2.5 rounded-full font-medium transition-all duration-300 shadow-lg shadow-orange-500/30 hover:-translate-y-0.5">
                      Register
                    </button>
                  </Link>
                </>
              )}

            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenu(!mobileMenu)}
              className="lg:hidden text-white p-2"
              aria-label="Menu"
            >
              {mobileMenu ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`lg:hidden overflow-hidden transition-all duration-300 ${
          mobileMenu ? "max-h-125" : "max-h-0"
        }`}
      >
        <div className="bg-green-950/95 backdrop-blur-lg border-t border-orange-500/20">

          <nav className="flex flex-col px-6 py-5">
            {navLinks.map((item) => {
              const isActive = location.pathname === item.path;

              return (
                <Link
                  key={item.name}
                  to={item.path}
                  onClick={() => setMobileMenu(false)}
                  className={`py-3 text-lg transition ${
                    isActive
                      ? "text-orange-400 font-semibold"
                      : "text-white hover:text-orange-400"
                  }`}
                >
                  {item.name}
                </Link>
              );
            })}
          </nav>

          <div className="px-6 pb-6 flex flex-col gap-3">

            {user ? (
              <>
                <p className="text-white">Hello, {user.name}</p>

                <button
                  onClick={() => {
                    logout();
                    navigate("/login");
                    setMobileMenu(false);
                  }}
                  className="border border-orange-500 text-white py-3 rounded-full hover:bg-orange-500 transition w-full"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link to="/login" onClick={() => setMobileMenu(false)}>
                  <button className="border border-orange-500 text-white py-3 rounded-full hover:bg-orange-500 transition w-full">
                    Login
                  </button>
                </Link>

                <Link to="/register" onClick={() => setMobileMenu(false)}>
                  <button className="bg-orange-500 hover:bg-orange-600 text-white py-3 rounded-full transition shadow-lg w-full">
                    Register
                  </button>
                </Link>
              </>
            )}

          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;