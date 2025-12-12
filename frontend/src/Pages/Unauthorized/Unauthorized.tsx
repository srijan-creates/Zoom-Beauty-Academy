import { Link } from "react-router-dom";
import { MdBlock } from "react-icons/md";

const Unauthorized = () => {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4 font-display">
      <div className="max-w-md w-full text-center">
        <div className="bg-white rounded-2xl shadow-xl p-8 space-y-6">
          {/* Icon */}
          <div className="flex justify-center">
            <div className="bg-red-100 rounded-full p-6">
              <MdBlock className="text-red-600 text-6xl" />
            </div>
          </div>

          {/* Title */}
          <h1 className="text-4xl font-bold text-gray-900">
            Access Denied
          </h1>

          {/* Message */}
          <p className="text-gray-600 text-lg">
            You don't have permission to access this page.
          </p>

          <div className="pt-4 space-y-3">
            {/* Go Back Button */}
            <Link
              to="/"
              className="block w-full bg-primary text-white py-3 px-6 rounded-lg font-semibold hover:bg-primary/90 transition-colors"
            >
              Go to Homepage
            </Link>

            {/* Login Button */}
            <Link
              to="/login"
              className="block w-full bg-gray-200 text-gray-700 py-3 px-6 rounded-lg font-semibold hover:bg-gray-300 transition-colors"
            >
              Login
            </Link>
          </div>

          {/* Additional Info */}
          <p className="text-sm text-gray-500 pt-4">
            If you believe this is an error, please contact support.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Unauthorized;
