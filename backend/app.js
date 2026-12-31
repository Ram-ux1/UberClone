const dotenv = require("dotenv");
dotenv.config();
const express = require("express");
const cors = require("cors");
const app = express();
const cookieParser = require("cookie-parser");
const connectDB = require("./db/db");
const userRouter = require("./routes/user.routes")


app.use(express.json());

app.use(cors());
app.use(cookieParser());

// Connect to MongoDB
connectDB();

app.get("/", (req, res) => {
  res.send("Hello, World!");
});

app.use("/api/users", userRouter);


module.exports = app;
