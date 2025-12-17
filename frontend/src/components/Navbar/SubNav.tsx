import { Link, useNavigate } from "react-router-dom";
import { SubNavMail, SubNavPhone } from "../../constants/SubNavlinks";
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { logout } from "../../redux/userSlice";
import type { RootState } from "../../redux/store";

const SubNav = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [showConfirm, setShowConfirm] = useState(false);

  // Use Redux state for consistency
  const isLoggedIn = useSelector((state: RootState) => state.user.isAuthenticated);

  const handleLogout = () => {
    dispatch(logout()); // Dispatch Redux action
    setShowConfirm(false); 
    navigate("/login", { replace: true }); 
  };

  const handleCancelLogout = () => {
    setShowConfirm(false);
  };

  const handleBackdropClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) {
      setShowConfirm(false);
    }
  };

  return (
    <div className="bg-secondary w-full font-display text-white p-1 hidden md:block relative">
      <div className="max-w-[1300px] mx-auto px-4">
        <div className="flex flex-wrap justify-between items-center text-sm gap-4">

          {/* Phones */}
          <div className="flex flex-wrap gap-6">
            {SubNavPhone.map((item) => (
              <a
                key={item.id}
                href={`tel:${item.name}`}
                className="flex items-center gap-2 hover:underline transition-colors"
                aria-label={`Call ${item.name}`}
              >
                <item.icon aria-hidden="true" />
                <span>{item.name}</span>
              </a>
            ))}
          </div>

          {/* Emails */}
          <div className="flex flex-wrap gap-6">
            {SubNavMail.map((item) => (
              <a
                key={item.id}
                href={`mailto:${item.name}`}
                className="flex items-center gap-2 hover:underline transition-colors"
                aria-label={`Email ${item.name}`}
              >
                <item.icon aria-hidden="true" />
                <span>{item.name}</span>
              </a>
            ))}
          </div>

          {/* Auth & Actions */}
          <div className="flex items-center gap-6">
            {isLoggedIn && (
              <Link
                to="/my-enrollments"
                className="hover:text-black hover:underline transition-colors"
              >
                My Enrollments
              </Link>
            )}
            
            {isLoggedIn ? (
              <button
                onClick={() => setShowConfirm(true)}
                className="hover:text-black hover:underline transition-colors"
                type="button"
              >
                Logout
              </button>
            ) : (
              <Link
                to="/login"
                className="hover:text-black hover:underline transition-colors"
              >
                Login/Register
              </Link>
            )}


            <Link
              to="/contact"
              className="px-4 py-2 bg-white text-secondary rounded-md hover:bg-gray-100 transition-colors font-medium"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </div>

      {/* Logout Confirmation Modal */}
      {showConfirm && (
        <div
          className="fixed inset-0 bg-black/50 flex items-center justify-center z-50"
          onClick={handleBackdropClick}
          role="dialog"
          aria-modal="true"
          aria-labelledby="logout-modal-title"
        >
          <div className="bg-white rounded-lg p-6 max-w-sm w-full mx-4 text-center font-display shadow-2xl animate-in fade-in zoom-in duration-200">
            <h3
              id="logout-modal-title"
              className="text-xl font-semibold mb-3 text-secondary"
            >
              Log Out?
            </h3>
            <p className="text-gray-600 mb-6 text-sm">
              Are you sure you want to log out?
            </p>

            <div className="flex justify-center gap-4">
              <button
                onClick={handleLogout}
                className="px-6 py-2 bg-primary text-white rounded-md hover:bg-primary/90 transition-colors font-medium"
                autoFocus
              >
                Yes, Logout
              </button>

              <button
                onClick={handleCancelLogout}
                className="text-black px-6 py-2 border border-gray-300 rounded-md hover:bg-gray-100 transition-colors font-medium"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SubNav;