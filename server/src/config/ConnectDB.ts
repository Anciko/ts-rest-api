import mongoose from "mongoose"

export const ConnectDB = async() => {
    const DB_CONNECTION_STRING = process.env.NODE_ENV === "development" ? process.env.MONGO_DB_LOCAL_URI! : process.env.MONGO_DB_URI!;
    try {
        const dbResponse = await mongoose.connect(DB_CONNECTION_STRING);
        console.log("DB Coneection successfully...", dbResponse.connection.host)
    } catch (error) {
        console.log("DB Connection error...", error);
        process.exit(1);
    }
}