import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../api";
import "../styles/produtos.css";

export default function ProdutoEditar() {
  const { id } = useParams();
  const [nome, setNome] = useState("");
  const [erro, setErro] = useState("");

  useEffect(() => {
    carregar();
  }, []);

  async function carregar() {
    try {
      const res = await api.get(`/produtos/${id}`);
      setNome(res.data.nome);
    } catch (err) {
      alert("Produto não encontrado.");
    }
  }

  async function salvar(e) {
    e.preventDefault();

    try {
      await api.put(`/produtos/${id}`, { nome });

      alert("Produto atualizado!");
      window.location.href = "/produtos";
    } catch (err) {
      setErro("Erro ao atualizar produto.");
    }
  }

  return (
    <div className="form-container">
      <div className="form-card">
        <h2>Editar Produto</h2>

        {erro && <p className="erro-msg">{erro}</p>}

        <form onSubmit={salvar}>
          <label>Nome do Produto</label>
          <input
            type="text"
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