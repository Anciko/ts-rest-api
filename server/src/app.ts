import express from "express"
import cors from "cors"
import dotenv from "dotenv"
import { ConnectDB } from "./config/ConnectDB.ts";
import todoRouter from "./routes/todo.route.ts";
import authRouter from "./routes/auth.route.ts";
import errorHandler from "./middleware/errorHandler.ts";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors())
app.use(express.json())
app.use('/user', authRouter)
app.use('/todos', todoRouter)

app.use(errorHandler)

// app.use(errorHandler)
const startServer = async () => {
    await ConnectDB();
    app.listen(PORT, () => {
        console.log(`Server is running on: ${PORT}`);
    });
};

startServer();
