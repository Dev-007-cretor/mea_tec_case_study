const mongoose = require('mongoose');
require('dotenv').config();;
const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI ||"mongodb+srv://devpep2003_db_user:nhABs95gsE4uuM4D@cluster1.cnejrsn.mongodb.net/?retryWrites=true&w=majority&appName=Cluster1");
    console.log('✅ MongoDB Connected');
  } catch (error) {
    console.error('❌ MongoDB Connection Failed:', error.message);
    process.exit(1);
  } 
};

module.exports = connectDB;
