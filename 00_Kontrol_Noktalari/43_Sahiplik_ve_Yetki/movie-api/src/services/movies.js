import { parsePaginationParams } from "../utils/parsePaginationParams.js";
import { Movie } from "../db/models/movie.js";

import {
  calculatePaginationData,
} from "../utils/calculatePaginationData.js";

export const getMoviesService = async ({
  filter,
  page,
  limit,
}) => {
  const skip = (page - 1) * limit;

  const countQuery =
    Movie.countDocuments(filter);

  const moviesQuery = Movie.find(filter)
    .forMovieList()
    .populate({
      path: "director",
      select: {
        name: 1,
        _id: 0,
      },
    })
    .skip(skip)
    .limit(limit)
    .lean();

  const totalItems =
    await countQuery.exec();

  const movies =
    await moviesQuery.exec();

  const {
    totalPages,
    hasNext,
    hasPrevious,
  } = calculatePaginationData(
    totalItems,
    limit,
    page,
  );

  return {
    movies,
    totalItems,
    totalPages,
    hasNext,
    hasPrevious,
  };
};

export const getMovieByIdService = async (
  movieId,
) => {
  return Movie.findById(movieId)
    .populate({
      path: "director",
      select: {
        name: 1,
        birthYear: 1,
        country: 1,
        _id: 0,
      },
    })
    .exec();
};

export const createMovieService = async (payload, userId) => {
  const movie = new Movie({
    title: payload.title,
    releaseYear: payload.releaseYear,
    voteAverage: payload.voteAverage,
    owner: userId,
  });

  await movie.save();
  return movie;
};

export const updateMovieByIdService = async (
  movieId,
  userId,
  payload,
) => {
  return Movie.findOneAndUpdate(
    { _id: movieId, owner: userId },
    { $set: payload },
    { returnDocument: "after", runValidators: true },
  ).exec();
};

export const deleteMovieByIdService = async (
  movieId,
  userId,
) => {
  return Movie.findOneAndDelete({
    _id: movieId,
    owner: userId,
  }).exec();
};

export const getMyMoviesService = async (userId, query) => {
  const { page, limit } = parsePaginationParams(query);
  const filter = { owner: userId };
  const skip = (page - 1) * limit;

  const [totalItems, movies] = await Promise.all([
    Movie.countDocuments(filter).exec(),
    Movie.find(filter)
      .forMovieList()
      .skip(skip)
      .limit(limit)
      .lean()
      .exec(),
  ]);

  const pagination = calculatePaginationData(totalItems, limit, page);

  return {
    movies,
    meta: { page, limit, totalItems, ...pagination },
  };
};
