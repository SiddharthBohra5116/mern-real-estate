import React from "react";
import { Link } from "react-router-dom";

export default function About() {
  return (
    <div className="bg-white py-12 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto rounded-xl shadow-sm">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-4xl font-bold mb-8 text-gray-800">
          <span className="bg-gradient-to-r from-blue-500 to-blue-600 text-transparent bg-clip-text">
            About RealEstate
          </span>
        </h1>
        <div className="space-y-6 text-gray-600">
          <p className="text-lg leading-relaxed">
            RealEstate is a leading agency that specializes in helping clients buy, sell, 
            and rent properties in the most desirable neighborhoods. Our team of 
            experienced agents is dedicated to providing exceptional service and 
            making the buying and selling process as smooth as possible.
          </p>
          <p className="text-lg leading-relaxed">
            Our mission is to help our clients achieve their real estate goals by
            providing expert advice, personalized service, and a deep understanding
            of the local market. Whether you are looking to buy, sell, or rent a
            property, we are here to help you every step of the way.
          </p>
          <p className="text-lg leading-relaxed">
            Our team of agents has a wealth of experience and knowledge in the real
            estate industry, and we are committed to providing the highest level of
            service to our clients. We believe that buying or selling a property
            should be an exciting and rewarding experience, and we are dedicated to
            making that a reality for each and every one of our clients.
          </p>
        </div>
        <div className="mt-10 flex flex-wrap gap-4">
          <Link
            to="/search"
            className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-full font-medium transition-colors duration-200 shadow-md hover:shadow-lg"
          >
            Browse Properties
          </Link>
        </div>
      </div>
    </div>
  );
}
