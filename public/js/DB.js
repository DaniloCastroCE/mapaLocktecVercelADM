class DB {
  constructor() {}
  async getAll() {
    try {
      const resposta = await fetch("/getCondominios");
      if (!resposta.ok)
        throw new Error(
          `Falha na requisição\nCode ${resposta.status}\nError: ${resposta.statusText}`
        );
      const data = await resposta.json();
      return data;
    } catch (err) {
      console.error(err);
    }
  }
  async add(obj) {
    try {
      const response = await fetch("/create", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(obj),
      });

      const result = await response.json();
      if (response.ok) {
        console.log(result);
        return { status: result.status, message: result.message };
      } else {
        console.log(result);
        return { status: result.status, message: result.message };
      }
    } catch (err) {
      console.error(err.message);
      return { status: "error", message: err.message };
    }
  }
  async edit(obj, id) {
    try {
      const response = await fetch(`/edit/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(obj),
      });

      const result = await response.json();
      return result;
    } catch (err) {
      console.error(err.message);
      return { status: "error", message: err.message };
    }
  }
}
