import bodyParser from "body-parser"
import cors from 'cors'
import express from 'express'
import mongoose from 'mongoose'
import storyRoutes from "./routes/stories.js"
import userRoutes from "./routes/users.js"

// NOTE: used for environment variables and keep private information secure in development
import dotenv from "dotenv"
dotenv.config();

const app = express();

app.use(bodyParser.json( {limit : "30mb", extended: true} ));
app.use(bodyParser.urlencoded({ extended: true, limit : "30mb"}));
app.use(cors());
app.use("/stories",storyRoutes);
app.use("/user", userRoutes);

// should not post this, this is private infomation
const MONGO_URI = process.env.MONGO_URI;
const PORT = process.env.PORT || 5001;

const connectDB = async () => {
    try {
        await mongoose.connect(MONGO_URI);
        console.log(`MongoDB connected`);
        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });
    } catch (error) {
        console.error("Error connecting to MongoDB:",error);
    }
};

connectDB();

mongoose.connection.on("connected", () => {
    console.log("Connected to MongoDB");
});

mongoose.connection.on("error", (error) => {
    console.error("Error connecting to MongoDB:", error);
});

export default app;