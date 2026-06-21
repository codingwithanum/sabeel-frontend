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
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : String(err);
    setError(message || "Registration failed");
  } finally {
    setLoading(false);
  }
};

  return (
    <form onSubmit={handleRegister}>
      <input value={name} onChange={(e) => setName(e.target.value)} />
      <input value={email} onChange={(e) => setEmail(e.target.value)} />
      <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} />

      {error && (
        <p style={{ color: "red", marginTop: 8 }}>{error}</p>
      )}

      <button disabled={loading}>
        {loading ? "Creating..." : "Register"}
      </button>
    </form>
  );
}