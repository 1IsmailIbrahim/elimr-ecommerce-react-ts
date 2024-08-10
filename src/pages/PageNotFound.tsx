import { Link } from "react-router-dom";

const PageNotFound = () => {
  return (
    <div className="fixed inset-0 flex items-center justify-center w-screen h-screen bg-gray-100 dark:bg-black">
      <div className="px-4 py-12 lg:py-16">
        <div className="lg:gap-8 lg:flex">
          <div className="flex flex-col items-center justify-center text-center">
            <h1 className="font-extrabold text-9xl mb-5 text-gray-800 dark:text-gray-200">
              404
            </h1>
            <p className="mb-4 text-3xl font-bold text-gray-700 dark:text-gray-300 md:text-4xl">
              <span className="text-red-600">Oops!</span> Page not found
            </p>
            <p className="mb-8 text-lg text-gray-600 dark:text-gray-400">
              The page you’re looking for doesn’t exist.
            </p>
            <Link
              to="/"
              className="inline-block px-6 py-3 bg-red-600 text-white text-lg font-medium rounded-lg shadow-md hover:bg-red-700 transition-colors"
            >
              Go Home
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PageNotFound;
