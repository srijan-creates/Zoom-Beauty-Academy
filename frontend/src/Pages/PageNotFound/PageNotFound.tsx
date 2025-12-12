import { Link } from "react-router-dom";

const PageNotFound = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center text-center px-4">
      <h1 className="text-5xl font-bold text-primary mb-4">404</h1>
      <p className="text-xl text-black/80 mb-6">Oops! Page not found.</p>
      <Link
        to="/"
        className="btn"
      >
        Go to Home
      </Link>
    </div>
  );
};

export default PageNotFound;
