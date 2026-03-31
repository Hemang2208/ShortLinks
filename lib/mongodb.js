// lib/mongodb.js

import { MongoClient } from "mongodb";

const uri = process.env.MONGODB_URI;

if (!uri) {
  throw new Error("❌ Please define MONGODB_URI in .env.local");
}

const options = {
  maxPoolSize: 10, // ⚡ Limit connections (IMPORTANT for Atlas free tier)
  minPoolSize: 2,
  serverSelectionTimeoutMS: 5000,
  socketTimeoutMS: 45000,
  connectTimeoutMS: 10000,
};

let client;
let clientPromise;

// Global caching (VERY IMPORTANT for Next.js hot reload + serverless)
if (!global._mongo) {
  global._mongo = { client: null, promise: null };
}

export async function getMongoClient() {
  if (global._mongo.client) {
    return global._mongo.client;
  }

  if (!global._mongo.promise) {
    client = new MongoClient(uri, options);

    global._mongo.promise = client.connect().catch((err) => {
      global._mongo.promise = null;
      throw err;
    });
  }

  global._mongo.client = await global._mongo.promise;
  return global._mongo.client;
}

// Optional helper (recommended)
export async function getDb(dbName = "shortlinks") {
  const client = await getMongoClient();
  return client.db(dbName);
}
