import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../utils/axios";

const EnrollPage = () => {
  const navigate = useNavigate();

  const [courses, setCourses] = useState([]);
  const [selectedCourse, setSelectedCourse] = useState("");

  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // Check authentication
  useEffect(() => {
    const token = localStorage.getItem("token");
    const user = localStorage.getItem("user");

    if (!token || !user) {
      navigate("/login");
      return;
    }

    const fetchCourses = async () => {
      try {
        const res = await api.get("/course");
        if (res.data.success) {
          setCourses(res.data.data);
        }
      } catch (err) {
        setError("Unable to load courses. Please try again later.");
      }
    };

    fetchCourses();
  }, [navigate]);

  const handleEnroll = async (e: any) => {
    e.preventDefault();
    setSuccess("");
    setError("");
    setLoading(true);

    if (!selectedCourse) {
      setError("Please select a course.");
      setLoading(false);
      return;
    }

    try {
      const res = await api.post("/enrollment/enroll", {
        courseId: selectedCourse,
      });

      if (res.data.success) {
        setSuccess("You have successfully enrolled in the course!");
        setSelectedCourse("");
      } else {
        setError(res.data.message || "Enrollment failed.");
      }
    } catch (err: any) {
      const msg =
        err.response?.data?.message || "Failed to enroll. Please try again.";
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="w-full font-display py-12 bg-gray-50 min-h-screen">
      <div className="max-w-[500px] mx-auto px-4">
        <div className="bg-white rounded-lg shadow-lg p-8">
          <h2 className="text-3xl font-bold text-center text-secondary mb-8">
            Enroll in a Course
          </h2>

          {error && (
            <p className="text-red-600 bg-red-50 border border-red-200 rounded-lg p-4 text-center mb-6">
              {error}
            </p>
          )}

          {success && (
            <p className="text-green-600 bg-green-50 border border-green-200 rounded-lg p-4 text-center mb-6">
              {success}
            </p>
          )}

          <form className="space-y-6" onSubmit={handleEnroll}>
            {/* Course Dropdown */}
            <label className="block">
              <span className="text-gray-700 font-medium">Select Course</span>
              <select
                value={selectedCourse}
                onChange={(e) => setSelectedCourse(e.target.value)}
                required
                className="mt-1 block w-full px-4 py-3 border border-gray-300 rounded-lg bg-white focus:ring-2 focus:ring-primary"
              >
                <option value="">-- Choose a course --</option>
                {courses.map((c: any) => (
                  <option key={c._id} value={c._id}>
                    {c.title}
                  </option>
                ))}
              </select>
            </label>

            {/* Enroll Button */}
            <button
              type="submit"
              disabled={loading}
              className={`w-full py-4 mt-6 text-white font-semibold rounded-lg transition-all ${
                loading
                  ? "bg-primary/70 cursor-not-allowed"
                  : "bg-primary hover:bg-primary/90 shadow-lg hover:shadow-xl"
              }`}
            >
              {loading ? "Enrolling..." : "Enroll Now"}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default EnrollPage;
