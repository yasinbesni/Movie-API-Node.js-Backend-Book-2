import mongoose from "mongoose";

import { parsePaginationParams } from "../utils/parsePaginationParams.js";
import { buildMovieFilter } from "../utils/buildMovieFilter.js";
import {
  getMoviesService,
  getMyMoviesService,
  getMovieByIdService,
  createMovieService,
  updateMovieByIdService,
  deleteMovieByIdService,
} from "../services/movies.js";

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
  const movie = await createMovieService(
    req.body,
    req.user._id,
  );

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

  const updatedMovie = await updateMovieByIdService(
    movieId,
    req.user._id,
    fieldsToSet,
  );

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

  const deletedMovie = await deleteMovieByIdService(
    movieId,
    req.user._id,
  );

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

export const getMyMovies = async (req, res) => {
  const { movies, meta } = await getMyMoviesService(
    req.user._id,
    req.query,
  );

  return res.status(200).json({
    message: "Eklediğiniz filmler getirildi.",
    data: movies,
    meta,
  });
};
