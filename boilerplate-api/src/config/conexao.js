import mongoose from "mongoose";
import dotenv from "dotenv";

// Lê o arquivo .env
dotenv.config();

// await: espera conectar antes de seguir
// dbName: o banco da GameStore
await mongoose.connect(process.env.MONGO_URI, { dbName: "gamestore" });
console.log("Conectado ao MongoDB!");

export default mongoose;
