import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import ListingItem from "../components/ListingItem";

export default function Search() {
  const navigate = useNavigate();
  const [sidebardata, setSidebardata] = useState({
    searchTerm: "",
    type: "all",
    parking: false,
    furnished: false,
    offer: false,
    sort: "created_at",
    order: "desc",
  });
  const [loading, setLoading] = useState(false);
  const [listings, setListings] = useState([]);
  const [showMore, setShowMore] = useState(false);

  const handleChange = (e) => {
    if (
      e.target.id === "all" ||
      e.target.id === "rent" ||
      e.target.id === "sale"
    ) {
      setSidebardata({ ...sidebardata, type: e.target.id });
    }

    if (e.target.id === "searchTerm") {
      setSidebardata({ ...sidebardata, searchTerm: e.target.value });
    }

    if (
      e.target.id === "parking" ||
      e.target.id === "furnished" ||
      e.target.id === "offer"
    ) {
      setSidebardata({
        ...sidebardata,
        [e.target.id]:
          e.target.checked || e.target.checked === "true" ? true : false,
      });
    }

    if (e.target.id === "sort_order") {
      const sort = e.target.value.split("_")[0] || "created_at";
      const order = e.target.value.split("_")[1] || "desc";
      setSidebardata({ ...sidebardata, sort, order });
    }
  };

  useEffect(() => {
    const urlParams = new URLSearchParams(location.search);
    const searchTermFromUrl = urlParams.get("searchTerm");
    const typeFromUrl = urlParams.get("type");
    const parkingFromUrl = urlParams.get("parking");
    const furnishedFromUrl = urlParams.get("furnished");
    const offerFromUrl = urlParams.get("offer");
    const sortFromUrl = urlParams.get("sort");
    const orderFromUrl = urlParams.get("order");

    if (
      searchTermFromUrl ||
      typeFromUrl ||
      parkingFromUrl ||
      furnishedFromUrl ||
      offerFromUrl ||
      sortFromUrl ||
      orderFromUrl
    ) {
      setSidebardata({
        searchTerm: searchTermFromUrl || "",
        type: typeFromUrl || "all",
        parking: parkingFromUrl === "true" ? true : false,
        furnished: furnishedFromUrl === "true" ? true : false,
        offer: offerFromUrl === "true" ? true : false,
        order: orderFromUrl || "desc",
        sort: sortFromUrl || "created_at",
      });
    }

    const fetchListings = async () => {
      setLoading(true);
      setShowMore(false);
      const searchQuery = urlParams.toString();
      const res = await fetch(`/api/listing/get?${searchQuery}`);
      const data = await res.json();

      if (data.length > 8) {
        setShowMore(true);
      }else{
        setShowMore(false);
      }
      setListings(data);
      setLoading(false);
    };

    fetchListings();
  }, [location.search]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const urlParams = new URLSearchParams();
    urlParams.set("searchTerm", sidebardata.searchTerm);
    urlParams.set("offer", sidebardata.offer);
    urlParams.set("type", sidebardata.type);
    urlParams.set("parking", sidebardata.parking);
    urlParams.set("furnished", sidebardata.furnished);
    urlParams.set("sort", sidebardata.sort);
    urlParams.set("order", sidebardata.order);
    const searchQuery = urlParams.toString();
    navigate(`/search?${searchQuery}`);
  };

  const onShowMoreClick = async () => {
    const numberOfListings = listings.length;
    const startIndex = numberOfListings;
    const urlParams = new URLSearchParams(location.search);
    urlParams.set("startIndex", startIndex);
    const searchQuery = urlParams.toString();
    const res = await fetch(`/api/listing/get?${searchQuery}`);
    const data = await res.json();
    if (data.length < 9) {
      setShowMore(false);
    }
    setListings([...listings, ...data]);
  };
  return (
    <div className="min-h-screen bg-slate-50">
      {/* Luxurious brand header */}
      <div className="bg-gradient-to-r from-blue-700 to-blue-900 px-8 py-6 md:py-10 shadow-xl text-center">
        <h1 className="text-3xl md:text-4xl font-bold text-white tracking-tight mb-2">
          Real Estate Search
        </h1>
        <p className="text-blue-100 text-lg md:text-xl">
          Find your perfect place with ease
        </p>
      </div>

      {/* Main container */}
      <div className="max-w-screen-2xl mx-auto px-4 md:px-8 py-10 flex flex-col lg:flex-row gap-8">
        {/* Filters sidebar */}
        <aside className="bg-white rounded-3xl shadow-2xl p-6 md:p-8 w-full lg:w-96 lg:sticky lg:top-10 lg:h-[calc(100vh-5rem)] lg:overflow-y-auto">
          <div className="border-b border-gray-200 pb-6 mb-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-2 gradient-text">
              Refine Your Search
            </h2>
            <p className="text-gray-600">Filter by your needs</p>
          </div>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label
                htmlFor="searchTerm"
                className="block text-sm font-semibold text-gray-700 mb-2"
              >
                Search
              </label>
              <input
                type="text"
                id="searchTerm"
                placeholder="Enter location, property name..."
                className="w-full px-5 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200"
                value={sidebardata.searchTerm}
                onChange={handleChange}
              />
            </div>

            <div>
              <legend className="block text-sm font-semibold text-gray-700 mb-2">
                Property Type
              </legend>
              <div className="space-y-2">
                <label className="flex items-center gap-3 cursor-pointer group">
                  <input
                    type="radio"
                    id="all"
                    className="rounded-full border-2 border-gray-400 group-hover:border-blue-500 bg-transparent text-blue-600 focus:ring-blue-500 focus:ring-offset-2 transition-all duration-200 w-5 h-5"
                    onChange={handleChange}
                    checked={sidebardata.type === "all"}
                  />
                  <span className="text-gray-700 group-hover:text-blue-800 transition-colors duration-200">
                    Rent & Sale
                  </span>
                </label>
                <label className="flex items-center gap-3 cursor-pointer group">
                  <input
                    type="radio"
                    id="rent"
                    className="rounded-full border-2 border-gray-400 group-hover:border-blue-500 bg-transparent text-blue-600 focus:ring-blue-500 focus:ring-offset-2 transition-all duration-200 w-5 h-5"
                    onChange={handleChange}
                    checked={sidebardata.type === "rent"}
                  />
                  <span className="text-gray-700 group-hover:text-blue-800 transition-colors duration-200">
                    Rent
                  </span>
                </label>
                <label className="flex items-center gap-3 cursor-pointer group">
                  <input
                    type="radio"
                    id="sale"
                    className="rounded-full border-2 border-gray-400 group-hover:border-blue-500 bg-transparent text-blue-600 focus:ring-blue-500 focus:ring-offset-2 transition-all duration-200 w-5 h-5"
                    onChange={handleChange}
                    checked={sidebardata.type === "sale"}
                  />
                  <span className="text-gray-700 group-hover:text-blue-800 transition-colors duration-200">
                    Sale
                  </span>
                </label>
              </div>
            </div>

            <div>
              <label className="flex items-center gap-3 cursor-pointer group">
                <input
                  type="checkbox"
                  id="offer"
                  className="rounded border-2 border-gray-400 group-hover:border-blue-500 bg-transparent text-blue-600 focus:ring-blue-500 focus:ring-offset-2 transition-all duration-200 w-5 h-5"
                  onChange={handleChange}
                  checked={sidebardata.offer}
                />
                <span className="text-gray-700 group-hover:text-blue-800 transition-colors duration-200">
                  Special Offer
                </span>
              </label>
            </div>

            <div className="border-t border-gray-200 pt-6">
              <legend className="block text-sm font-semibold text-gray-700 mb-2">
                Amenities
              </legend>
              <div className="space-y-2">
                <label className="flex items-center gap-3 cursor-pointer group">
                  <input
                    type="checkbox"
                    id="parking"
                    className="rounded border-2 border-gray-400 group-hover:border-blue-500 bg-transparent text-blue-600 focus:ring-blue-500 focus:ring-offset-2 transition-all duration-200 w-5 h-5"
                    onChange={handleChange}
                    checked={sidebardata.parking}
                  />
                  <span className="text-gray-700 group-hover:text-blue-800 transition-colors duration-200">
                    Parking
                  </span>
                </label>
                <label className="flex items-center gap-3 cursor-pointer group">
                  <input
                    type="checkbox"
                    id="furnished"
                    className="rounded border-2 border-gray-400 group-hover:border-blue-500 bg-transparent text-blue-600 focus:ring-blue-500 focus:ring-offset-2 transition-all duration-200 w-5 h-5"
                    onChange={handleChange}
                    checked={sidebardata.furnished}
                  />
                  <span className="text-gray-700 group-hover:text-blue-800 transition-colors duration-200">
                    Furnished
                  </span>
                </label>
              </div>
            </div>

            <div>
              <label
                htmlFor="sort_order"
                className="block text-sm font-semibold text-gray-700 mb-2"
              >
                Sort By
              </label>
              <select
                id="sort_order"
                className="w-full px-5 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200"
                onChange={handleChange}
                defaultValue={"created_at_desc"}
              >
                <option value="regularPrice_desc">Price high to low</option>
                <option value="regularPrice_asc">Price low to high</option>
                <option value="createdAt_asc">Newest first</option>
                <option value="createdAt_desc">Oldest first</option>
              </select>
            </div>

            <div className="border-t border-gray-200 pt-6">
              <button
                type="submit"
                className="w-full py-3 px-6 bg-gradient-to-r from-blue-700 to-blue-900 hover:from-blue-800 hover:to-blue-900 text-white rounded-xl font-bold shadow-lg hover:shadow-2xl transition-all duration-200"
              >
                Search
              </button>
            </div>
          </form>
        </aside>

        {/* Results area */}
        <div className="flex-1 bg-white rounded-3xl shadow-2xl overflow-hidden">
          <header className="bg-gradient-to-r from-blue-700 to-blue-900 px-6 py-8 text-white">
            <h1 className="text-3xl font-bold mb-2">Listing Results</h1>
            <p className="text-blue-100">
              Showing {listings.length} property{listings.length !== 1 ? "s" : ""}
            </p>
          </header>

          {/* Empty/loading states */}
          <div className="px-2 md:px-6 py-6 sm:py-8">
            {loading && (
              <div className="flex justify-center items-center py-20">
                <svg
                  className="animate-spin h-8 w-8 text-blue-700"
                  viewBox="0 0 24 24"
                >
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                  />
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
                  />
                </svg>
              </div>
            )}

            {!loading && listings.length === 0 && (
              <div className="flex flex-col items-center py-12 text-center">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={1.5}
                  stroke="currentColor"
                  className="w-16 h-16 text-gray-400 mb-4"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z"
                  />
                </svg>
                <p className="text-xl font-medium text-gray-700 mb-2">
                  No listings match your search
                </p>
                <p className="text-gray-500 max-w-md">
                  Try adjusting your filters for more options.
                </p>
              </div>
            )}

            {/* Card grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {!loading &&
                listings.map((listing) => (
                  <ListingItem
                    key={listing._id}
                    listing={listing}
                    className="hover:transform hover:scale-[1.02] transition-all duration-200 hover:shadow-lg"
                  />
                ))}
            </div>

            {/* Show more */}
            {showMore && (
              <div className="flex justify-center py-10">
                <button
                  onClick={onShowMoreClick}
  disabled={loading}
  className="px-8 py-3 bg-gradient-to-r from-blue-700 to-blue-900 text-white rounded-xl font-bold shadow-lg hover:shadow-2xl transition-all duration-200"
>
  {loading ? (
    <svg className="animate-spin h-6 w-6 text-white mx-auto" viewBox="0 0 24 24">
      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z" />
    </svg>
  ) : (
    "Show More"
  )}
</button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}