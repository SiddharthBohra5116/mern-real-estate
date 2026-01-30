import Listing from "../models/listing.model.js";
import { errorHandler } from "../utils/error.js";
import { GoogleGenerativeAI } from "@google/generative-ai";
import dotenv from "dotenv";
dotenv.config();

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

export const createListing = async (req, res, next) => {
  try {
    const listing = await Listing.create(req.body);
    return res.status(201).json(listing);
  } catch (error) {
    next(error);
  }
};

export const deleteListing = async (req, res, next) => {
  const listing = await Listing.findById(req.params.id);
  if (!listing) {
    return next(errorHandler(404, "Listing not found"));
  }
  if (req.user.id !== listing.useRef) {
    return next(errorHandler(401, "You can only delete your own listings"));
  }
  try {
    await Listing.findByIdAndDelete(req.params.id);
    res.status(200).json("Listing has been deleted");
  } catch (error) {
    next(error);
  }
};

export const updateListing = async (req, res, next) => {
  const listing = await Listing.findById(req.params.id);
  if (!listing) {
    return next(errorHandler(404, "Listing not found"));
  }
  if (req.user.id !== listing.useRef) {
    return next(errorHandler(401, "You can only delete your own listings"));
  }
  try {
    const updatedListing = await Listing.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    res.status(200).json(updatedListing);
  } catch (error) {
    next(error);
  }
};

export const getListing = async (req, res, next) => {
  try {
    const listing = await Listing.findById(req.params.id);
    if (!listing) {
      return next(errorHandler(404, "Listing not found"));
    }
    res.status(200).json(listing);
  } catch (error) {
    next(error);
  }
};

export const getListings = async (req, res, next) => {
  try {
    const limit = parseInt(req.query.limit) || 9;
    const startIndex = parseInt(req.query.startIndex) || 0;
    const searchTerm = req.query.searchTerm || "";
    const sort = req.query.sort || "createdAt";
    const order = req.query.order === "asc" ? 1 : -1;

    // Type: if undefined or "all", show both "sale" and "rent"
    let type = req.query.type;
    if (type === undefined || type === "all") {
      type = { $in: ["sale", "rent"] };
    }

    // Initialize query object
    const query = {
      name: { $regex: searchTerm, $options: "i" },
      type,
    };

    // Only add offer/furnished/parking to query if explicitly true
    if (req.query.offer === "true") {
      query.offer = true;
    }
    if (req.query.furnished === "true") {
      query.furnished = true;
    }
    if (req.query.parking === "true") {
      query.parking = true;
    }

    // Execute query with pagination and sort
    const listings = await Listing.find(query)
      .sort({ [sort]: order })
      .limit(limit)
      .skip(startIndex);

    return res.status(200).json(listings);
  } catch (error) {
    next(error);
  }
};

export const generateDescription = async (req, res, next) => {
  try {
    const { prompt } = req.body;
    const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });
    const generationConfig = {
      temperature: 0.7,
      maxOutputTokens: 200,
    };
    const result = await model.generateContent({
      contents: [
        {
          role: "user",
          parts: [
            {
              text: `
                Generate a compelling real estate listing description based on these details:
                - ${prompt}
                Keep it professional, highlight key features, and make it engaging for potential buyers/renters.
                Length: 3-5 sentences max.
              `,
            },
          ],
        },
      ],
      generationConfig,
    });

    const text = result.response.text();
    res.status(200).json({ description: text });
  } catch (error) {
    next(error);
  }
};
