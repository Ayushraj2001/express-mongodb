
import { MongoClient } from "mongodb";
import dotenv from "dotenv";

dotenv.config();

const client = new MongoClient(process.env.MONGO_URI);

let db;

export async function connectDB() {
  await client.connect();
  console.log("MongoDB Connected ✅");
  db = client.db("shop");
}

export function getDB() {
  return db;
}