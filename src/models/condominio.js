const mongoose = require("mongoose");

const condominioSchema = new mongoose.Schema(
  {
    nome: {
      type: String,
      required: true,
      trim: true,
    },
    nomeSimplificado: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
    },
    lat: {
      type: String,
      required: true,
    },
    lon: {
      type: String,
      required: true,
    },
    ativo: {
      type: Boolean,
      default: true,
    },
    tipo: {
      type: String,
      default: "não definido",
    },
    dvr: {
      type: [String],
      default: ["não definido"],
    },
    locktec: {
      type: String,
      default: "",
    },
    end: {
      rua: {
        type: String,
        required: true,
      },
      num: {
        type: String,
        required: true,
      },
      bairro: {
        type: String,
        required: true,
      },
      cidade: {
        type: String,
        required: true,
      },
      sigla: {
        type: String,
        required: true,
        uppercase: true,
        minlength: 2,
        maxlength: 2,
      },
    },
  },
  { timestamps: true }
);

const condominio = mongoose.model("condominio", condominioSchema);

module.exports = condominio;
