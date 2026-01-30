import mongoose from "mongoose";
import Listing from "./models/listing.model.js"; // Adjust path as needed

// 1. Connect to MongoDB
await mongoose.connect(
  "mongodb+srv://siddharthbohra5116:Sidd%40realestate@cluster0.r6lyiux.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0", // Replace if using a local DB
  { useNewUrlParser: true, useUnifiedTopology: true }
);

// 2. Sample listings (Indian cities—realistic, modern, diverse)
const sampleListings = [
  {
    name: "Luxury Apartment in Mumbai",
    description: "Spacious 3BHK with sea view, marble floors, modular kitchen, and premium amenities. Perfect for families seeking a modern, secure lifestyle.",
    address: "Marine Drive, Mumbai, Maharashtra",
    regularPrice: 8500000,
    discountPrice: 8000000,
    bathrooms: 3,
    bedrooms: 3,
    furnished: true,
    parking: true,
    type: "rent",
    offer: true,
    imageUrls: [
      "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2", // Modern Indian living room
      "https://images.unsplash.com/photo-1556912167-f556f1f39fdf", // Mumbai skyline
    ],
    useRef: "6880fd1b78e7057bd3497bd0" // Replace with your actual user ID
  },
  {
    name: "Affordable Flat in Bangalore",
    description: "Well-ventilated 2BHK in a peaceful neighborhood. Includes basic furnishings, 24/7 security, and proximity to tech parks and malls.",
    address: "Koramangala, Bangalore, Karnataka",
    regularPrice: 3200000,
    discountPrice: 3000000,
    bathrooms: 2,
    bedrooms: 2,
    furnished: true,
    parking: true,
    type: "rent",
    offer: false,
    imageUrls: [
      "https://images.unsplash.com/photo-1464037866556-6812c9d1c72e", // Bright apartment interior
    ],
    useRef: "6880fd1b78e7057bd3497bd0"
  },
  {
    name: "Modern Villa in Hyderabad",
    description: "Elegant 4BHK villa with private garden, solar panels, and modern interiors. Ideal for large families looking for luxury and space.",
    address: "Gachibowli, Hyderabad, Telangana",
    regularPrice: 12500000,
    discountPrice: 12000000,
    bathrooms: 4,
    bedrooms: 4,
    furnished: true,
    parking: true,
    type: "sale",
    offer: true,
    imageUrls: [
      "https://images.unsplash.com/photo-1580587771525-78b9dba3b914", // Spacious villa living area
      "https://images.unsplash.com/photo-1493809842364-78817add7a9e", // Modern kitchen
    ],
    useRef: "6880fd1b78e7057bd3497bd0"
  },
  {
    name: "Cozy Studio in Delhi",
    description: "Compact, fully-furnished studio for young professionals. Includes attached bath, kitchenette, and high-speed internet. Great for singles or couples.",
    address: "Saket, New Delhi",
    regularPrice: 950000,
    discountPrice: 900000,
    bathrooms: 1,
    bedrooms: 1,
    furnished: true,
    parking: false,
    type: "rent",
    offer: true,
    imageUrls: [
      "https://images.unsplash.com/photo-1493809842364-78817add7a9e", // Studio interior
    ],
    useRef: "6880fd1b78e7057bd3497bd0"
  },
  {
    name: "Penthouse with City View in Pune",
    description: "Luxury 3BHK penthouse with panoramic city views, premium finishes, and exclusive amenities. Perfect for investors or executives.",
    address: "Kalyani Nagar, Pune, Maharashtra",
    regularPrice: 22000000,
    discountPrice: 21000000,
    bathrooms: 3,
    bedrooms: 3,
    furnished: true,
    parking: true,
    type: "sale",
    offer: true,
    imageUrls: [
      "https://images.unsplash.com/photo-1512917774080-99912f3e9e53", // Modern penthouse
    ],
    useRef: "6880fd1b78e7057bd3497bd0"
  },
  {
    name: "Heritage House in Jaipur",
    description: "Beautifully restored 3BHK heritage home with courtyard, traditional décor, and modern comforts. Located in the heart of the Pink City.",
    address: "Civil Lines, Jaipur, Rajasthan",
    regularPrice: 7800000,
    discountPrice: 7500000,
    bathrooms: 3,
    bedrooms: 3,
    furnished: false,
    parking: true,
    type: "sale",
    offer: true,
    imageUrls: [
      "https://images.unsplash.com/photo-1505691723805-7e390e7db7ea", // Heritage Indian interiors
    ],
    useRef: "6880fd1b78e7057bd3497bd0"
  },
  {
    name: "Budget Hostel in Goa",
    description: "Friendly, secure hostel for students and backpackers. Dorm and private rooms, free WiFi, shared kitchen, and common lounge.",
    address: "Anjuna, Goa",
    regularPrice: 180000,
    discountPrice: 170000,
    bathrooms: 1,
    bedrooms: 1,
    furnished: false,
    parking: false,
    type: "hostel",
    offer: true,
    imageUrls: [
      "https://images.unsplash.com/photo-1551806068-1a6ca4faec2e", // Hostel room
    ],
    useRef: "6880fd1b78e7057bd3497bd0"
  },
  {
    name: "Farmhouse Retreat in Chennai",
    description: "Spacious farmhouse on the outskirts, ideal for weekend getaways or large family gatherings. Lush garden, open spaces, and rustic charm.",
    address: "East Coast Road, Chennai, Tamil Nadu",
    regularPrice: 5200000,
    discountPrice: 5000000,
    bathrooms: 2,
    bedrooms: 3,
    furnished: false,
    parking: true,
    type: "farmhouse",
    offer: true,
    imageUrls: [
      "https://images.unsplash.com/photo-1560448076-2d36bb7e2462", // Garden farmhouse
    ],
    useRef: "6880fd1b78e7057bd3497bd0"
  },
  {
    name: "Commercial Office Space in Noida",
    description: "Prime office space in a tech hub, ready for startups or SMEs. Includes reception, meeting rooms, and high-speed internet.",
    address: "Sector 62, Noida, Uttar Pradesh",
    regularPrice: 6500000,
    discountPrice: 6200000,
    bathrooms: 2,
    bedrooms: 1,
    furnished: true,
    parking: true,
    type: "commercial",
    offer: true,
    imageUrls: [
      "https://images.unsplash.com/photo-1556740738-b6a63e27c4df", // Modern office
    ],
    useRef: "6880fd1b78e7057bd3497bd0"
  },
  {
    name: "Student PG in Indore",
    description: "Clean, secure PG for students near university. Single occupancy, home-cooked meals, laundry, and study area.",
    address: "Vijay Nagar, Indore, Madhya Pradesh",
    regularPrice: 225000,
    discountPrice: 200000,
    bathrooms: 1,
    bedrooms: 1,
    furnished: true,
    parking: false,
    type: "pg",
    offer: true,
    imageUrls: [
      "https://images.unsplash.com/photo-1522708323590-c2eea5fe0c9d", // Cozy room
    ],
    useRef: "6880fd1b78e7057bd3497bd0"
  },
];

// 3. Insert sample data and disconnect
await Listing.insertMany(sampleListings);

console.log("✅ Database seeded!");
await mongoose.disconnect();
