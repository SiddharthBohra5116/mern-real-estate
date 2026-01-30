import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/autoplay';
import ListingItem from '../components/ListingItem';
import { motion } from 'framer-motion';

export default function Home() {
  // State for each category, loading, and error
  const [offerListings, setOfferListings] = useState(null);
  const [offerLoading, setOfferLoading] = useState(false);
  const [offerError, setOfferError] = useState(false);
  const [saleListings, setSaleListings] = useState(null);
  const [saleLoading, setSaleLoading] = useState(false);
  const [saleError, setSaleError] = useState(false);
  const [rentListings, setRentListings] = useState(null);
  const [rentLoading, setRentLoading] = useState(false);
  const [rentError, setRentError] = useState(false);

  // Helper: Fetch and handle state for any listing type
  const fetchListings = async (url, setData, setLoading, setError) => {
    setLoading(true);
    setError(false);
    try {
      const res = await fetch(url);
      const data = await res.json();
      if (!data || !Array.isArray(data)) throw new Error('No data');
      setData(data);
    } catch (error) {
      setError(true);
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  // Sequential fetch: offers -> rent -> sale
  useEffect(() => {
    const loadAll = async () => {
      await fetchListings(
        '/api/listing/get?offer=true&limit=4',
        setOfferListings,
        setOfferLoading,
        setOfferError
      );
      await fetchListings(
        '/api/listing/get?type=rent&limit=4',
        setRentListings,
        setRentLoading,
        setRentError
      );
      await fetchListings(
        '/api/listing/get?type=sale&limit=4',
        setSaleListings,
        setSaleLoading,
        setSaleError
      );
    };
    loadAll();
  }, []);

  // Skeleton card for loading grids
  const SkeletonCard = () => (
    <div className="bg-gray-100 animate-pulse rounded-xl overflow-hidden h-80" />
  );

  // Render a section: title, link, grid of listings (or loading/error/empty)
  const Section = ({ title, link, listings, loading, error }) => (
    <section className="space-y-4">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl md:text-3xl font-bold gradient-text">{title}</h2>
        <Link
          to={link}
          className="flex items-center gap-2 text-blue-700 hover:text-blue-900 font-semibold transition-all duration-200"
        >
          <span>Explore more</span>
          <span className="inline-block group-hover:translate-x-1 transition-transform duration-200">
            &rarr;
          </span>
        </Link>
      </div>
      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {[...Array(4)].map((_, i) => (
            <SkeletonCard key={i} />
          ))}
        </div>
      ) : error ? (
        <div className="bg-red-50 rounded-xl p-6 text-center">
          <p className="text-red-700 font-medium">Error loading {title.toLowerCase()}</p>
        </div>
      ) : listings && listings.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {listings.map((listing) => (
            <motion.div
              key={listing._id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
            >
              <ListingItem listing={listing} />
            </motion.div>
          ))}
        </div>
      ) : (
        <div className="bg-gray-50 rounded-xl p-6 text-center">
          <p className="text-gray-600 font-medium">No {title.toLowerCase()} found</p>
        </div>
      )}
    </section>
  );

  // Hero carousel with loading/empty/error states
  const HeroCarousel = ({ listings, loading, error }) => {
    if (loading) return (
      <div className="relative max-w-6xl mx-auto rounded-2xl overflow-hidden shadow-2xl mt-12">
        <div className="w-full h-[300px] sm:h-[380px] md:h-[480px] lg:h-[560px] flex items-center justify-center bg-gray-100 animate-pulse">
          <svg
            className="animate-spin h-12 w-12 text-blue-600"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
          >
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z" />
          </svg>
        </div>
      </div>
    );
    if (error) return (
      <div className="relative max-w-6xl mx-auto rounded-2xl overflow-hidden shadow-2xl mt-12 bg-red-50">
        <div className="w-full h-[300px] sm:h-[380px] md:h-[480px] lg:h-[560px] flex items-center justify-center">
          <p className="text-lg font-medium text-red-700">Error loading featured offers</p>
        </div>
      </div>
    );
    if (!listings || listings.length === 0) return (
      <div className="relative max-w-6xl mx-auto rounded-2xl overflow-hidden shadow-2xl mt-12">
        <div className="w-full h-[300px] sm:h-[380px] md:h-[480px] lg:h-[560px] flex items-center justify-center bg-gradient-to-r from-gray-200 to-gray-100">
          <p className="text-xl font-medium text-gray-600">No featured offers</p>
        </div>
      </div>
    );
    return (
      <div className="relative max-w-6xl mx-auto rounded-2xl overflow-hidden shadow-2xl mt-12 bg-white/20 backdrop-blur-sm border border-gray-100/30">
        <Swiper
          modules={[Navigation, Autoplay]}
          navigation
          autoplay={{ delay: 5000 }}
          loop
          className="w-full"
        >
          {listings.map((listing) => (
            <SwiperSlide key={listing._id}>
              <div
                style={{
                  background: `url(${listing.imageUrls[0]}) center/cover no-repeat`,
                }}
                className="h-[300px] sm:h-[380px] md:h-[480px] lg:h-[560px] w-full"
                role="img"
                aria-label={`Property: ${listing.name}, ${listing.address}`}
              >
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex items-end p-8">
                  <div className="text-white space-y-2 backdrop-blur-sm bg-black/10 rounded-xl px-4 py-3 max-w-lg">
                    <h3 className="text-xl sm:text-2xl lg:text-3xl font-bold">{listing.name}</h3>
                    <p className="text-base sm:text-lg text-blue-100">{listing.address}</p>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-blue-100">
      {/* Hero Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className="flex flex-col justify-center gap-6 px-4 py-16 sm:px-6 md:px-8 lg:px-12 xl:px-16 max-w-6xl mx-auto"
      >
        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-gray-800 leading-tight">
          Find your next{' '}
          <span className="bg-gradient-to-r from-blue-600 to-blue-800 text-transparent bg-clip-text">
            perfect
          </span>{' '}
          <br />
          place with ease
        </h1>
        <p className="text-gray-600 md:text-lg max-w-2xl">
          Real Estate is the best place to find your next perfect home. We have a
          wide range of properties for you to choose from—from cozy rentals to
          dream homes.
        </p>
        <Link
          to="/search"
          className="inline-flex items-center justify-center px-6 py-3 bg-gradient-to-r from-blue-600 to-blue-800 text-white rounded-xl font-bold shadow-lg hover:shadow-xl hover:scale-[1.02] transition-all duration-300 self-start mt-6"
        >
          Get Started
        </Link>
      </motion.div>

      {/* Swiper Slider */}
      <HeroCarousel
        listings={offerListings}
        loading={offerLoading}
        error={offerError}
      />

      {/* Listings Grid */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-12 flex flex-col gap-12">
        <Section
          title="Featured Offers"
          link="/search?offer=true"
          listings={offerListings}
          loading={offerLoading}
          error={offerError}
        />
        <Section
          title="Places for Rent"
          link="/search?type=rent"
          listings={rentListings}
          loading={rentLoading}
          error={rentError}
        />
        <Section
          title="Places for Sale"
          link="/search?type=sale"
          listings={saleListings}
          loading={saleLoading}
          error={saleError}
        />
      </div>
    </div>
  );
}