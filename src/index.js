import startServer from "./server.js";
import sequelize from "../config/db.js";

const bootstrap = async () => {
  try {
    await sequelize.authenticate();
    console.log("✅ Database connection successful, starting server...");

    startServer();
  } catch (error) {
    console.error(
      "❌ Failed to connect to the database. Server NOT started.",
      error,
    );
    process.exit(1);
  }
};

bootstrap();
