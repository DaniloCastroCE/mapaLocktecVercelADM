const Condominio = require("../models/condominio");
const path = require('path')
const User = require("../models/user")
const { simplificarNome } = require("../utils/simplificarNome");
const { formatarNome } = require("../utils/formatarNome");
const { truncarSeisCasas } = require("../utils/truncarSeisCasas");
const {checkUserBody, checkLogin} = require('../controll/auth')

const postCreate = async (req, res) => {
  const { nome, lat, lon, tipo, dvr, locktec, ativo, end } = req.body;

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

  try {
    const nomeSimplificado = simplificarNome(nome);

    const novoCondominio = new Condominio({
      nome: nome.toUpperCase(),
      nomeSimplificado,
      lat: truncarSeisCasas(lat),
      lon: truncarSeisCasas(lon),
      tipo: tipo || "não definido",
      dvr: dvr || ["não definido"],
      locktec: locktec || "",
      ativo,
      end,
    });

    await novoCondominio.save();

    return res.status(201).json({
      status: "success",
      message: "Condomínio criado com sucesso!",
      obj: novoCondominio,
    });
  } catch (error) {
    console.error("Erro ao criar condomínio:", error);
    return res.status(500).json({
      status: "error",
      message: "Erro interno ao criar condomínio.",
    });
  }
};

const addUser = async (req, res) => {
  const {nome, email, senha} = req.body

  const check = await checkUserBody(nome,email,senha)

  if(check.status === "success"){

    try {

      const novoUser = new User (check.user)
      await novoUser.save()

      return res.status(201).json({
        status: "success",
        message: `O úsuario ${check.user?.nome.toUpperCase()} foi cadastrado com sucesso !`,
        user: novoUser
      })

    }catch (err){
      return res.status(500).json({
        status: "error",
        message: "Erro interno no try da func addUser!",
        error: err
      })
    }

  }else {
    return res.status(400).json({
      status: "error",
      message: check.message
    })
  }

}

const login = async (req, res) => {
  const {email, senha} = req.body

  const check = await checkLogin(email,senha)

  if(check.status === "success"){
    console.log(check)
    req.session.user = {
        nome: check.user.nome,
        email: check.user.email,
        create: new Date()
    }

    return res.sendFile(path.join(__dirname, '../../public/list.html'))

  }else if(check.status === "error"){
    return res.render('index', {
      status: check.status,
      message: check.message
    })
  }

}

module.exports = {
  postCreate,
  addUser,
  login,
};
