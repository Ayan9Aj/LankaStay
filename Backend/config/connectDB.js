import { MongoClient } from 'mongodb';

const client = new MongoClient("mongodb+srv://bwubca24180_db_user:<db_password>@cluster0.vfhbhry.mongodb.net/?compressors=zlib");

export async function connectToMongoDB() {
  try {
    await client.connect();
    console.log("Database connected successfully!");
    return client;
  } catch (err) {
    console.dir(err);
  }
}

// Call this only when your application terminates
export async function disconnectFromMongoDB() {
  await client.close();
}