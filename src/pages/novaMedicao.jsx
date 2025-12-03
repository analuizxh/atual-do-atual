import { useState, useEffect } from "react";
import api from "../api";
import "../styles/medicaoForm.css";

export default function NovaMedicao() {
  const [clientes, setClientes] = useState([]);
  const [enderecos, setEnderecos] = useState([]);
  const [produtos, setProdutos] = useState([]);

  const [clienteId, setClienteId] = useState("");
  const [enderecoId, setEnderecoId] = useState("");
  const [produtoId, setProdutoId] = useState("");
  const [dataAgendada, setDataAgendada] = useState("");
  const [observacao, setObservacao] = useState("");

  useEffect(() => {
    carregarClientes();
    carregarProdutos();
  }, []);

  // Carregar lista de clientes
  async function carregarClientes() {
    const res = await api.get("/clientes");
    setClientes(res.data);
  }

  // Carregar produtos
  async function carregarProdutos() {
    try {
      const res = await api.get("/produtos");
      setProdutos(res.data);
    } catch {
      setProdutos([]);
    }
  }

  // Carregar endereços do cliente selecionado
  async function carregarEnderecos(clienteId) {
    if (!clienteId) return setEnderecos([]);
    const res = await api.get(`/enderecos/cliente/${clienteId}`);
    setEnderecos(res.data);
  }

  async function salvar(e) {
    e.preventDefault();

    try {
      await api.post("/medicoes", {
        clienteId,
        enderecoId,
        produtoId,
        dataAgendada,
        descricao: observacao,
      });

      alert("Medição cadastrada com sucesso!");
      window.location.href = "/medicoes";
    } catch (err) {
      console.log(err);
      alert("Erro ao cadastrar medição");
    }
  }

  return (
    <div className="medicao-container">

      <div className="medicao-card">
        <h2>Nova Medição</h2>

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
            <option value="">Selecione...</option>
            {clientes.map((c) => (
              <option key={c.id} value={c.id}>
                {c.nome} - {c.cpf}
              </option>
            ))}
          </select>

          {/* ENDEREÇOS */}
          <label>Endereço</label>
          <select
            value={enderecoId}
            onChange={(e) => setEnderecoId(e.target.value)}
            required
          >
            <option value="">Selecione...</option>
            {enderecos.map((e) => (
              <option key={e.id} value={e.id}>
                {e.logradouro}, {e.bairro} - {e.cidade}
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
                {p.nome} - R${p.valorM2}
              </option>
            ))}
          </select>

          {/* DATA */}
          <label>Data e Hora</label>
          <input
            type="datetime-local"
            value={dataAgendada}
            onChange={(e) => setDataAgendada(e.target.value)}
            required
          />

          {/* OBSERVAÇÃO */}
          <label>Observação</label>
          <textarea
            placeholder="Detalhes adicionais..."
            value={observacao}
            onChange={(e) => setObservacao(e.target.value)}
          />

          <button className="btn-salvar">Salvar Medição</button>

        </form>
      </div>

    </div>
  );
}