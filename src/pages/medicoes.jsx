import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api";
import "../styles/medicoes.css";

export default function Medicoes() {
  const [medicoes, setMedicoes] = useState([]);
  const [filtro, setFiltro] = useState("todas"); // todas | pendentes | concluidas

  const [modalAberto, setModalAberto] = useState(false);
  const [medicaoSelecionada, setMedicaoSelecionada] = useState(null);
  const [altura, setAltura] = useState("");
  const [largura, setLargura] = useState("");
  const [observacao, setObservacao] = useState("");

  useEffect(() => {
    carregar();
  }, []);

  async function carregar() {
    try {
      const res = await api.get("/medicoes");
      setMedicoes(res.data || []);
    } catch (err) {
      console.error("Erro ao carregar medições:", err);
    }
  }

  async function excluir(id) {
    if (!confirm("Deseja excluir esta medição?")) return;

    try {
      await api.delete(`/medicoes/${id}`);
      carregar();
    } catch {
      alert("Erro ao excluir");
    }
  }

  function abrirModal(m) {
    setMedicaoSelecionada(m);
    setAltura(m.altura || "");
    setLargura(m.largura || "");
    setObservacao(m.observacao || "");
    setModalAberto(true);
  }

  async function concluirMedicao() {
    try {
      await api.put(`/medicoes/${medicaoSelecionada.id}/concluir`, {
        altura,
        largura,
        observacao,
      });

        setModalAberto(false);
        carregar();
      } catch (err) {
      console.log(err);
      alert("Erro ao concluir a medição");
    }
  }

  // 🔎 FILTRO DINÂMICO
  const medicoesFiltradas = medicoes.filter((m) => {
    if (filtro === "pendentes") return m.status === "pendente";
    if (filtro === "concluidas") return m.status === "concluída" || m.status === "concluido";
    return true;
  });

  return (
    <div className="page-container">

      <h2 className="page-title">Medições</h2>

      <div className="top-actions">
        <Link to="/medicoes/nova">
          <button className="btn-primary">Nova Medição</button>
        </Link>

        {/* BOTÕES DE FILTRO */}
        <div className="filtros">
          <button 
            className={`filtro-btn ${filtro === "todas" ? "ativo" : ""}`}
            onClick={() => setFiltro("todas")}
          >
            Todas
          </button>

          <button 
            className={`filtro-btn ${filtro === "pendentes" ? "ativo" : ""}`}
            onClick={() => setFiltro("pendentes")}
          >
            Pendentes
          </button>

          <button 
            className={`filtro-btn ${filtro === "concluidas" ? "ativo" : ""}`}
            onClick={() => setFiltro("concluidas")}
          >
            Concluídas
          </button>
        </div>
      </div>

      <div className="list-container">
        {medicoesFiltradas.length === 0 ? (
          <p className="empty-text">Nenhuma medição encontrada.</p>
        ) : (
          <table className="list-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Cliente</th>
                <th>Endereço</th>
                <th>Data</th>
                <th>Status</th>
                <th>Ações</th>
              </tr>
            </thead>

            <tbody>
              {medicoesFiltradas.map((m) => (
                <tr key={m.id}>
                  <td>{m.id}</td>
                  <td>{m.cliente?.nome}</td>
                  <td>{m.endereco?.logradouro}</td>
                  <td>
                    {new Date(m.dataAgendada).toLocaleDateString("pt-BR")}{" "}
                    {new Date(m.dataAgendada).toLocaleTimeString("pt-BR", {
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </td>

                  <td>
                    <span className={`badge ${m.status}`}>
                      {m.status.toUpperCase()}
                    </span>
                  </td>

                  <td className="acoes">
                    <button
                      className="btn-edit"
                      onClick={() => (window.location.href = `/medicoes/editar/${m.id}`)}
                    >
                      ✏️
                    </button>

                    <button
                      className="btn-delete"
                      onClick={() => excluir(m.id)}
                    >
                      🗑️
                    </button>

                    <button
                      className="btn-concluir"
                      onClick={() => abrirModal(m)}
                    >
                      ✔️ Concluir
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>

          </table>
        )}
      </div>

      {/* MODAL CONCLUSÃO */}
      {modalAberto && (
        <div className="modal-overlay">
          <div className="modal">

            <h3>Concluir Medição #{medicaoSelecionada.id}</h3>

            <label>Altura (cm)</label>
            <input
              type="number"
              value={altura}
              onChange={(e) => setAltura(e.target.value)}
            />

            <label>Largura (cm)</label>
            <input
              type="number"
              value={largura}
              onChange={(e) => setLargura(e.target.value)}
            />

            <label>Observação</label>
            <textarea
              value={observacao}
              onChange={(e) => setObservacao(e.target.value)}
            />

            <div className="modal-actions">
              <button className="btn-primary" onClick={concluirMedicao}>
                Salvar
              </button>

              <button
                className="btn-cancel"
                onClick={() => setModalAberto(false)}
              >
                Cancelar
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}