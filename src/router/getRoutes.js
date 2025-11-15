const path = require("path");
const Condominio = require("../models/condominio");
const { arrayCondominios } = require("../utils/arrayCondominios");
const { fromArrayToTextCopy } = require("../utils/transformToArray");
const {formatarNome} = require("../utils/formatarNome")

const router_index = (req, res) => {
  return res.render('index', { status: null, message: null })
};

const router_logout = (req, res) => {
  const nome = req.session.user?.nome || 'Desconhecido'

  req.session.destroy(err => {
    if (err) {
      console.error('Erro ao fazer logout:', err)
      return res.render('index', {
        status: 'error',
        message: 'Erro ao sair da conta. Tente novamente.'
      })
    }

    res.clearCookie('connect.sid')
    return res.render('index', {
      status: 'success',
      message: `O úsuario ${nome.toUpperCase()} deslogou com sucesso`
    })
  })

}

const getUser = (req, res) => {
  if(req.session.user){

    return res.status(200).json({
      status: "success",
      user: {
        nome: formatarNome(req.session.user.nome),
        email: req.session.user.email
      }
    })

  }else {
    return res.status(400).json({
      status: "error",
      message: "Erro ao obter o usuario"
    })
  }
}

const router_cadastrar = (req, res) => {
  return res.sendFile(path.join(__dirname, "../../public", "cadastrar.html"));
};

const router_list = (req, res) => {
  return res.sendFile(path.join(__dirname, "../../public", "list.html"));
};

const dev = (req, res) => {
  return res.sendFile(path.join(__dirname, "../../public", "dev.html"));
};

const getCondominios = async (req, res) => {
  try {
    const condominios = await Condominio.find({}).sort({ nomeSimplificado: 1 });

    if (!condominios.length) {
      return res.status(409).json({ status: "error", message: "lista vazia" });
    }

    return res
      .status(200)
      .json({ status: "success", condominios: condominios });
  } catch (err) {
    console.error("Erro: ", err.message);
    return res.status(500).json({ status: "error", error: err });
  }
};

const devAddAllCondominios = async (req, res) => {
  try {
    await Condominio.deleteMany({});
    console.log("Coleção limpa com sucesso!");

    await Condominio.insertMany(arrayCondominios);
    console.log("Coleção Atualizada com sucesso!");

    return res.status(200).json({
      status: "success",
      message: "Coleção atualizado com sucesso!",
      array_collection: arrayCondominios,
    });
  } catch (err) {
    console.error(
      `Erro ao tentar atualizar coleção\nMessage Error: ${err.message}`
    );
    return res.status(400).json({
      status: "error",
      message: "Coleção não foi atualizada!",
      error: err.message,
    });
  }
};

const devFromArrayToText = async (req, res) => {
  try {
    const textCopy = await fromArrayToTextCopy();

    if (!textCopy) {
      return res.status(500).send("Erro ao gerar texto.");
    }

    res.type("text/plain").send(textCopy);
  } catch (err) {
    console.error("Erro: ", err);
  }
};

module.exports = {
  router_index,
  router_logout,
  getUser,
  router_cadastrar,
  router_list,
  dev,
  getCondominios,
  devAddAllCondominios,
  devFromArrayToText,
};
