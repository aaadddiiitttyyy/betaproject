import mongoose from 'mongoose';  // Import mongoose library to interact with MongoDB

const connectDB = async () => {
  try {
    // Attempt to connect to MongoDB using the connection string stored in environment variable
    await mongoose.connect(process.env.MONGO_URI);
    console.log('MongoDB connected');  // Log success message if connection is successful
  } catch (error) {
    // If connection fails, log the error message
    console.error('MongoDB connection failed:', error.message);
    // Exit the process with failure code 1 to indicate the app should stop
    process.exit(1);
  }
};

export default connectDB;  // Export the connectDB function to use it elsewhere in the app
