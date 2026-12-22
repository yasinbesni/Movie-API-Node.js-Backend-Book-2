export const validateBody = (schema) => {
  return (req, res, next) => {
    const {
      error,
      value,
    } = schema.validate(
      req.body,
      {
        abortEarly: false,
        convert: false,
      },
    );

    if (error !== undefined) {
      return res.status(400).json({
        message: "Geçersiz Request Body.",
        errors: error.details.map(
          (detail) => detail.message,
        ),
      });
    }

    req.body = value;

    next();
  };
};
