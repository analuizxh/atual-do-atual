import { useEffect, useState } from "react";
import api from "../api";
import "../styles/medicaoForm.css";

export default function AgendarMedicao() {
  const [clientes, setClientes] = useState([]);
  const [enderecos, setEnderecos] = useState([]);
  const [produtos, setProdutos] = useState([]);

  const [clienteId, setClienteId] = useState("");
  const [enderecoId, setEnderecoId] = useState("");
  const [produtoId, setProdutoId] = useState("");

  const [dataAgendada, setDataAgendada] = useState("");
  const [descricao, setDescricao] = useState("");
  const [erro, setErro] = useState("");

  useEffect(() => {
    carregarClientes();
    carregarProdutos();
  }, []);

  async function carregarClientes() {
    try {
      const res = await api.get("/clientes");
      setClientes(res.data);
    } catch (err) {
      console.error("Erro ao carregar clientes:", err);
    }
  }

  async function carregarEnderecos(clienteId) {
    try {
      const res = await api.get(`/enderecos/por-cliente/${clienteId}`);
      setEnderecos(res.data);
    } catch (err) {
      console.error("Erro ao carregar endereços:", err);
    }
  }

  async function carregarProdutos() {
    try {
      const res = await api.get("/produtos");
      setProdutos(res.data);
    } catch (err) {
      console.error("Erro ao carregar produtos:", err);
    }
  }

  async function salvar(e) {
    e.preventDefault();

    if (!clienteId || !enderecoId || !dataAgendada || !produtoId) {
      return setErro("Preencha todos os campos obrigatórios.");
    }

    try {
      await api.post("/medicoes", {
        clienteId,
        enderecoId,
        produtoId,
        dataAgendada,
        descricao,
      });

      alert("Medição agendada com sucesso!");
      window.location.href = "/medicoes";

    } catch (err) {
      console.error(err);
      setErro("Erro ao agendar medição.");
    }
  }

  return (
    <div className="form-container">
      <div className="form-card">
        <h2>Agendar Medição</h2>

        {erro && <p className="erro-msg">{erro}</p>}

        <form onSubmit={salvar}>

          {/* CLIENTE */}
          <label>Cliente</label>
          <select
            value={clienteId}
            onChange={(e) => {
              setClienteId(e.target.value);
              carregarEnderecos(e.target.value);
            }}
            required
          >
            <option value="">Selecione um cliente...</option>
            {clientes.map(c => (
              <option key={c.id} value={c.id}>
                {c.nome} — {c.telefone}
              </option>
            ))}
          </select>

          {/* ENDEREÇO */}
          <label>Endereço</label>
          <select
            value={enderecoId}
            onChange={(e) => setEnderecoId(e.target.value)}
            required
          >
            <option value="">Selecione...</option>
            {enderecos.map(e => (
              <option key={e.id} value={e.id}>
                {e.logradouro}, {e.bairro} — {e.cidade}
              </option>
            ))}
          </select>

          {/* PRODUTO */}
          <label>Produto</label>
          <select
            value={produtoId}
            onChange={(e) => setProdutoId(e.target.value)}
            required
          >
            <option value="">Selecione...</option>
            {produtos.map((p) => (
              <option key={p.id} value={p.id}>
                {p.nome}
              </option>
            ))}
          </select>

          {/* DATA */}
          <label>Data & Hora</label>
          <input
            type="datetime-local"
            value={dataAgendada}
            onChange={(e) => setDataAgendada(e.target.value)}
            required
          />

          {/* OBSERVAÇÃO */}
          <label>Observação</label>
          <textarea
            value={descricao}
            onChange={(e) => setDescricao(e.target.value)}
            placeholder="Ex: Janela da cozinha"
          />

          <button className="btn-salvar">Agendar</button>
        </form>
      </div>
    </div>
  );
}