import mongoose from "mongoose";
import { createReview, getMovieRatingStats } from "../services/reviews.js";

export const validateMovieId = (req, res, next) => {
  if (mongoose.isObjectIdOrHexString(req.params.movieId)) return next();
  const error = new Error("Geçersiz film kimliği.");
  error.status = 400;
  return next(error);
};

export const postReview = async (req, res) => {
  const data = await createReview(req.user._id, req.params.movieId, req.body);
  res.status(201).json({ data });
};

export const ratingStats = async (req, res) => {
  const data = await getMovieRatingStats(req.params.movieId);
  res.status(200).json({ data });
};
