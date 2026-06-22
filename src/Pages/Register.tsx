// import { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import { useAuth } from "../context/AuthContext";

// export default function Register() {
//   const { register } = useAuth();
//   const navigate = useNavigate();

//   const [name, setName] = useState("");
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [loading, setLoading] = useState(false);

//  const [error, setError] = useState("");

// const handleRegister = async (e: React.FormEvent) => {
//   e.preventDefault();
//   setLoading(true);
//   setError("");

//   try {
//     const user = await register(name, email, password);

//     navigate(user.role === "admin" ? "/admin" : "/user");
//   } catch (err: unknown) {
//     const message = err instanceof Error ? err.message : String(err);
//     setError(message || "Registration failed");
//   } finally {
//     setLoading(false);
//   }
// };

//   return (
//     <form onSubmit={handleRegister}>
//       <input value={name} onChange={(e) => setName(e.target.value)} />
//       <input value={email} onChange={(e) => setEmail(e.target.value)} />
//       <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} />

//       {error && (
//         <p style={{ color: "red", marginTop: 8 }}>{error}</p>
//       )}

//       <button disabled={loading}>
//         {loading ? "Creating..." : "Register"}
//       </button>
//     </form>
//   );
// }

// import { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import { useAuth } from "../context/AuthContext";

// export default function Register() {
//   const { register } = useAuth();
//   const navigate = useNavigate();

//   const [name, setName] = useState("");
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState("");

//   const handleRegister = async (e: React.FormEvent) => {
//     e.preventDefault();
//     setLoading(true);
//     setError("");

//     try {
//       const user = await register(name, email, password);

//       navigate(user.role === "admin" ? "/admin" : "/user");
//     } catch (err) {
//       setError(err instanceof Error ? err.message : "Registration failed");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <form onSubmit={handleRegister}>
//       <input
//         placeholder="Name"
//         value={name}
//         onChange={(e) => setName(e.target.value)}
//       />

//       <input
//         placeholder="Email"
//         value={email}
//         onChange={(e) => setEmail(e.target.value)}
//       />

//       <input
//         placeholder="Password"
//         type="password"
//         value={password}
//         onChange={(e) => setPassword(e.target.value)}
//       />

//       {error && <p style={{ color: "red" }}>{error}</p>}

//       <button disabled={loading}>
//         {loading ? "Creating..." : "Register"}
//       </button>
//     </form>
//   );
// }

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const user = await register(name, email, password);
      navigate(user.role === "admin" ? "/admin" : "/user");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Registration failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="min-h-screen flex items-center justify-center bg-linear-to-b from-green-950 via-green-900 to-green-950 relative overflow-hidden px-4">

      {/* Glow Background (same theme) */}
      <div className="absolute top-10 left-10 w-72 h-72 bg-[#F4A340]/20 blur-3xl rounded-full"></div>
      <div className="absolute bottom-10 right-10 w-72 h-72 bg-green-400/10 blur-3xl rounded-full"></div>

      {/* Register Card */}
      <div className="relative z-10 w-full max-w-md bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl shadow-2xl p-8">

        {/* Title */}
        <h2 className="text-3xl font-bold text-center text-white">
          Create <span className="text-[#F4A340]">Account</span>
        </h2>

        <p className="text-center text-gray-300 text-sm mt-2">
          Join Sabeel LMS and start learning
        </p>

        {/* Form */}
        <form onSubmit={handleRegister} className="mt-8 space-y-5">

          {/* Name */}
          <div>
            <label className="text-sm text-gray-300">Full Name</label>
            <input
              type="text"
              placeholder="Your name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full mt-1 px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#F4A340] focus:border-transparent"
            />
          </div>

          {/* Email */}
          <div>
            <label className="text-sm text-gray-300">Email</label>
            <input
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full mt-1 px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#F4A340] focus:border-transparent"
            />
          </div>

          {/* Password */}
          <div>
            <label className="text-sm text-gray-300">Password</label>
            <input
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full mt-1 px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#F4A340] focus:border-transparent"
            />
          </div>

          {/* Error */}
          {error && (
            <p className="text-red-400 text-sm text-center">{error}</p>
          )}

          {/* Button */}
          <button
            disabled={loading}
            className="w-full py-3 rounded-lg font-semibold transition-all duration-300 bg-[#F4A340] text-black hover:bg-[#ffb357] disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? "Creating account..." : "Register"}
          </button>
        </form>

        {/* Footer */}
        <p className="text-center text-gray-400 text-xs mt-6">
          © {new Date().getFullYear()} Sabeel LMS
        </p>
      </div>
    </section>
  );
}