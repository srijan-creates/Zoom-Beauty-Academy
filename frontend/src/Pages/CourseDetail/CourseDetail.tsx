import { useState, useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { aboutImg, CloudyImg } from "../../constants/images";
import PageHero from "../../components/PageHero/PageHero";
import api from "../../utils/axios";
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

interface Course {
  _id: string;
  title: string;
  price: number;
  numberOfSessions: string;
  period: string;
}

const CourseDetail = () => {
  const { id } = useParams();
  const [course, setCourse] = useState<Course | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [enrolling, setEnrolling] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchCourse = async () => {
      try {
        const response = await api.get(`/course/${id}`);
        if (response.data.success) {
          setCourse(response.data.data);
        } else {
          setError("Course not found");
        }
      } catch (err) {
        console.error(err);
        setError("Error fetching course details");
      } finally {
        setLoading(false);
      }
    };

    if (id) fetchCourse();
  }, [id]);

  const handleEnroll = async () => {
    if (!course) return;

    const token = localStorage.getItem("token");
    const user = localStorage.getItem("user");

    if (!token || !user) {
      toast.error("Please login to enroll in courses");
      setTimeout(() => navigate("/login"), 1500);
      return;
    }

    try {
      const parsedUser = JSON.parse(user);
      if (parsedUser.role === "admin") {
        toast.warning("Admins cannot enroll in courses");
        return;
      }
    } catch (error) {
      console.error("Error parsing user:", error);
      toast.error("Authentication error");
      return;
    }

    setEnrolling(true);
    try {
      const response = await api.post("/enrollment/enroll", { courseId: course._id });
      if (response.data.success) {
        toast.success(`Successfully enrolled in ${course.title}!`);
      }
    } catch (err: any) {
      const message = err.response?.data?.message || "Enrollment failed";
      toast.error(message);
    } finally {
      setEnrolling(false);
    }
  };

  if (loading) return <div className="text-center py-20">Loading...</div>;
  if (error || !course) return <div className="text-center py-20 text-red-500">{error || "Course not found"}</div>;

  return (
    <>
      <PageHero
        title={course.title}
        subtitle="Course Details"
        backgroundImage={CloudyImg}
      />
      <section className="max-w-[1000px] mx-auto px-4 py-12">
        <div className="grid md:grid-cols-2 gap-8">
          <img src={aboutImg} alt={course.title} className="w-full rounded shadow-lg" />
          <div className="space-y-4">
            <h2 className="text-3xl font-bold text-gray-800">{course.title}</h2>
            <p className="text-lg text-secondary font-semibold">Price: Rs. {course.price}</p>
            <div className="bg-gray-100 p-4 rounded">
              <p><strong>Duration:</strong> {course.period}</p>
              <p><strong>Sessions:</strong> {course.numberOfSessions}</p>
            </div>
            <div className="flex gap-3">
              <Link to="/courses" className="inline-block bg-gray-200 text-gray-700 px-6 py-2 rounded hover:bg-gray-300 transition">
                Back to Courses
              </Link>
              <button 
                onClick={handleEnroll}
                disabled={enrolling}
                className="inline-block bg-primary text-white px-6 py-2 rounded hover:bg-primary/90 transition disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {enrolling ? "Enrolling..." : "Enroll Now"}
              </button>
            </div>
          </div>
        </div>
      </section>
      <ToastContainer position="top-right" autoClose={3000} />
    </>
  );
};

export default CourseDetail;
