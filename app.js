require("dotenv").config();

const express = require("express");
const authRouter = require("./routes/auth.route");
const app = express();

app.use(express.json());

app.use("/api/auth", authRouter);
app.get("/health", (req, res) => {
  return res.status(200).json({
    success: true,
    message: "Server is Working",
  });
});
app.use((req, res, next) => {
  console.log("exit");
  next();
});

module.exports = app;
