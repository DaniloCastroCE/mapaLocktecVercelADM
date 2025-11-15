exports.truncarSeisCasas = (valor) => {
  const num = parseFloat(valor);
  const truncado = Math.trunc(num * 1e6) / 1e6;
  return truncado.toFixed(6);
};
