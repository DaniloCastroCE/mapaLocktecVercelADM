require("dotenv").config();
const express = require("express");
const app = express();
const path = require("path");
const PORT = process.env.PORT;
const routes = require("./src/router"); // puxando o arquivo index do router
const connectDB = require("./src/config/db");
const sessionMiddleware = require('./src/config/sessionMiddleware')

app.set('views', 'views')
app.set('view engine', 'ejs')

app.use(sessionMiddleware)
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));

app.use(routes);
connectDB();

app.listen(PORT, "0.0.0.0", () => {
  console.log("Servidor rondando na porta ", PORT);
});
