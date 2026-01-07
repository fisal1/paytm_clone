const express = require("express");
const routers = require("./routers/index");
const app = express();
const cors = require("cors");
const connectDB = require("./bd/db");

connectDB();

app.use(cors());

app.use(express.json());


app.use("/api/v1", routers);

app.listen(3000, () => {
  console.log("app started");
});
