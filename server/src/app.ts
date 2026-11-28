import express, { json, type Request, type Response } from "express";
import dotenv from "dotenv";
import cors from "cors";
import todoRouter from "./routes/todo.routes.js";
import { connectDB } from "./db/index.js";

dotenv.config({
  path: ".env"
})

const app = express();
app.use(json())
app.use(cors());

app.get('/', (req: Request, res: Response) => {
  res.status(201).json({ message: "Hello WORLD...", data: [] });
})
app.use('/todos', todoRouter);

// app.get('/')

const PORT = process.env.PORT || "4000";
app.listen(PORT, () => {
  connectDB();
  console.log(`server is running on ${PORT}`);
})