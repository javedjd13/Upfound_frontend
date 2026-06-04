import React from "react";
import { Link } from "react-router-dom";
import Frame25 from "../src/assets/icons/Frame25.svg"; // Ensure you have an appropriate SVG or image for 404

const NotFound = () => {
  return (
    <div className="flex items-center justify-center h-screen bg-gradient-to-b from-gray-300 to-gray-50">
      <div className="text-center">
        {/* Your custom SVG */}
        <img
          src={Frame25}
          alt="404 Illustration"
          className="mx-auto h-64 w-64 object-contain select-none"
          draggable="false"
        />

        <h1 className="mt-6 text-4xl font-bold text-gray-800">404</h1>
        <p className="mt-2 text-lg text-gray-600">
          Oops! The page you’re looking for doesn’t exist.
        </p>

        <Link
          to="/"
          className="mt-6 inline-block px-6 py-2 bg-blue-600 text-white rounded-lg shadow hover:bg-blue-700 transition">
          Back to Home
        </Link>
      </div>
    </div>
  );
};

export default NotFound;
