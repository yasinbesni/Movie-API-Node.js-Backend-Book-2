import { env } from "./config/env.js";
import { initMongoConnection } from "./db/initMongoConnection.js";
import { logger } from "./logging/logger.js";
import { app } from "./server.js";

const startServer = async () => {
  try {
    await initMongoConnection();

    const server = app.listen(
      env.port,
      "0.0.0.0",
      () => {
        logger.info(
          { port: env.port },
          "Server çalışmaya başladı.",
        );
      },
    );

    server.on("error", (error) => {
      logger.fatal({ err: error }, "Server dinlemeye başlayamadı.");
      process.exit(1);
    });
  } catch (error) {
    logger.fatal({ err: error }, "MongoDB bağlantısı kurulamadı.");
    process.exit(1);
  }
};

startServer();
