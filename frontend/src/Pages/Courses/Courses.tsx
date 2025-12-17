import { useState, useEffect } from "react";
import { IoSearch } from "react-icons/io5";
import { aboutImg, CloudyImg } from "../../constants/images";
import PageHero from "../../components/PageHero/PageHero";
import { Link, useNavigate } from "react-router-dom";
import api from "../../utils/axios";
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

import { Pagination } from '@mui/material';

interface Course {
  _id: string;
  title: string;
  price: number;
  numberOfSessions: string;
  period: string;
  imageURL: string;
}

const ITEMS_PER_PAGE = 6;

const Courses = () => {
  const [courses, setCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [page, setPage] = useState(1);
  const [enrolling, setEnrolling] = useState<string | null>(null);
  const navigate = useNavigate();

  const handleChangePage = (_event: React.ChangeEvent<unknown>, value: number) => {
    setPage(value);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const response = await api.get("/course");
        if (response.data.success) {
          setCourses(response.data.data);
        } else {
          setError("Failed to fetch courses");
        }
      } catch (err) {
        console.error(err);
        setError("Error fetching courses");
      } finally {
        setLoading(false);
      }
    };

    fetchCourses();
  }, []);

  const filteredCourses = courses.filter((course) =>
    course.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleEnroll = async (courseId: string, courseTitle: string) => {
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

    setEnrolling(courseId);
    try {
      const response = await api.post("/enrollment/enroll", { courseId });
      if (response.data.success) {
        toast.success(`Successfully enrolled in ${courseTitle}!`);
      }
    } catch (err: any) {
      const message = err.response?.data?.message || "Enrollment failed";
      toast.error(message);
    } finally {
      setEnrolling(null);
    }
  };

  return (
    <>
      <PageHero
        title="Courses"
        subtitle="Catalog"
        backgroundImage={CloudyImg}
      />

      <section className="max-w-[1300px] mx-auto px-4 sm:px-8 py-12 space-y-10">
        <div className="text-center space-y-3">
          <h2 className="text-2xl lg:text-4xl font-bold text-gray-800">
            Unlock Your Potential
          </h2>
          <h3 className="text-xl lg:text-4xl font-semibold text-secondary">
            Explore Our Courses
          </h3>
          <p className="text-black/70 max-w-3xl mx-auto">
            Discover a wide range of expertly designed courses to help you
            advance your career, gain new skills, and stay ahead in today’s
            competitive world. Whether you’re a student, a professional, or a
            lifelong learner, we have something tailored just for you.
          </p>
        </div>

        <div className="flex justify-center">
          <form className="flex w-full max-w-md shadow-md rounded overflow-hidden" onSubmit={(e) => e.preventDefault()}>
            <input
              type="search"
              placeholder="Search courses..."
              className="flex-1 px-4 py-2 border border-gray-300 focus:outline-none"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <button
              type="submit"
              className="bg-primary cursor-pointer hover:bg-secondary transition-all duration-300 text-white px-4 flex items-center justify-center"
            >
              <IoSearch size={20} />
            </button>
          </form>
        </div>

        {loading ? (
          <div className="text-center py-10">Loading courses...</div>
        ) : error ? (
          <div className="text-center py-10 text-red-500">{error}</div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredCourses.length > 0 ? (
              filteredCourses
                .slice((page - 1) * ITEMS_PER_PAGE, page * ITEMS_PER_PAGE)
                .map((course) => (
                <div key={course._id} className="bg-gray-100 p-5 rounded shadow hover:shadow-lg transition-shadow duration-300">
                  <img
                    src={course.imageURL || aboutImg}
                    alt={course.title}
                    className="w-full h-52 object-cover rounded mb-4"
                  />
                  <p className="bg-primary text-white text-sm px-3 py-1 rounded-sm w-fit mb-2">
                    {course.period}
                  </p>
                  <h2 className="text-xl font-semibold mb-2">{course.title}</h2>
                  <p className="text-sm text-gray-700 mb-4">
                    Price: Rs. {course.price.toLocaleString()} | Sessions: {course.numberOfSessions}
                  </p>
                  <div className="flex gap-2 mt-4">
                    <Link
                      to={`/courses/${course._id}`} 
                      className="flex-1 text-center border border-primary text-primary px-3 py-2 rounded-md hover:bg-primary hover:text-white transition"
                    >
                      View Details
                    </Link>
                    <button
                      onClick={() => handleEnroll(course._id, course.title)}
                      disabled={enrolling === course._id}
                      className="flex-1 bg-primary text-white px-3 py-2 rounded-md hover:bg-primary/90 transition disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {enrolling === course._id ? "Enrolling..." : "Enroll Now"}
                    </button>
                  </div>
                </div>
              ))
            ) : (
              <p className="text-center col-span-2 text-gray-500">No courses found matching your search.</p>
            )}
          </div>
        )}

        {/* Pagination */}
        {filteredCourses.length > ITEMS_PER_PAGE && (
          <div className="flex justify-center mt-8">
            <Pagination 
              count={Math.ceil(filteredCourses.length / ITEMS_PER_PAGE)} 
              page={page} 
              onChange={handleChangePage} 
              color="primary" 
              size="large"
            />
          </div>
        )}

      </section>
      <ToastContainer position="top-right" autoClose={3000} />
    </>
  );
};

export default Courses;
