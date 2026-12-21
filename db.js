import mongoose from 'mongoose';

// Hide any username and password in the connection string before logging it.
const redact = (uri) => uri.replace(/\/\/[^@/]*@/, '//<credentials>@');

// Connects to the database named by MONGODB_URI, or exits with a clear message.
export const connectToDatabase = async () => {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    console.error('MONGODB_URI is not set. Add it to .env, for example: MONGODB_URI=mongodb://localhost:27017/ems');
    process.exit(1);
  }
  try {
    await mongoose.connect(uri, { serverSelectionTimeoutMS: 10000 });
  } catch (error) {
    console.error(`Could not connect to MongoDB at ${redact(uri)}: ${error.message}`);
    process.exit(1);
  }
  console.log(`Connected to MongoDB at ${redact(uri)}`);
};
