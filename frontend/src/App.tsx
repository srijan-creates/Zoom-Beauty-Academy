import { Routes, Route } from "react-router-dom";
import "./App.css";
import {
  AboutPage,
  BookingForm,
  Branch,
  Career,
  Cart,
  Contact,
  FAQ,
  Gallery,
  HomePage,
  LoginPortal,
  PageNotFound,
  Registration,
  Shop,
  SuccessStories,
  Why,
} from "./constants/PageIndex";
import Blog from "./Pages/Blog/Blog";
import BlogDetail from "./Pages/Blog/BlogDetail";
import Courses from "./Pages/Courses/Courses";
import FullBeautyCourse from "./Pages/FullBeautyCourse/FullBeautyCourse";
import Services from "./Pages/Services/Services";
import Privacy from "./Pages/Privacy/Privacy";
import EnrollPage from "./Pages/Enroll/Enroll";
import AdminLayout from "./Layouts/AdminLayout";
import AdminDashboard from "./Pages/Admin/AdminDashboard";
import AdminCourses from "./Pages/Admin/AdminCourses";
import AdminServices from "./Pages/Admin/AdminServices";
import AdminBlog from "./Pages/Admin/AdminBlog";
import AdminGallery from "./Pages/Admin/AdminGallery";
import AdminBookings from "./Pages/Admin/AdminBookings";
import AdminUsers from "./Pages/Admin/AdminUsers";
import AdminEnrollments from "./Pages/Admin/AdminEnrollments";
import CourseDetail from "./Pages/CourseDetail/CourseDetail";
import Verification from "./Pages/Verification/Verification";
import ResendVerification from "./Pages/Resend/Resend";
import Unauthorized from "./Pages/Unauthorized/Unauthorized";
import MyEnrollments from "./Pages/MyEnrollments/MyEnrollments";

import PublicLayout from "./Layouts/PublicLayout";
import ProtectedRoute from "./components/ProtectedRoute";
import AdminRoute from "./components/AdminRoute";

function App() {
  return (
    <Routes>
      {/* Public Routes */}
      <Route element={<PublicLayout />}>
        <Route index element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/courses" element={<Courses />} />
        <Route path="/courses/:id" element={<CourseDetail />} />
        <Route path="/full-beauty-course" element={<FullBeautyCourse />} />
        <Route path="/services" element={<Services />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/success-stories" element={<SuccessStories />} />
        <Route path="/registration" element={<Registration />} />
        <Route path="/login" element={<LoginPortal />} />
        <Route path="/verify/:token" element={<Verification />} />
        <Route path="/resend-verification" element={<ResendVerification />} />
        <Route path="/why" element={<Why />} />
        <Route path="/career" element={<Career />} />
        <Route path="/faq" element={<FAQ />} />
        <Route path="/booking-form" element={<BookingForm />} />
        <Route path="/privacy-policy" element={<Privacy />} />
        <Route path="/shop" element={<Shop />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/blog/:id" element={<BlogDetail />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/branch" element={<Branch />} />
        <Route path="/unauthorized" element={<Unauthorized />} />
        <Route path="*" element={<PageNotFound />} />
      </Route>

      {/* Protected User Routes */}
      <Route element={<ProtectedRoute />}>
        <Route element={<PublicLayout />}>
          <Route path="/enroll" element={<EnrollPage />} />
          <Route path="/my-enrollments" element={<MyEnrollments />} />
        </Route>
      </Route>
      
      {/* Admin Routes */}
      <Route element={<AdminRoute />}>
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<AdminDashboard />} />
          <Route path="courses" element={<AdminCourses />} />
          <Route path="services" element={<AdminServices />} />
          <Route path="blog" element={<AdminBlog />} />
          <Route path="gallery" element={<AdminGallery />} />
          <Route path="bookings" element={<AdminBookings />} />
          <Route path="users" element={<AdminUsers />} />
          <Route path="enrollments" element={<AdminEnrollments />} />
        </Route>
      </Route>
    </Routes>
  );
}

export default App;
