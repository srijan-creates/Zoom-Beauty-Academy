import { useState } from "react";
import { Link } from "react-router-dom";
import api from "../../utils/axios";
import { MdMarkEmailRead } from "react-icons/md";

const ResendVerification = () => {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage("");
    setStatus("idle");
    setLoading(true);

    try {
      await api.post("/auth/resend-verification", {
        email: email.toLowerCase().trim(),
      });
      setMessage("Verification email sent! Check your inbox.");
      setStatus("success");
    } catch (err: any) {
      setMessage(err.response?.data?.message || "Failed to send email.");
      setStatus("error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="w-full font-display py-20 bg-gray-50 min-h-screen flex items-center justify-center">
      <div className="max-w-[420px] w-full mx-auto px-4">
        <div className="bg-white rounded-2xl shadow-xl p-8 text-center">
          <div className="mx-auto w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-6">
             <MdMarkEmailRead className="text-3xl text-primary"/>
          </div>
          
          <h2 className="text-2xl font-bold text-gray-800 mb-2">Resend Verification</h2>
          <p className="text-gray-500 mb-6 text-sm">
            Enter the email address associated with your account and we'll send you a new link.
          </p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              required
              className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50 transition bg-gray-50"
            />
            
            <button
              type="submit"
              disabled={loading}
              className={`btn w-full ${loading ? "opacity-70 cursor-not-allowed" : ""}`}
            >
              {loading ? "Sending..." : "Send Verification Email"}
            </button>
          </form>

          {message && (
            <div className={`mt-6 p-4 rounded-lg text-sm font-medium ${
              status === "success" ? "bg-green-50 text-green-700" : "bg-red-50 text-red-700"
            }`}>
              {message}
            </div>
          )}

          <div className="mt-8 pt-6 border-t border-gray-100">
            <Link to="/login" className="text-primary hover:text-secondary font-medium hover:underline text-sm transition">
              &larr; Back to Login
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ResendVerification;