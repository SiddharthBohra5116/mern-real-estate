import { Link } from "react-router-dom";
import { MdLocationOn } from "react-icons/md";

export default function ListingItem({ listing }) {
  return (
    <div className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl group transition-all duration-300 hover:-translate-y-1">
      <Link
        to={`/listing/${listing._id}`}
        className="h-full flex flex-col"
        aria-label={`View ${listing.name} in ${listing.address}`}
      >
        {/* Image: Fixed aspect ratio container */}
        <div className="relative pb-[75%] overflow-hidden bg-gray-50">
          {listing.imageUrls?.[0] ? (
            <img
              src={listing.imageUrls[0]}
              alt={`${listing.name}, ${listing.address}`}
              className="absolute inset-0 w-full h-full object-cover transition-all duration-500 group-hover:scale-105"
            />
          ) : (
            <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-t from-gray-100 to-gray-50">
              <span className="text-gray-400 font-medium">No image</span>
            </div>
          )}
          {/* "Offer" or "For Rent/Sale" badge */}
          <div className="absolute top-3 right-3 z-[2]">
            <span
              className={`inline-flex items-center gap-1 px-3 py-1.5 text-xs font-bold rounded-full ${
                listing.offer
                  ? "bg-green-50/90 border-green-200 text-green-700"
                  : "bg-blue-50/90 border-blue-200 text-blue-700"
              } backdrop-blur-sm border border-opacity-60 shadow-sm`}
            >
              {listing.offer ? "Special Offer" : listing.type === "rent" ? "For Rent" : "For Sale"}
            </span>
          </div>
        </div>

        {/* Card body: Title, address, price, features */}
        <div className="p-5 flex flex-col flex-1 min-h-[140px]">
          <h3 className="text-xl font-bold text-gray-800 mb-2 truncate">
            {listing.name}
          </h3>
          <div className="flex items-center gap-2 mb-2.5">
            <MdLocationOn className="text-blue-600 w-4 h-4 flex-shrink-0" />
            <p className="text-gray-600 truncate text-sm md:text-[0.95rem] leading-relaxed">
              {listing.address}
            </p>
          </div>
          <p className="text-gray-600 text-sm mb-4 line-clamp-2 leading-snug">
            {listing.description || "No description available"}
          </p>

          {/* Price */}
          <div
            className={`inline-flex items-center gap-1 mb-4 ${
              listing.offer && listing.type === "sale" ? "items-center" : ""
            }`}
          >
            <span className="text-lg lg:text-xl font-semibold text-blue-600">
              ₹
              {listing.offer
                ? listing.discountPrice.toLocaleString("en-US")
                : listing.regularPrice.toLocaleString("en-US")}
            </span>
            {listing.type === "rent" && (
              <span className="text-xs sm:text-sm text-gray-500">/month</span>
            )}
            {listing.offer && listing.type === "sale" && (
              <span className="text-xs text-gray-400 ml-2.5 line-through">
                ₹{listing.regularPrice.toLocaleString("en-US")}
              </span>
            )}
          </div>

          {/* Features as always-visible pills */}
          <div className="flex flex-wrap gap-2 mt-auto">
            <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm text-blue-800 font-medium px-2.5 py-1 bg-blue-50 rounded-full border border-blue-100">
              {listing.bedrooms > 1 ? `${listing.bedrooms} Beds` : `${listing.bedrooms} Bed`}
            </span>
            <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm text-blue-800 font-medium px-2.5 py-1 bg-blue-50 rounded-full border border-blue-100">
              {listing.bathrooms > 1 ? `${listing.bathrooms} Baths` : `${listing.bathrooms} Bath`}
            </span>
            <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm text-blue-800 font-medium px-2.5 py-1 bg-blue-50 rounded-full border border-blue-100">
              {listing.parking ? "Parking" : "No parking"}
            </span>
            <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm text-blue-800 font-medium px-2.5 py-1 bg-blue-50 rounded-full border border-blue-100">
              {listing.furnished ? "Furnished" : "Unfurnished"}
            </span>
          </div>
        </div>
      </Link>
    </div>
  );
}
