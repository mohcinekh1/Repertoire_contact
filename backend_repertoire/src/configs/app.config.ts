import dotenv from "dotenv";
dotenv.config();
export const AppConfig = {
  PORT: process.env.PORT || 3000,
  NEO4J_URI: process.env.NEO4J_URI,
  NEO4J_USER: process.env.NEO4J_USER,
  NEO4J_PASSWORD: process.env.NEO4J_PASSWORD,
};
