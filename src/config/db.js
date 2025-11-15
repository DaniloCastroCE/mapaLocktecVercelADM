require("dotenv").config();
const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI);
    console.log(`Banco de dados conectado: ${conn.connection.host}`);
  } catch (err) {
    console.error("Erro ao conectar ao condo\nErro: ", err.message);
  }
};

module.exports = connectDB;
