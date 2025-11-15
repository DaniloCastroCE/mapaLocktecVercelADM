const validator = require('validator')
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

const userSchema = new mongoose.Schema(
  {
    nome: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
      minlength: 3,
    },
    email: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
      unique: true,
      minlength: 6,
    },
    senha: {
      type: String,
      required: true,
      trim: true,
      minlength: 4,
    },
  },
  { timestamps: true }
);

userSchema.pre("save", async function (next) {
  if (!validator.isEmail(this.email)) {
    return next(new Error("Por favor, insira um e-mail válido"));
  }

  this.senha = this.senha.replace(/\s+/g, "");
  if (this.isModified("senha")) {
    try {
      const salt = await bcrypt.genSalt(10);
      this.senha = await bcrypt.hash(this.senha, salt);
      next();
    } catch (err) {
      next(err);
    }
  } else {
    next();
  }
});

userSchema.methods.compararSenha = async function (senhaInformada) {
  try {
    const isMatch = await bcrypt.compare(senhaInformada, this.senha);
    return isMatch;
  } catch (err) {
    throw new Error("Erro ao comparar a senha");
  }
};

const user = mongoose.model("usuario", userSchema);

module.exports = user;
