const express = require("express");
require("dotenv").config();
const workoutRoutes = require("./routes/workouts");
const mongoose = require("mongoose");
// express app
const app = express();

// middleware
app.use(express.json());

app.use((req, res, next) => {
  console.log(req.path, req.method, "Hello");
  next();
});

// routes
// app.get("/", (req, res) => {
//   res.json({ mssg: "WELCOME TO THE APP" });
// });

app.use("/api/workouts", workoutRoutes);
const port = process.env.PORT;
// connect to db
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    app.listen(port, () => {
      console.log(`listening to port ${port}!!!, all goes right!`);
    });
    console.log();
  })
  .catch((error) => {
    console.log(error.message);
  });
//listen to requests
