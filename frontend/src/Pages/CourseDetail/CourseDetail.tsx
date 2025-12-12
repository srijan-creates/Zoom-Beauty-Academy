import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { aboutImg, CloudyImg } from "../../constants/images";
import PageHero from "../../components/PageHero/PageHero";
import api from "../../utils/axios";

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
            <Link to="/courses" className="inline-block bg-primary text-white px-6 py-2 rounded hover:bg-secondary transition">
              Back to Courses
            </Link>
            <Link to="/enroll" className="inline-block ml-4 border border-primary text-primary px-6 py-2 rounded hover:bg-primary hover:text-white transition">
              Enroll Now
            </Link>
          </div>
        </div>
      </section>
    </>
  );
};

export default CourseDetail;
