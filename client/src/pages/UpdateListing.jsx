import {
  getDownloadURL,
  getStorage,
  ref,
  uploadBytesResumable,
} from "firebase/storage";
import React, { useEffect, useState } from "react";
import { app } from "../firebase";
import { useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";

export default function UpdateListing() {
  const navigate = useNavigate();
  const params = useParams();
  const { currentUser } = useSelector((state) => state.user);
  const [files, setFiles] = useState([]);
  const [formData, setFormData] = useState({
    imageUrls: [],
    name: "",
    address: "",
    description: "",
    regularPrice: 50,
    discountPrice: 0,
    bathrooms: 1,
    bedrooms: 1,
    furnished: false,
    parking: false,
    type: "rent",
    offer: false,
  });
  const [imageUploadError, setImageUploadError] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchListing = async () => {
      const listingId = params.listingId;
      const res = await fetch(`/api/listing/get/${listingId}`, {
        method: "GET",
      });
      const data = await res.json();
      if (data.success === false) {
        console.log(data.message);
      }
      setFormData(data);
    };
    fetchListing();
  }, [params.listingId]);

  const handleImageSubmit = (e) => {
    if (files.length > 0 && files.length + formData.imageUrls.length < 7) {
      setUploading(true);
      setImageUploadError(false);
      const promises = [];
      for (let i = 0; i < files.length; i++) {
        promises.push(storeImage(files[i]));
      }
      Promise.all(promises)
        .then((urls) => {
          setFormData({
            ...formData,
            imageUrls: formData.imageUrls.concat(urls),
          });
          setImageUploadError(false);
          setUploading(false);
        })
        .catch((err) => {
          setImageUploadError("Image upload failed. 2MB max per image");
          setUploading(false);
        });
    } else {
      setImageUploadError("You can only upload 6 images per listing");
      setUploading(false);
    }
  };

  const storeImage = async (file) => {
    return new Promise((resolve, reject) => {
      const storage = getStorage(app);
      const fileName = new Date().getTime() + file.name;
      const storageRef = ref(storage, fileName);
      const uploadTask = uploadBytesResumable(storageRef, file);
      uploadTask.on(
        "state_changed",
        (snapshot) => {
          const progress =
            (snapshot.bytesTransferred / snapshot.totalBytes) * 100;
          console.log(`Upload is ${progress}% done`);
        },
        (error) => {
          reject(error);
        },
        () => {
          getDownloadURL(uploadTask.snapshot.ref).then((downloadURL) => {
            resolve(downloadURL);
          });
        }
      );
    });
  };

  const handleRemoveImage = (index) => {
    setFormData({
      ...formData,
      imageUrls: formData.imageUrls.filter((_, i) => i !== index),
    });
  };

  const handleChange = (e) => {
    if (e.target.id === "sale" || e.target.id === "rent") {
      setFormData({
        ...formData,
        type: e.target.id,
      });
    }
    if (
      e.target.id === "parking" ||
      e.target.id === "furnished" ||
      e.target.id === "offer"
    ) {
      setFormData({
        ...formData,
        [e.target.id]: e.target.checked,
      });
    }
    if (
      e.target.type === "number" ||
      e.target.type === "text" ||
      e.target.type === "textarea"
    ) {
      setFormData({
        ...formData,
        [e.target.id]: e.target.value,
      });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (formData.imageUrls.length < 1)
        return setError("You must upload at least 1 image!");
      if (formData.regularPrice < formData.discountPrice)
        return setError("Regular price cannot be lower than Discount price");
      setLoading(true);
      setError(false);
      const res = await fetch(`/api/listing/update/${params.listingId}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ ...formData, useRef: currentUser._id }),
      });
      const data = await res.json();
      setLoading(false);
      if (data.success === false) {
        setError(data.message);
      }
      navigate(`/listing/${data._id}`);
    } catch (error) {
      setError(error.message);
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-64px)] bg-slate-50 px-4 flex items-center justify-center">
      <div className="w-full max-w-4xl mx-auto bg-white rounded-2xl shadow-lg overflow-hidden p-6 sm:p-8">
        <h1 className="text-2xl sm:text-3xl font-bold text-center mb-6 gradient-text">
          Update Listing
        </h1>
        <form onSubmit={handleSubmit} className="flex flex-col gap-8 sm:flex-row">
          {/* Left (Field inputs) */}
          <div className="flex-1 space-y-6">
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
                Name
              </label>
              <input
                type="text"
                placeholder="Name"
                className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200"
                id="name"
                maxLength="62"
                minLength="10"
                required
                onChange={handleChange}
                value={formData.name}
              />
            </div>
            <div>
              <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-1">
                Description
              </label>
              <textarea
                placeholder="Description"
                className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 min-h-[120px] resize-y"
                id="description"
                required
                onChange={handleChange}
                value={formData.description}
              />
            </div>
            <div>
              <label htmlFor="address" className="block text-sm font-medium text-gray-700 mb-1">
                Address
              </label>
              <input
                type="text"
                placeholder="Address"
                className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200"
                id="address"
                required
                onChange={handleChange}
                value={formData.address}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Type
              </label>
              <div className="flex flex-wrap gap-3">
                <label className="inline-flex items-center">
                  <input
                    type="checkbox"
                    id="all"
                    className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                    onChange={handleChange}
                    checked={formData.type === "all"}
                  />
                  <span className="ml-2 text-sm text-gray-700">Rent & Sale</span>
                </label>
                <label className="inline-flex items-center">
                  <input
                    type="checkbox"
                    id="rent"
                    className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                    onChange={handleChange}
                    checked={formData.type === "rent"}
                  />
                  <span className="ml-2 text-sm text-gray-700">Rent</span>
                </label>
                <label className="inline-flex items-center">
                  <input
                    type="checkbox"
                    id="sale"
                    className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                    onChange={handleChange}
                    checked={formData.type === "sale"}
                  />
                  <span className="ml-2 text-sm text-gray-700">Sale</span>
                </label>
                <label className="inline-flex items-center">
                  <input
                    type="checkbox"
                    id="offer"
                    className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                    onChange={handleChange}
                    checked={formData.offer}
                  />
                  <span className="ml-2 text-sm text-gray-700">Offer</span>
                </label>
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Amenities
              </label>
              <div className="flex flex-wrap gap-3">
                <label className="inline-flex items-center">
                  <input
                    type="checkbox"
                    id="parking"
                    className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                    onChange={handleChange}
                    checked={formData.parking}
                  />
                  <span className="ml-2 text-sm text-gray-700">Parking</span>
                </label>
                <label className="inline-flex items-center">
                  <input
                    type="checkbox"
                    id="furnished"
                    className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                    onChange={handleChange}
                    checked={formData.furnished}
                  />
                  <span className="ml-2 text-sm text-gray-700">Furnished</span>
                </label>
              </div>
            </div>
            <div className="flex flex-wrap gap-4">
              <div className="flex flex-col gap-1">
                <label htmlFor="bedrooms" className="block text-sm font-medium text-gray-700">
                  Beds
                </label>
                <input
                  type="number"
                  id="bedrooms"
                  min="1"
                  max="10"
                  required
                  className="px-4 py-2 rounded-xl border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200"
                  onChange={handleChange}
                  value={formData.bedrooms}
                />
              </div>
              <div className="flex flex-col gap-1">
                <label htmlFor="bathrooms" className="block text-sm font-medium text-gray-700">
                  Baths
                </label>
                <input
                  type="number"
                  id="bathrooms"
                  min="1"
                  max="10"
                  required
                  className="px-4 py-2 rounded-xl border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200"
                  onChange={handleChange}
                  value={formData.bathrooms}
                />
              </div>
              <div className="flex flex-col gap-1">
                <label htmlFor="regularPrice" className="block text-sm font-medium text-gray-700">
                  Regular Price
                </label>
                <input
                  type="number"
                  id="regularPrice"
                  min="50"
                  max="1000000"
                  required
                  className="px-4 py-2 rounded-xl border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200"
                  onChange={handleChange}
                  value={formData.regularPrice}
                />
                {formData.type === "rent" && (
                  <span className="text-xs text-gray-500">₹ / month</span>
                )}
              </div>
              {formData.offer && (
                <div className="flex flex-col gap-1">
                  <label htmlFor="discountPrice" className="block text-sm font-medium text-gray-700">
                    Discount Price
                  </label>
                  <input
                    type="number"
                    id="discountPrice"
                    min="50"
                    max="1000000"
                    required
                    className="px-4 py-2 rounded-xl border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200"
                    onChange={handleChange}
                    value={formData.discountPrice}
                  />
                  {formData.type === "rent" && (
                    <span className="text-xs text-gray-500">₹ / month</span>
                  )}
                </div>
              )}
            </div>
          </div>
          {/* Right (Images, update button, errors) */}
          <div className="flex-1 space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Images: <span className="text-gray-500">First image = cover (max 6)</span>
              </label>
              <div className="flex gap-3 mt-2">
                <input
                  onChange={(e) => setFiles(e.target.files)}
                  className="px-4 py-3 rounded-l-xl border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 w-full"
                  type="file"
                  id="images"
                  accept="image/*"
                  multiple
                />
                <button
                  type="button"
                  onClick={handleImageSubmit}
                  disabled={uploading}
                  className={`px-5 py-3 rounded-r-xl bg-green-600 hover:bg-green-700 text-white font-medium transition-all duration-200 shadow-sm hover:shadow-md ${
                    uploading ? "opacity-70 cursor-not-allowed" : ""
                  }`}
                >
                  {uploading ? "Uploading..." : "Upload"}
                </button>
              </div>
              {imageUploadError && (
                <p className="mt-2 text-red-600 bg-red-50 p-2 rounded-lg text-sm text-center">
                  {imageUploadError}
                </p>
              )}
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {formData.imageUrls.map((url, index) => (
                <div
                  key={index}
                  className="border-2 border-gray-200 rounded-lg overflow-hidden relative group"
                >
                  <img
                    src={url}
                    alt="listing image"
                    className="w-full h-24 object-cover"
                  />
                  <button
                    type="button"
                    onClick={() => handleRemoveImage(index)}
                    className="absolute top-1 right-1 bg-red-600 hover:bg-red-700 text-white rounded-full w-7 h-7 flex items-center justify-center opacity-0 group-hover:opacity-100 transition duration-200 shadow-lg"
                    title="Remove image"
                  >
                    ✕
                  </button>
                </div>
              ))}
            </div>
            <button
              type="submit"
              disabled={loading || uploading}
              className={`w-full py-3 px-6 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white rounded-xl font-semibold transition-all duration-200 shadow-md hover:shadow-lg ${
                loading || uploading ? "opacity-70 cursor-not-allowed" : ""
              }`}
            >
              {loading ? (
                <span className="inline-flex items-center justify-center">
                  <svg
                    className="animate-spin h-5 w-5 mr-2 text-white"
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
                  Updating...
                </span>
              ) : (
                "Update Listing"
              )}
            </button>
            {error && (
              <p className="mt-4 text-red-600 bg-red-50 p-3 rounded-lg text-sm text-center">
                {error}
              </p>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}
