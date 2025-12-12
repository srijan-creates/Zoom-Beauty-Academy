import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import api from "../../utils/axios";
import { MdCheckCircle, MdError, MdMarkEmailRead } from "react-icons/md";

const Verification = () => {
  const { token } = useParams<{ token: string }>();
  const navigate = useNavigate();

  const [status, setStatus] = useState<"verifying" | "success" | "error">("verifying");
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (!token) {
      setStatus("error");
      setMessage("Invalid verification link.");
      return;
    }

    const verifyEmail = async () => {
      try {
        const response = await api.get(`/auth/verify/${token}`);

        if (response.data.success) {
          setStatus("success");
          setMessage("Your email has been verified successfully!");
          
          setTimeout(() => {
            navigate("/login", { replace: true });
          }, 3000);
        }
      } catch (err: any) {
        setStatus("error");
        console.error("Verification error:", err);
        const errorMsg =
          err.response?.data?.message ||
          "This link is invalid or has expired.";
        setMessage(errorMsg);
      }
    };

    verifyEmail();
  }, [token, navigate]);

  return (
    <section className="w-full font-display py-20 bg-gray-50 min-h-screen flex items-center justify-center">
      <div className="max-w-[480px] w-full mx-auto px-4">
        <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12 text-center transition-all duration-300">
          
          <h1 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary mb-8">
            Zoom Beauty Academy
          </h1>

          {/* Loading State */}
          {status === "verifying" && (
            <div className="space-y-6 animate-pulse">
              <div className="mx-auto w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center">
                 <MdMarkEmailRead className="text-4xl text-primary animate-bounce"/>
              </div>
              <div className="space-y-2">
                <p className="text-xl font-semibold text-gray-800">Verifying Email...</p>
                <p className="text-gray-500">Please wait while we secure your account.</p>
              </div>
            </div>
          )}

          {/* Success State */}
          {status === "success" && (
            <div className="space-y-6">
              <div className="mx-auto w-20 h-20 rounded-full bg-green-100 flex items-center justify-center shadow-inner">
                <MdCheckCircle className="text-5xl text-green-500" />
              </div>

              <div>
                <h2 className="text-2xl font-bold text-gray-800">
                  Verified!
                </h2>
                <p className="mt-2 text-green-600 font-medium">
                  {message}
                </p>
                <p className="mt-4 text-sm text-gray-400">
                  Redirecting to login...
                </p>
              </div>

              <div className="pt-4">
                <Link
                  to="/login"
                  className="btn w-full inline-flex justify-center items-center gap-2"
                >
                  Login Now
                </Link>
              </div>
            </div>
          )}

          {/* Error State */}
          {status === "error" && (
            <div className="space-y-6">
              <div className="mx-auto w-20 h-20 rounded-full bg-red-100 flex items-center justify-center shadow-inner">
                <MdError className="text-5xl text-red-500" />
              </div>

              <div>
                <h2 className="text-2xl font-bold text-gray-800">
                  Verification Failed
                </h2>
                <p className="mt-3 text-red-500 font-medium">
                  {message}
                </p>
              </div>

              <div className="space-y-4 pt-6">
                <p className="text-gray-600 text-sm">
                  Link expired or invalid? Request a new one.
                </p>
                <Link
                  to="/resend-verification"
                  className="btn-secondary w-full inline-block"
                >
                  Resend Verification Email
                </Link>

                <div className="mt-4">
                  <Link to="/login" className="text-primary hover:text-secondary font-medium hover:underline text-sm transition">
                    &larr; Back to Login
                  </Link>
                </div>
              </div>
            </div>
          )}
        </div>

        <p className="text-center text-gray-400 text-xs mt-8">
          &copy; {new Date().getFullYear()} Zoom Beauty Academy. Secure Verification.
        </p>
      </div>
    </section>
  );
};

export default Verification;