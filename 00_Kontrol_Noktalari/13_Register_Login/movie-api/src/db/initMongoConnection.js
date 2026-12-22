import mongoose from "mongoose";

import { env } from "../config/env.js";

export const initMongoConnection = async () => {
  await mongoose.connect(env.mongodbUrl);
};
