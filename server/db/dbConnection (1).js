import mongoose from "mongoose";

const connectDB = async (DATABASE_URL) => {

    try {
        // const DB_OPTION = {
        //     dbName: "studcrud",
        // }
        const data = await mongoose.connect(DATABASE_URL);
        if (data) {
            console.log("Connection Successfull");
        }
        else {
            console.log("Connecion failed");
        }
    } catch (error) {
        console.log(error.message);
    }
}
export default connectDB;