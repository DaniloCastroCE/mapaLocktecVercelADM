const Condominio = require("../models/condominio");
const { simplificarNome } = require("../utils/simplificarNome");
const { formatarNome } = require("../utils/formatarNome");
const { truncarSeisCasas } = require("../utils/truncarSeisCasas");

const putEdit = async (req, res) => {
  const { id } = req.params;
  const { nome, lat, lon, tipo, dvr, locktec, ativo, end } = req.body;

  try {
    if (
      !nome ||
      !lat ||
      !lon ||
      !end ||
      !end.rua ||
      !end.num ||
      !end.bairro ||
      !end.cidade ||
      !end.sigla
    ) {
      return res.status(400).json({
        status: "error",
        message: "Preencha todos os campos obrigatórios.",
      });
    }

    end.rua = formatarNome(end.rua);
    end.bairro = formatarNome(end.bairro);
    end.cidade = formatarNome(end.cidade);
    const nomeSimplificado = simplificarNome(nome);

    const condExists = await Condominio.findById(id);

    if (!condExists) {
      return res.status(404).json({
        status: "error",
        message: "Condomínio não encontrado.",
      });
    }

    condExists.nome = nome.toUpperCase();
    condExists.nomeSimplificado = nomeSimplificado;
    condExists.end = end;
    condExists.lat = truncarSeisCasas(lat);
    condExists.lon = truncarSeisCasas(lon);
    condExists.tipo = tipo;
    condExists.dvr = dvr;
    condExists.ativo = ativo;
    condExists.locktec = locktec;

    await condExists.save();

    return res.status(200).json({
      status: "success",
      message: "Condomínio atualizado com sucesso.",
      obj: condExists,
    });
  } catch (err) {
    return res.status(500).json({
      status: "error",
      message: "Erro interno ao atualizar condomínio.",
    });
  }
};

module.exports = {
  putEdit,
};
