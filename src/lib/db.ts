import mongoose from "mongoose";

const globalWithMongoose = globalThis as typeof globalThis & {
  _m?: { p: Promise<typeof mongoose> | null };
};

globalWithMongoose._m ??= { p: null };

export async function connectDB() {
  if (!globalWithMongoose._m) {
    globalWithMongoose._m = { p: null };
  }
  return (globalWithMongoose._m.p ??= mongoose.connect(
    process.env.MONGODB_URI!
  ));
}
