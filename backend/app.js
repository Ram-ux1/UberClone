const dotenv = require("dotenv");
dotenv.config();
const express = require("express");
const cors = require("cors");
const app = express();
const cookieParser = require("cookie-parser");
const connectDB = require("./db/db");
const userRouter = require("./routes/user.routes")
const captainRouter = require("./routes/captain.routes")


app.use(express.json());

app.use(cors());
app.use(cookieParser());

// Connect to MongoDB
connectDB();

app.get("/", (req, res) => {
  res.send("Hello, World!");
});

app.use("/api/users", userRouter);

app.use("/api/captains", captainRouter);

app.use((error, req, res, next) => {
  console.error(error);
  const status = error.status || 500;
  return res.status(status).json({
    message: status === 500 ? "Internal server error" : error.message
  });
});

module.exports = app;
