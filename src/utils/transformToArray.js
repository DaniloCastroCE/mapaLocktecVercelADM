const Condominio = require("../models/condominio");

exports.indenteObj = (obj) => {
  return JSON.stringify(obj, null, 2);
};

exports.prepararCondominio = (obj) => {
  const { nome, nomeSimplificado, lat, lon, ativo, tipo, dvr, locktec, end } =
    obj;

  return {
    nome,
    nomeSimplificado,
    lat,
    lon,
    ativo,
    tipo,
    dvr,
    locktec,
    end,
  };
};

exports.fromArrayToTextCopy = async () => {
  try {
    const condominios = await Condominio.find({}).sort({ nomeSimplificado: 1 });

    const condominiosOrganizados = condominios.map((cond) =>
      exports.prepararCondominio(cond)
    );

    let textoIndentado = exports
      .indenteObj(condominiosOrganizados)
      .replace(/"([^"]+)":/g, "$1:");

    return textoIndentado;
  } catch (err) {
    console.error("Erro: ", err.message);
  }
};
