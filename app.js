require("dotenv").config();

const express = require("express");
const app = express();
const PORT = process.env.PORT || 5001;

app.use(express.json());

app.use((req, res, next) => {
  console.log("exit");
  next();
});

app.listen(PORT, () => {
  console.log("Server is running om POrt 5001");
});
