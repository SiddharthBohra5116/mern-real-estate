import { useState, useEffect, useRef } from "react";
import { useParams } from "react-router-dom";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Thumbs } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/thumbs";
import { FaMapMarkerAlt } from "react-icons/fa";
import { useSelector } from "react-redux";
import { motion } from "framer-motion";
import Contact from "../components/Contact"; // Adjust import path as needed

export default function Listing() {
  const { currentUser } = useSelector((state) => state.user);
  const [listing, setListing] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);
  const [copied, setCopied] = useState(false);
  const [contact, setContact] = useState(false);
  const [thumbsSwiper, setThumbsSwiper] = useState(null);
  const params = useParams();

  // Refs for Swiper sync
  const mainSwiperRef = useRef(null);
  const thumbsSwiperRef = useRef(null);

  // Fetch listing data
  useEffect(() => {
    const fetchListing = async () => {
      try {
        setLoading(true);
        const res = await fetch(`/api/listing/get/${params.listingId}`);
        const data = await res.json();
        if (data.success === false) {
          setLoading(false);
          setError(true);
          return;
        }
        setListing(data);
        setError(false);
      } catch (error) {
        setError(true);
      } finally {
        setLoading(false);
      }
    };
    fetchListing();
  }, [params.listingId]);

  // Image captions (customize to your listing fields if possible)
  const imageCaptions = [
    "Front View",
    "Living Room",
    "Bedroom",
    "Kitchen",
    "Bathroom",
    "Garden",
    "Balcony",
    "Garage",
  ];

  // Loading state
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="flex items-center gap-3 text-xl text-gray-600">
          <svg
            className="animate-spin h-8 w-8 text-blue-600"
            viewBox="0 0 24 24"
          >
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z" />
          </svg>
          Loading listing...
        </div>
      </div>
    );
  }

  // Error state
  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 px-4">
        <p className="text-xl font-medium text-gray-700 text-center px-6">
          Oops, something went wrong. Please try again later.
        </p>
      </div>
    );
  }

  // No listing
  if (!listing) return null;

  // Copy link function
  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <main className="bg-slate-50 min-h-screen">
      {/* Hero Carousel + Thumbnails */}
      <div className="relative w-full px-4 pt-4 sm:px-6 md:px-8 max-w-7xl mx-auto">
        {listing.imageUrls?.length > 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="bg-white rounded-2xl overflow-hidden shadow-xl"
          >
            {/* Main carousel */}
            <div className="aspect-[4/3] sm:aspect-[16/9] bg-black/5 relative">
              <Swiper
                ref={mainSwiperRef}
                spaceBetween={0}
                navigation
                slidesPerView={1}
                modules={[Navigation, Thumbs]}
                thumbs={{ swiper: thumbsSwiper && !thumbsSwiper.destroyed ? thumbsSwiper : null }}
                className="swiper-main h-full w-full"
              >
                {listing.imageUrls.map((url, index) => (
                  <SwiperSlide key={url} className="h-full w-full">
                    <div className="relative w-full h-full">
                      <img
                        src={url}
                        alt={`${listing.name} – ${imageCaptions[index % imageCaptions.length]}`}
                        className="w-full h-full object-cover"
                        loading="lazy"
                      />
                      {/* Subtle caption overlay */}
                      <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 via-black/40 to-transparent flex items-center justify-center">
                        <p className="text-white text-sm font-medium">
                          {imageCaptions[index % imageCaptions.length]}
                        </p>
                      </div>
                    </div>
                  </SwiperSlide>
                ))}
              </Swiper>

              {/* Copy link button */}
              <button
                onClick={handleCopyLink}
                className="absolute top-6 right-6 z-10 bg-white/90 hover:bg-white rounded-full w-10 h-10 flex items-center justify-center shadow-lg transition-all duration-200 hover:scale-105 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
                aria-label="Copy listing link"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={1.5}
                  stroke="currentColor"
                  className="w-5 h-5 text-blue-600"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M13.19 8.688a4.5 4.5 0 011.242 7.244l-4.5 4.5a4.5 4.5 0 01-6.364-6.364l1.757-1.757m13.35-.622l1.757-1.757a4.5 4.5 0 00-6.364-6.364l-4.5 4.5a4.5 4.5 0 001.242 7.244"
                  />
                </svg>
              </button>

              {/* Link copied toast */}
              {copied && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  transition={{ type: "spring", duration: 0.3 }}
                  className="absolute top-20 right-6 z-10 bg-white/90 text-blue-700 text-sm px-3 py-1.5 rounded-lg shadow-lg font-medium"
                >
                  Link copied!
                </motion.div>
              )}
            </div>

            {/* Thumbnail Carousel (Desktop) */}
            <div className="hidden md:block px-4 pb-4">
              <Swiper
                ref={thumbsSwiperRef}
                onSwiper={setThumbsSwiper}
                spaceBetween={8}
                slidesPerView={8}
                freeMode
                watchSlidesProgress
                touchRatio={0.2}
                slideToClickedSlide
                modules={[Thumbs]}
                className="swiper-thumbs"
              >
                {listing.imageUrls.map((url, index) => (
                  <SwiperSlide key={url} className="w-20 h-14 cursor-pointer">
                    <img
                      src={url}
                      alt=""
                      className="w-full h-full object-cover rounded cursor-pointer transition-all duration-200 hover:brightness-110"
                    />
                  </SwiperSlide>
                ))}
              </Swiper>
            </div>

            {/* Dot Pagination (Mobile) */}
            <div className="md:hidden flex items-center justify-center gap-2 pb-6">
              {listing.imageUrls.map((_, index) => (
                <button
                  key={index}
                  onClick={() => mainSwiperRef.current.swiper.slideTo(index)}
                  className={`w-2 h-2 rounded-full ${
                    index === 0 ? "bg-blue-600" : "bg-gray-300"
                  }`}
                  aria-label={`Go to image ${index + 1}`}
                />
              ))}
            </div>
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="aspect-[4/3] sm:aspect-[16/9] flex items-center justify-center bg-gradient-to-r from-gray-100 to-gray-200 rounded-2xl"
          >
            <p className="text-gray-600 text-lg font-medium">No images available</p>
          </motion.div>
        )}
      </div>

      {/* Listing Details */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="container mx-auto px-4 sm:px-6 md:px-8 max-w-4xl"
      >
        <motion.div
          whileHover={{ scale: 1.01, transition: { duration: 0.2 } }}
          className="bg-white rounded-2xl shadow-xl overflow-hidden transition-all duration-200 mb-8"
        >
          <div className="p-6 md:p-8">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
              <h1 className="text-2xl sm:text-3xl font-bold text-gray-800">
                {listing.name}
              </h1>
              <div className="flex flex-wrap gap-2">
                <span className="inline-flex items-center gap-2 px-3 py-1 bg-blue-50 text-blue-700 text-sm font-semibold rounded-full border border-blue-200">
                  {listing.type === "rent" ? "For Rent" : "For Sale"}
                </span>
                {listing.offer && (
                  <span className="inline-flex items-center gap-2 px-3 py-1 bg-green-50 text-green-700 text-sm font-semibold rounded-full border border-green-200">
                    ₹ {(listing.regularPrice - listing.discountPrice).toLocaleString("en-US")} Discount
                  </span>
                )}
              </div>
            </div>
            <div className="flex items-center gap-2 mb-4 text-blue-600">
              <FaMapMarkerAlt />
              <p className="text-gray-700">{listing.address}</p>
            </div>

            {/* Price */}
            <div className="flex items-baseline gap-3 mb-5">
              <span className="text-2xl font-semibold text-blue-700">
                ₹ {listing.offer ? listing.discountPrice.toLocaleString("en-US") : listing.regularPrice.toLocaleString("en-US")}
              </span>
              {listing.type === "rent" && <span className="text-gray-500 text-sm">per month</span>}
              {listing.offer && listing.type === "sale" && (
                <span className="text-xs text-gray-400 ml-2 line-through">
                  ₹{listing.regularPrice.toLocaleString("en-US")}
                </span>
              )}
            </div>

            {/* Description */}
            <h2 className="text-xl font-semibold mb-2 text-gray-800">
              Description
            </h2>
            <p className="text-gray-600 mb-6 leading-relaxed">
              {listing.description}
            </p>

            {/* Features */}
            <div className="flex flex-wrap gap-3 mb-6">
              <span className="inline-flex items-center gap-2 px-3 py-1 bg-blue-50 border border-blue-100 rounded-full text-blue-700 font-medium">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-4 w-4 text-blue-600"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
                  />
                </svg>
                {listing.bedrooms} {listing.bedrooms === 1 ? "Bed" : "Beds"}
              </span>
              <span className="inline-flex items-center gap-2 px-3 py-1 bg-blue-50 border border-blue-100 rounded-full text-blue-700 font-medium">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-4 w-4 text-blue-600"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M8 7v8a2 2 0 002 2h6M8 7V5a2 2 0 012-2h4.586a1 1 0 01.707.293l4.414 4.414a1 1 0 01.293.707V17a2 2 0 01-2 2h-2M8 7H6a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2v-2"
                  />
                </svg>
                {listing.bathrooms} {listing.bathrooms === 1 ? "Bath" : "Baths"}
              </span>
              <span className="inline-flex items-center gap-2 px-3 py-1 bg-blue-50 border border-blue-100 rounded-full text-blue-700 font-medium">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-4 w-4 text-blue-600"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M8 16v5l4-2v1l4-2v-4m0 0h2a2 2 0 002-2v-2a2 2 0 00-2-2h-2V9h2a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2h2v3l4-2z"
                  />
                </svg>
                {listing.parking ? "Parking" : "No parking"}
              </span>
              <span className="inline-flex items-center gap-2 px-3 py-1 bg-blue-50 border border-blue-100 rounded-full text-blue-700 font-medium">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-4 w-4 text-blue-600"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4.5 20.25v-8.5A2.25 2.25 0 016.75 10h3a2.25 2.25 0 002.25 2.25h3a2.25 2.25 0 002.25-2.25v-4a2.25 2.25 0 00-2.25-2.25H6.75A2.25 2.25 0 014.5 15.75v4.5z"
                  />
                </svg>
                {listing.furnished ? "Furnished" : "Unfurnished"}
              </span>
            </div>

            {/* Contact Landlord */}
            {currentUser && listing.useRef !== currentUser._id && !contact && (
              <div className="mt-7 pt-6 border-t border-gray-200">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setContact(true)}
                  className="w-full sm:w-auto px-8 py-3 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-bold rounded-xl shadow-lg hover:shadow-xl transition-all duration-200"
                >
                  Contact Landlord
                </motion.button>
              </div>
            )}
            {contact && <Contact listing={listing} />}
          </div>
        </motion.div>
      </motion.div>
    </main>
  );
}
