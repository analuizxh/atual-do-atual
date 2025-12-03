import { useState } from "react";
import api from "../api";
import "../styles/produtos.css";

export default function ProdutoNovo() {
  const [nome, setNome] = useState("");
  const [erro, setErro] = useState("");

  async function salvar(e) {
    e.preventDefault();

    if (!nome) return setErro("O nome é obrigatório.");

    try {
      await api.post("/produtos", { nome });

      alert("Produto cadastrado!");
      window.location.href = "/produtos";
    } catch (err) {
      setErro("Erro ao salvar produto.");
    }
  }

  return (
    <div className="form-container">
      <div className="form-card">

        <h2>Novo Produto</h2>

        {erro && <p className="erro-msg">{erro}</p>}

        <form onSubmit={salvar}>
          <label>Nome do Produto</label>
          <input
            type="text"
            placeholder="Ex: Box de Vidro"
            value={nome}
            onChange={(e) => setNome(e.target.value)}
            required
          />

          <button className="btn-salvar">Salvar</button>
        </form>

      </div>
    </div>
  );
}