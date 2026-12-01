import express from "express";
import morgan from "morgan";
import cors from "cors";
import connectMongoDB from "./db/connectMongoDB.js";
import contactsRouter from "./routes/contactsRouter.js";
import usersRouter from "./routes/usersRouter.js";
import "dotenv/config";
const app = express();

app.use(morgan("tiny"));
app.use(cors());
app.use(express.json());
app.use(express.static("./public"));

app.use("/api/contacts", contactsRouter);
app.use("/users", usersRouter)

app.use((_, res) => {
  res.status(404).json({ message: "Route not found" });
});

app.use((err, req, res, next) => {
  if (err.code === "LIMIT_FILE_SIZE") {
    return res.status(413).json({
      message: "File size must not exceed 5 MB"
    });
  }

  if (err.code === "LIMIT_UNEXPECTED_FILE") {
    return res.status(400).json({
      message: "Unexpected file field"
    });
  }

  const { status = 500, message = "Server error" } = err;
  res.status(status).json({ message });
});

const startServer = async () => {
  await connectMongoDB();
  app.listen(3000, () => {
    console.log("Server is running. Use our API on port: 3000");
  });
}
startServer();