require("dotenv").config();
const app = require("./app");

const connectDB = require("./config/db");

const PORT = process.env.PORT || 5001;

connectDB()
  .then(() => {
    app.listen(PORT, () => {
      console.log("Server is running on PORT 5001");
    });
  })
  .catch((err) => {
    console.error("Database connection failed", err);
    process.exit(1);
  });
