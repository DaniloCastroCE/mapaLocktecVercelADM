const Condominio = require("../models/condominio");

const deleteCond = async (req, res) => {
  try {
    const condominio = await Condominio.findById(req.params.id);

    if (!condominio) {
      return res
        .status(404)
        .json({ status: "error", message: "Condominio não encontrado !" });
    }

    const nome = condominio.nome;

    await condominio.deleteOne();

    return res.status(200).json({
      status: "success",
      message: `Condominio ${nome.toUpperCase()} foi deletado com sucesso !`,
    });
  } catch (error) {
    return res.status(400).json({ status: "error", message: error.message });
  }
};

module.exports = {
  deleteCond,
};
