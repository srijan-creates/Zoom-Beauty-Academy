import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../../utils/axios';
import PageHero from '../../components/PageHero/PageHero';
import { CloudyImg, aboutImg } from '../../constants/images';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

interface Enrollment {
  _id: string;
  courseId: {
    _id: string;
    title: string;
    price: number;
    numberOfSessions: string;
    period: string;
    imageURL?: string;
  };
  status: string;
  enrollmentDate: string;
  createdAt: string;
}

const MyEnrollments = () => {
  const [enrollments, setEnrollments] = useState<Enrollment[]>([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem('token');
    const user = localStorage.getItem('user');

    if (!token || !user) {
      toast.error('Please login to view your enrollments');
      setTimeout(() => navigate('/login'), 1500);
      return;
    }

    fetchEnrollments();
  }, [navigate]);

  const fetchEnrollments = async () => {
    setLoading(true);
    try {
      const response = await api.get('/enrollment/my-enrollments');
      if (response.data.success) {
        setEnrollments(response.data.data);
      }
    } catch (error: any) {
      console.error('Error fetching enrollments:', error);
      if (error.response?.status === 401 || error.response?.status === 403) {
        toast.error('Session expired. Please login again.');
        setTimeout(() => navigate('/login'), 1500);
      } else {
        toast.error('Failed to load enrollments');
      }
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'enrolled':
        return 'bg-blue-100 text-blue-800';
      case 'completed':
        return 'bg-green-100 text-green-800';
      case 'cancelled':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <>
      <PageHero
        title="My Enrollments"
        subtitle="Your Learning Journey"
        backgroundImage={CloudyImg}
      />

      <section className="max-w-[1300px] mx-auto px-4 sm:px-8 py-12">
        <div className="text-center mb-8">
          <h2 className="text-2xl lg:text-4xl font-bold text-gray-800 mb-2">
            Your Enrolled Courses
          </h2>
          <p className="text-black/70 max-w-2xl mx-auto">
            Track your learning progress and manage your course enrollments
          </p>
        </div>

        {loading ? (
          <div className="text-center py-20">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
            <p className="mt-4 text-gray-600">Loading your enrollments...</p>
          </div>
        ) : enrollments.length === 0 ? (
          <div className="text-center py-20">
            <div className="bg-gray-100 rounded-lg p-12 max-w-md mx-auto">
              <svg
                className="mx-auto h-24 w-24 text-gray-400 mb-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
                />
              </svg>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">
                No Enrollments Yet
              </h3>
              <p className="text-gray-600 mb-6">
                You haven't enrolled in any courses yet. Start your learning journey today!
              </p>
              <Link
                to="/courses"
                className="inline-block bg-primary text-white px-6 py-3 rounded-lg hover:bg-primary/90 transition"
              >
                Browse Courses
              </Link>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {enrollments.map((enrollment) => (
              <div
                key={enrollment._id}
                className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition"
              >
                <img
                  src={enrollment.courseId?.imageURL || aboutImg}
                  alt={enrollment.courseId?.title}
                  className="w-full h-48 object-cover"
                />
                <div className="p-5">
                  <div className="flex justify-between items-start mb-3">
                    <h3 className="text-xl font-semibold text-gray-800 flex-1">
                      {enrollment.courseId?.title || 'Course Unavailable'}
                    </h3>
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(
                        enrollment.status
                      )}`}
                    >
                      {enrollment.status.charAt(0).toUpperCase() + enrollment.status.slice(1)}
                    </span>
                  </div>

                  <div className="space-y-2 mb-4">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Price:</span>
                      <span className="font-semibold text-primary">
                        Rs. {enrollment.courseId?.price || 'N/A'}
                      </span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Duration:</span>
                      <span className="font-semibold">
                        {enrollment.courseId?.period || 'N/A'}
                      </span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Sessions:</span>
                      <span className="font-semibold">
                        {enrollment.courseId?.numberOfSessions || 'N/A'}
                      </span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Enrolled:</span>
                      <span className="font-semibold">
                        {formatDate(enrollment.enrollmentDate || enrollment.createdAt)}
                      </span>
                    </div>
                  </div>

                  <Link
                    to={`/courses/${enrollment.courseId?._id}`}
                    className="block w-full text-center bg-primary text-white py-2 rounded-lg hover:bg-primary/90 transition"
                  >
                    View Course Details
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}

        {enrollments.length > 0 && (
          <div className="mt-8 text-center">
            <Link
              to="/courses"
              className="inline-block border border-primary text-primary px-6 py-3 rounded-lg hover:bg-primary hover:text-white transition"
            >
              Browse More Courses
            </Link>
          </div>
        )}
      </section>

      <ToastContainer position="top-right" autoClose={3000} />
    </>
  );
};

export default MyEnrollments;
