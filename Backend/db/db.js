import mongoose from "mongoose";

const connectToDb = () => {
   mongoose.connect(process.env.MONGO_DB);
  console.log("connected to db");
};
export default connectToDb;


