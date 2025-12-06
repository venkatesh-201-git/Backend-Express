const express = require("express");
const route = require("./Route/Route");
const cors = require("cors");
const { default: mongoose } = require("mongoose");
require("dotenv").config();

const app = express();
app.use(cors());

app.use(express.json());

// base Url 
app.use("/api/auth", route);

// Database Connection
mongoose.connect(process.env.MONGO_DB)
  .then(() => console.log("MongoDB Connected Successfully"))
  .catch(err => console.log("MongoDB Connection Failed:", err));

// Port Listening
app.listen(process.env.PORT, () => {
  console.log(`Server running on http://localhost:${process.env.PORT}`);
});
