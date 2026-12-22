export const errorHandler = (error, req, res, next) => {
  if (res.headersSent) {
    return next(error);
  }

  if (error.type === "entity.parse.failed") {
    return res.status(400).json({
      message: "İstek gövdesi geçerli JSON olmalıdır.",
    });
  }

  if (error.type === "entity.too.large") {
    return res.status(413).json({
      message: "İstek gövdesi izin verilen boyutu aşıyor.",
    });
  }

  if (error.code === 11000) {
    return res.status(409).json({
      message: "Bu kayıt zaten mevcut.",
    });
  }

  if (error.name === "ValidationError") {
    const errors = Object.values(error.errors).map((item) => {
      if (item.name === "CastError") {
        return `${item.path} alanı için gönderilen değer uygun türde değil.`;
      }

      return item.message;
    });

    return res.status(400).json({
      message: "Gönderilen bilgiler geçersiz.",
      errors,
    });
  }

  if (Number.isInteger(error.status) && error.status >= 400 && error.status < 500) {
    return res.status(error.status).json({ message: error.message });
  }

  if ([502, 503, 504].includes(error.status)) {
    return res.status(error.status).json({
      message: "Hizmet şu anda kullanılamıyor.",
    });
  }

  req.log?.error(
    { err: error },
    "Request işlenirken beklenmeyen hata oluştu.",
  );

  return res.status(500).json({
    message: "Sunucuda beklenmeyen bir hata oluştu.",
  });
};
