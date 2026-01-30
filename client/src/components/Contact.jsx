import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function Contact({ listing }) {
  const [landlord, setLandlord] = useState(null);
  const [message, setMessage] = useState("");

  useEffect(() => {
    const fetchLandlord = async () => {
      try {
        const res = await fetch(`/api/user/${listing.useRef}`);
        const data = await res.json();
        setLandlord(data);
      } catch (error) {
        console.log(error);
      }
    };
    fetchLandlord();
  }, [listing.useRef]);

  const onChange = (e) => {
    setMessage(e.target.value);
  };

  return (
    <div className="mt-6">
      {landlord && (
        <div className="space-y-4 p-6 bg-white rounded-2xl shadow-md">
          <p className="text-gray-600 mb-2">
            Contact{" "}
            <span className="font-semibold text-blue-800">{landlord.username}</span> 
            {" "}about{" "}
            <span className="font-semibold text-blue  -800">
              {listing.name.toLowerCase()}
            </span>
          </p>
          <textarea
            name="message"
            id="message"
            rows="2"
            value={message}
            onChange={onChange}
            className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 resize-none"
            placeholder="Enter your message here..."
          />
          <Link
            to={`mailto:${landlord.email}?subject=Regarding ${listing.name}&body=${message}`}
            className="inline-flex w-full sm:w-auto items-center justify-center py-3 px-6 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white rounded-xl font-medium shadow-sm hover:shadow-md transition-all duration-200"
          >
            Send Message
          </Link>
        </div>
      )}
    </div>
  );
}
