const db = new DB();
const loading = new Loading();
const container = document.querySelector(".container-list");
let array_conds = [];

document
  .querySelector(".form")
  .addEventListener("submit", async function (event) {
    event.preventDefault();
    const id = document.querySelector("#inputId").value;

    const obj = {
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
    db.edit(obj, id)
      .then((result) => {
        if (result.status === "success") {
          modalEdit("close");
          event.target.reset();
          abrirList();
        } else {
          alert("Erro em atualizar condominio, tente outra vez !");
          loading.hidden();
        }
      })
      .catch((err) => {
        console.error("Erro: ", err);
        alert("Errou interno para atualizar condominio, tente outra vez !");
        loading.hidden();
      });
  });

const abrirList = () => {
  if (loading.loading.classList.contains("loading-none")) {
    loading.show();
  }

  container.innerHTML = "";
  array_conds = [];
  db.getAll()
    .then((result) => {
      console.log(result);
      result.condominios.forEach((cond, index) => {
        addCard(cond, index);
      });
      loading.hidden();
    })
    .catch((err) => {
      console.log(err.message);
      loading.hidden();
    });
};

abrirList();

const addCard = (cond, index) => {
  array_conds.push(cond);
  container.innerHTML += `
    <div class="card ${!cond.ativo ? "card-red" : "card-green"}">
      <h3>${cond.nome}</h3>
      <div class="info">
        <h4 class="ender">${cond.end.rua}, ${cond.end.num}, ${
    cond.end.bairro
  }</h4>
        <p class="infor-resto">${cond.end.cidade} - ${cond.end.sigla}</p>
        <p class="infor-resto">Latitude: ${cond.lat}</p>
        <p class="infor-resto">Longitude: ${cond.lon}</p>
        <p class="infor-resto">DVR: ${cond.dvr[0]}</p>
        <p class="infor-resto">Produto: ${cond.tipo}</p>
        <P class="infor-resto">Responsavel: ${cond.locktec}</p>
        <p class="infor-resto">Status: ${
          cond.ativo ? "Ativado" : "Desativado"
        }</p>
      </div>
      <div class="btns">
        <button class="btn-editar" onclick="modalEdit('open',${index})">Editar</button>
      </div>
    </div>
  `;
};

const deleteOneCond = async (id) => {
  if (
    !confirm(
      "Tem certeza que deleja deletar o condominio ?\n O ideal é deixar Status = desativado"
    )
  )
    return;

  loading.show();

  try {
    const response = await fetch(`/deleteId/${id}`, {
      method: "DELETE",
    });

    const result = await response.json();

    if (result.status === "success") {
      alert(result.message);
      modalEdit("close");
      abrirList();
      document.querySelector(".form").reset();
    } else {
      alert(result.message);
      loading.hidden();
    }
  } catch (error) {
    alert(`Erro: ${error.message}`);
    loading.hidden();
  }
};

let setTimeModalEdit = null;
const modalEdit = (op, index) => {
  const elModalEdit = document.querySelector(".modal");
  if (op === "open") {
    console.log("Open Modal Edit . . .");
    elModalEdit.classList.remove("display-none");
    if (setTimeModalEdit) clearTimeout(setTimeModalEdit);
    setTimeModalEdit = setTimeout(() => {
      elModalEdit.style.opacity = "1";
      addCondEdit(index);
    }, 100);
  } else if (op === "close") {
    elModalEdit.style.opacity = "0";
    if (setTimeModalEdit) clearTimeout(setTimeModalEdit);
    setTimeModalEdit = setTimeout(() => {
      elModalEdit.classList.add("display-none");
    }, 1000);
    console.log("Close Modal Edit. . .");
  }
};

const addCondEdit = (index) => {
  console.log(index);
  const inputs = {
    nome: document.querySelector("#nome"),
    tipo: document.querySelector("#tipo"),
    lat: document.querySelector("#latitude"),
    lon: document.querySelector("#longitude"),
    dvr: document.querySelector("#dvr"),
    locktec: document.querySelector("#locktec"),
    ativo: document.querySelector("#ativo"),
    rua: document.querySelector("#logradouro"),
    num: document.querySelector("#numero"),
    bairro: document.querySelector("#bairro"),
    cidade: document.querySelector("#cidade"),
    sigla: document.querySelector("#sigla"),
  };

  inputs.nome.value = array_conds[index].nome;
  inputs.tipo.value = array_conds[index].tipo;
  inputs.lat.value = array_conds[index].lat;
  inputs.lon.value = array_conds[index].lon;
  inputs.dvr.value = array_conds[index].dvr[0];
  inputs.locktec.value = array_conds[index].locktec;
  inputs.ativo.value = array_conds[index].ativo;
  inputs.rua.value = array_conds[index].end.rua;
  inputs.num.value = array_conds[index].end.num;
  inputs.bairro.value = array_conds[index].end.bairro;
  inputs.cidade.value = array_conds[index].end.cidade;
  inputs.sigla.value = array_conds[index].end.sigla;

  document.querySelector("#inputId").value = array_conds[index]._id;
};

const excluirCond = () => {
  deleteOneCond(document.querySelector("#inputId").value);
};
