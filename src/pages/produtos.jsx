import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api";
import "../styles/listas.css";

export default function Produtos() {
  const [produtos, setProdutos] = useState([]);

  useEffect(() => {
    carregar();
  }, []);

  async function carregar() {
    try {
      const res = await api.get("/produtos");
      setProdutos(res.data);
    } catch (err) {
      console.error("Erro ao carregar produtos:", err);
    }
  }

  async function excluir(id) {
    if (!confirm("Deseja excluir este produto?")) return;

    try {
      await api.delete(`/produtos/${id}`);
      carregar();
    } catch (err) {
      alert("Erro ao excluir.");
    }
  }

  return (
    <div className="page-container">
      <h2 className="page-title">Produtos</h2>

      <div className="top-actions">
        <Link to="/produtos/novo">
          <button className="btn-primary">Novo Produto</button>
        </Link>
      </div>

      <div className="list-container">
        {produtos.length === 0 ? (
          <p className="empty-text">Nenhum produto cadastrado.</p>
        ) : (
          <table className="list-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Nome</th>
                <th>Ações</th>
              </tr>
            </thead>

            <tbody>
              {produtos.map((p) => (
                <tr key={p.id}>
                  <td>{p.id}</td>
                  <td>{p.nome}</td>

                  <td className="acoes">
                    <button
                      className="btn-edit"
                      onClick={() =>
                        (window.location.href = `/produtos/editar/${p.id}`)
                      }
                    >
                      ✏️
                    </button>

                    <button
                      className="btn-delete"
                      onClick={() => excluir(p.id)}
                    >
                      🗑️
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>

          </table>
        )}
      </div>
    </div>
  );
}