import { Sequelize } from "sequelize";
import config from "./config.js";

const env = process.env.NODE_ENV || "development";

const dbConfig = config[env];

if (!dbConfig) {
  throw new Error(
    `❌ Database configuration for environment '${env}' not found.`,
  );
}

const sequelize = new Sequelize(
  dbConfig.database,
  dbConfig.username,
  dbConfig.password,
  {
    host: dbConfig.host,
    dialect: dbConfig.dialect,
    port: dbConfig.port,
    dialectOptions: dbConfig.dialectOptions,
    logging: false,
  },
);

try {
  await sequelize.authenticate();
  console.log(
    "✅ Connection to the CONTACTS database established successfully.",
  );
} catch (error) {
  console.error("❌ Unable to connect to the database  CONTACTS:", error);
  throw error;
}

export default sequelize;
