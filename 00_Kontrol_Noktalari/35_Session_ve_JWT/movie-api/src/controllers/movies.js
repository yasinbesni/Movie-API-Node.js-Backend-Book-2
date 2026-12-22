import mongoose from "mongoose";

import { Movie } from "../db/models/movie.js";

import { parsePaginationParams } from "../utils/parsePaginationParams.js";
import { buildMovieFilter } from "../utils/buildMovieFilter.js";
import { getMoviesService, getMovieByIdService } from "../services/movies.js";

export const getMovies = async (
  req,
  res,
) => {
  const {
    page,
    limit,
  } = parsePaginationParams(req.query);

  const {
    filter,
    error,
  } = buildMovieFilter(req.query);

  if (error !== null) {
    return res.status(400).json({
      message: error,
    });
  }

  const result = await getMoviesService({
    filter,
    page,
    limit,
  });

  res.status(200).json({
    message: "Filmler getirildi.",
    data: result.movies,
    meta: {
      page,
      limit,
      totalItems: result.totalItems,
      totalPages: result.totalPages,
      hasNext: result.hasNext,
      hasPrevious: result.hasPrevious,
    },
  });
};

export const getMovieById = async (req, res) => {
  const { movieId } = req.params;

  if (!mongoose.isObjectIdOrHexString(movieId)) {
    return res.status(400).json({
      message: "Geçersiz film _id değeri.",
    });
  }

  const movie = await getMovieByIdService(movieId);

  if (movie === null) {
    return res.status(404).json({
      message: "Film bulunamadı.",
    });
  }

  res.status(200).json({
    message: "Film getirildi.",
    data: movie,
  });
};

export const createMovie = async (req, res) => {
  const {
    title,
    releaseYear,
    voteAverage,
  } = req.body;

  const movie = new Movie({
    title,
    releaseYear,
    voteAverage,
  });

  await movie.save();

  res.status(201).json({
    message: "Film oluşturuldu.",
    data: movie,
  });
};

export const updateMovieById = async (req, res) => {
  const { movieId } = req.params;

  if (!mongoose.isObjectIdOrHexString(movieId)) {
    return res.status(400).json({
      message: "Geçersiz film kimliği.",
    });
  }

  const {
    title,
    releaseYear,
    voteAverage,
  } = req.body;

  const fieldsToSet = {};

  if (title !== undefined) {
    fieldsToSet.title = title;
  }

  if (releaseYear !== undefined) {
    fieldsToSet.releaseYear = releaseYear;
  }

  if (voteAverage !== undefined) {
    fieldsToSet.voteAverage = voteAverage;
  }

  const updatedMovie = await Movie.findByIdAndUpdate(
    movieId,
    { $set: fieldsToSet },
    { returnDocument: "after" },
  ).exec();

  if (updatedMovie === null) {
    return res.status(404).json({
      message: "Film bulunamadı.",
    });
  }

  res.status(200).json({
    message: "Film güncellendi.",
    data: updatedMovie,
  });
};

export const deleteMovieById = async (req, res) => {
  const { movieId } = req.params;

  if (!mongoose.isObjectIdOrHexString(movieId)) {
    return res.status(400).json({
      message: "Geçersiz film kimliği.",
    });
  }

  const deletedMovie =
    await Movie.findByIdAndDelete(movieId);

  if (deletedMovie === null) {
    return res.status(404).json({
      message: "Film bulunamadı.",
    });
  }

  res.status(200).json({
    message: "Film silindi.",
    data: deletedMovie,
  });
};
