import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import BooksRoute from "./routes/booksRoutes.js";
import { configDotenv } from "dotenv";

configDotenv.config();
const app = express();
const PORT = process.env.PORT || 5555;
const mongoDBURL = process.env.mongoDBURL;
app.use(express.json());
app.use(cors());
app.use("/books", BooksRoute);
app.get("/", (req, res) => {
  res.status(234).send("Welcome to MERN stack tutorial");
});
mongoose
  .connect(mongoDBURL)
  .then(() => {
    console.log("App connected to database");
    app.listen(PORT, () => {
      console.log(`App is listening on port: ${PORT}`);
    });
  })
  .catch((error) => {
    console.log(error);
  });
