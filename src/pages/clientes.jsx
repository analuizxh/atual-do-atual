import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api";
import "../styles/clientes.css";

export default function Clientes() {
  const [clientes, setClientes] = useState([]);

  useEffect(() => {
    carregar();
  }, []);

  async function carregar() {
    try {
      const res = await api.get("/clientes");
      setClientes(res.data || []);
    } catch (err) {
      console.error("Erro ao carregar clientes:", err);
    }
  }

  async function excluirCliente(id) {
    if (!window.confirm("Tem certeza que deseja excluir este cliente?")) return;

    try {
      await api.delete(`/clientes/${id}`);
      alert("Cliente excluído com sucesso!");
      carregar(); // Atualiza a lista
    } catch (err) {
      console.error("Erro ao excluir:", err);
      alert("Erro ao excluir cliente. Verifique vínculos (endereços/medições).");
    }
  }

  return (
    <div className="page-container">

      <h2 className="page-title">Clientes</h2>

      <Link to="/clientes/novo">
        <button className="btn-primary">Cadastrar Novo Cliente</button>
      </Link>

      <div className="list-container">
        {clientes.length === 0 ? (
          <p className="empty-text">Nenhum cliente cadastrado ainda.</p>
        ) : (
          <table className="list-table">
            <thead>
              <tr>
                <th>Nome</th>
                <th>Telefone</th>
                <th>Ações</th>
              </tr>
            </thead>

            <tbody>
              {clientes.map((cli) => (
                <tr key={cli.id}>
                  <td>{cli.nome}</td>
                  <td>{cli.telefone}</td>
                  <td className="acoes">

                    {/* Botão Editar */}
                    <Link to={`/clientes/editar/${cli.id}`}>
                      <button className="btn-edit">Editar</button>
                    </Link>

                    {/* Botão Excluir */}
                    <button
                      className="btn-delete"
                      onClick={() => excluirCliente(cli.id)}
                      title="Excluir cliente"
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