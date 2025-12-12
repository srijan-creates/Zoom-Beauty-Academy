import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";

const Verify = () => {
  const { token } = useParams();
  const navigate = useNavigate();

  const [status, setStatus] = useState<"loading" | "success" | "error">("loading");
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (!token) {
      setStatus("error");
      setMessage("Verification token is missing.");
      return;
    }

    const verifyUser = async () => {
      try {
        const response = await axios.get(
          `${import.meta.env.VITE_API_URL}/users/verify/${token}`
        );

        if (response.data.success) {
          setStatus("success");
          setMessage("Your email has been successfully verified!");

          setTimeout(() => navigate("/login"), 2000);
        } else {
          setStatus("error");
          setMessage(response.data.message || "Verification failed.");
        }
      } catch (error: any) {
        setStatus("error");
        setMessage(error.response?.data?.message || "Verification failed.");
      }
    };

    verifyUser();
  }, [token, navigate]);

  return (
    <section className="w-full font-display py-12">
      <div className="max-w-[400px] mx-auto px-4 space-y-6 text-center">
        <h2 className="text-secondary text-2xl font-semibold">Verifying Your Email...</h2>

        {status === "loading" && (
          <p className="text-black/80">Please wait while we verify your account.</p>
        )}

        {status === "success" && (
          <p className="text-green-600 font-medium">{message}</p>
        )}

        {status === "error" && (
          <p className="text-red-500 font-medium">{message}</p>
        )}

        {(status === "success" || status === "error") && (
          <button
            onClick={() => navigate("/login")}
            className="btn mt-4"
          >
            Go to Login
          </button>
        )}
      </div>
    </section>
  );
};

export default Verify;
