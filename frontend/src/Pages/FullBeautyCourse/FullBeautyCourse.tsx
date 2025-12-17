import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { aboutImg, CloudyImg } from "../../constants/images";
import PageHero from "../../components/PageHero/PageHero";
import Accordion from "./Accordion";
import api from "../../utils/axios";
import { MdSchool, MdAccessTime } from "react-icons/md";
import Loading from "../../components/Loading/Loading";

const description = (
  <>
    <strong>Full Beauty Course</strong> at <strong>Zoom Beauty Academy</strong> is a comprehensive program
    designed for individuals who want to master the core disciplines of the beauty industry.
    Whether you’re beginning your career or looking to expand your skill set,
    this all-inclusive course offers the perfect foundation for success.
  </>
);

const benefits = [
  "All-in-One Training",
  "Hands-On Experience",
  "Industry-Recognized Certification",
  "Career-Ready Skills",
  "Creative Freedom & Expression",
  "Business & Client Management Guidance",
  "Expert Instructors",
];

interface CourseType {
  _id: string;
  title: string;
  price: number;
  period: string;
}

const FullBeautyCourse = () => {
  const [courses, setCourses] = useState<CourseType[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const response = await api.get('/course');
        if (response.data.success) {
           setCourses(response.data.data);
        }
      } catch (error) {
        console.error("Error fetching courses:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchCourses();
  }, []);

  return (
    <>
      <PageHero title="Full" subtitle="Beauty" backgroundImage={CloudyImg} />

      <main className="max-w-[1300px] mx-auto px-4 sm:px-8 py-12 font-display">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-start">
          <section>
            <h2 className="text-3xl sm:text-4xl font-bold text-secondary mb-4">
              Full Beauty Course in Nepal
            </h2>

            <p className="text-base text-black/60 leading-relaxed mb-4">{description}</p>

            <h3 className="text-xl sm:text-2xl font-semibold mb-3 text-secondary">Benefits</h3>
            <ul className="list-disc list-inside text-black space-y-1 text-sm md:text-base">
              {benefits.map((benefit) => (
                <li key={benefit}>{benefit}</li>
              ))}
            </ul>
          </section>

          <aside className="lg:row-span-2 space-y-6 bg-gray-50 p-6 rounded-xl shadow-lg border border-gray-100">
            <div className="w-full rounded-lg overflow-hidden shadow-sm">
              <img src={aboutImg} alt="About Course" className="w-full h-64 object-cover" />
            </div>

            <div>
              <h2 className="text-2xl font-bold text-secondary mb-6 border-b pb-2">Course Modules Included:</h2>

              {loading ? (
                 <div className="py-10 text-center text-gray-400">Loading courses...</div>
              ) : (
                <div className="space-y-4">
                  {courses.map((course) => (
                    <div
                      key={course._id}
                      className="flex items-start gap-4 p-3 hover:bg-white rounded-lg transition-colors border-b border-gray-100 last:border-0"
                    >
                      <div className="p-2 bg-primary/10 rounded-full text-primary">
                         <MdSchool size={20} />
                      </div>
                      <div className="flex-1">
                        <p className="text-base font-bold text-gray-800">{course.title}</p>
                        <div className="flex items-center gap-4 mt-1 text-xs text-gray-500">
                           <span className="font-semibold text-primary">Rs. {course.price.toLocaleString()}</span>
                           <span className="flex items-center gap-1"><MdAccessTime size={12}/> {course.period}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
              
              <Link to="/enroll">
                <button className="mt-8 w-full btn py-3 text-lg shadow-md hover:shadow-xl transform hover:-translate-y-1 transition-all">Enroll for Full Course</button>
              </Link>
            </div>
          </aside>

          <section>
            <h2 className="text-xl sm:text-2xl font-semibold text-secondary mb-2">Course Syllabus</h2>
            <p className="text-black/70 mb-4">Detailed breakdown of the curriculum</p>
            <Accordion />
          </section>
        </div>
      </main>
    </>
  );
};

export default FullBeautyCourse;
