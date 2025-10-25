import mongoose from "mongoose";

const db_connection = async () => {
    try {
        await mongoose.connect(process.env.Mongo_DB_URL)
        console.log("DB Connected");
    } catch (error) {
        console.error(error);
    }
}

export default db_connection