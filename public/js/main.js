const db = new DB();
const loading = new Loading();

/*
loading.show();
db.getAll()
  .then((result) => {
    console.log(result);
    loading.hidden();
  })
  .catch((err) => {
    console.log(err.message);
    loading.hidden();
  }); 
*/

document
  .querySelector(".form")
  .addEventListener("submit", async function (event) {
    event.preventDefault();

    const data = {
      nome: document.querySelector("#nome").value.trim(),
      tipo: document.querySelector("#tipo").value,
      lat: document.querySelector("#latitude").value.trim(),
      lon: document.querySelector("#longitude").value.trim(),
      dvr: [document.querySelector("#dvr").value],
      locktec: document.querySelector("#locktec").value,
      ativo: document.querySelector("#ativo").value,
      end: {
        rua: document.querySelector("#logradouro").value.trim(),
        num: document.querySelector("#numero").value.trim(),
        bairro: document.querySelector("#bairro").value.trim(),
        cidade: document.querySelector("#cidade").value.trim(),
        sigla: document.querySelector("#sigla").value.toUpperCase(),
      },
    };

    loading.show();
    db.add(data)
      .then((result) => {
        if (result.status === "success") {
          event.target.reset();
        }
        alert(result.message);
        loading.hidden();
      })
      .catch((err) => {
        alert(result.message);
        loading.hidden();
      });
  });
