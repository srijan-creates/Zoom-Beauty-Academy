import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import axios from "axios";

const LoginPortal = () => {
  const navigate = useNavigate();
  const [ifClick, setIfClick] = useState(false);
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // Check if user is already logged in
  useEffect(() => {
    const token = localStorage.getItem("token");
    const user = localStorage.getItem("user");

    if (token && user) {
      try {
        const parsedUser = JSON.parse(user);
        // Redirect based on role
        if (parsedUser.role === "admin") {
          navigate("/admin", { replace: true });
        } else {
          navigate("/", { replace: true });
        }
      } catch (error) {
        console.error("Error parsing user data:", error);
      }
    }
  }, [navigate]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    try {
      const response = await axios.post(
        `${import.meta.env.VITE_API_URL}/auth/login`,
        formData,
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      const data = response.data;

      if (data.success) {
        setSuccess("Login successful!");

        // store the token and user
        localStorage.setItem("token", data.token);
        localStorage.setItem("user", JSON.stringify(data.user));

        setTimeout(() => navigate(data.user.role === 'admin' ? '/admin' : '/'), 1500);
      } else {
        setError(data.message || "Login failed");
      }
    } catch (err: any) {
      setError(err.response?.data?.message || "Something went wrong");
    }
  };

  return (
    <section className="w-full font-display py-12">
      <div className="max-w-[400px] mx-auto px-4 space-y-6">
        <h2 className="text-secondary text-2xl font-semibold">
          Login to Your Account
        </h2>
        {error && <p className="text-red-500 text-center">{error}</p>}
        {success && <p className="text-green-500 text-center">{success}</p>}

        <form className="flex flex-col gap-5" onSubmit={handleSubmit}>
          <label
            htmlFor="email"
            className="flex flex-col text-sm font-medium text-black/80"
          >
            Email Address
            <input
              id="email"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter your email"
              required
              className="mt-1 p-3 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </label>

          <label
            htmlFor="password"
            className="flex flex-col text-sm font-medium text-black/80"
          >
            Password
            <div className="relative">
              <input
                id="password"
                name="password"
                type={ifClick ? "text" : "password"}
                value={formData.password}
                onChange={handleChange}
                placeholder="Enter your password"
                required
                className="mt-1 p-3 w-full border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-primary pr-10"
              />
              <span
                onClick={() => setIfClick(!ifClick)}
                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-600 cursor-pointer"
              >
                {ifClick ? <FaEye /> : <FaEyeSlash />}
              </span>
            </div>
          </label>

          <input type="submit" value="Log In" className="btn " />

          <p className="text-sm text-center text-black/70">
            Haven’t registered yet?{" "}
            <Link to="/registration" className="text-primary hover:underline">
              Register here
            </Link>
          </p>
        </form>
      </div>
    </section>
  );
};

export default LoginPortal;
