require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");

const userRouter = require("./Routes/userRouter");
const bookRouter = require("./Routes/bookRouter");

const app = express();
app.use(express.json());

app.use("/users", userRouter);
app.use("/books", bookRouter);

mongoose
  .connect(process.env.MONGODB_URI)
  .then(() => {
    console.log("MongoDB connecté");
    app.listen(process.env.PORT, () =>
      console.log(`Serveur sur le port ${process.env.PORT}`)
    );
  })
  .catch((err) => console.error("Erreur MongoDB:", err.message));