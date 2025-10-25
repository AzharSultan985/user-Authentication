import mongoose from "mongoose";

const connectDB = async () => {

  try {
    
    await mongoose.connect(`${process.env.MongoDB_URL}minitask_Users`, {
      useNewUrlParser: true,
  
    });
    console.log("✅ MongoDB connected");
  } catch (error) {
    console.error("❌ DB Connection Failed:", error);
    process.exit(1);
  }
};

export default connectDB;
