import Joi from "joi";

export const createMovieSchema = Joi.object({
  title: Joi.string()
    .pattern(/\S/)
    .required()
    .messages({
      "string.base":
        "title String olmalıdır.",
      "string.empty":
        "title boş bırakılamaz.",
      "string.pattern.base":
        "title yalnızca boşluklardan oluşamaz.",
      "any.required":
        "title zorunludur.",
    }),

  releaseYear: Joi.number()
    .integer()
    .min(1888)
    .messages({
      "number.base":
        "releaseYear Number olmalıdır.",
      "number.integer":
        "releaseYear tam sayı olmalıdır.",
      "number.min":
        "releaseYear 1888 veya daha büyük olmalıdır.",
    }),

  voteAverage: Joi.number()
    .min(0)
    .max(10)
    .messages({
      "number.base":
        "voteAverage Number olmalıdır.",
      "number.min":
        "voteAverage 0 veya daha büyük olmalıdır.",
      "number.max":
        "voteAverage 10 veya daha küçük olmalıdır.",
    }),
}).required();

export const updateMovieSchema = Joi.object({
  title: Joi.string()
    .pattern(/\S/)
    .messages({
      "string.base":
        "title String olmalıdır.",
      "string.empty":
        "title boş bırakılamaz.",
      "string.pattern.base":
        "title yalnızca boşluklardan oluşamaz.",
    }),

  releaseYear: Joi.number()
    .integer()
    .min(1888)
    .messages({
      "number.base":
        "releaseYear Number olmalıdır.",
      "number.integer":
        "releaseYear tam sayı olmalıdır.",
      "number.min":
        "releaseYear 1888 veya daha büyük olmalıdır.",
    }),

  voteAverage: Joi.number()
    .min(0)
    .max(10)
    .messages({
      "number.base":
        "voteAverage Number olmalıdır.",
      "number.min":
        "voteAverage 0 veya daha büyük olmalıdır.",
      "number.max":
        "voteAverage 10 veya daha küçük olmalıdır.",
    }),
})
  .required()
  .min(1)
  .messages({
    "object.min":
      "Güncellemek için en az bir alan gönderilmelidir.",
  });
