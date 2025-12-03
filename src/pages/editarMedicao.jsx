import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../api";
import "../styles/medicaoForm.css";

export default function EditarMedicao() {
  const { id } = useParams();

  const [clientes, setClientes] = useState([]);
  const [enderecos, setEnderecos] = useState([]);
  const [produtos, setProdutos] = useState([]);

  const [clienteId, setClienteId] = useState("");
  const [enderecoId, setEnderecoId] = useState("");
  const [produtoId, setProdutoId] = useState("");
  const [dataAgendada, setDataAgendada] = useState("");
  const [observacao, setObservacao] = useState("");

  const [carregando, setCarregando] = useState(true);

  useEffect(() => {
    carregarMedicao();
    carregarClientes();
    carregarProdutos();
  }, []);

  async function carregarClientes() {
    const res = await api.get("/clientes");
    setClientes(res.data);
  }

  async function carregarProdutos() {
    try {
      const res = await api.get("/produtos");
      setProdutos(res.data);
    } catch {
      setProdutos([]);
    }
  }

  async function carregarEnderecos(idCliente) {
    const res = await api.get(`/enderecos/cliente/${idCliente}`);
    setEnderecos(res.data);
  }

  async function carregarMedicao() {
    try {
      const res = await api.get(`/medicoes`);
      const medicao = res.data.find((m) => m.id == id);

      if (!medicao) return alert("Medição não encontrada!");

      setClienteId(medicao.clienteId);
      setEnderecoId(medicao.enderecoId);
      setProdutoId(medicao.produtoId || "");
      setObservacao(medicao.descricao || "");

      // Converter data ISO → formato input datetime-local
      const dataISO = new Date(medicao.dataAgendada)
        .toISOString()
        .slice(0, 16);

      setDataAgendada(dataISO);

      await carregarEnderecos(medicao.clienteId);
      setCarregando(false);
    } catch (err) {
      console.error("Erro ao carregar medição:", err);
    }
  }

  async function salvar(e) {
    e.preventDefault();

    try {
      await api.put(`/medicoes/${id}`, {
        enderecoId,
        produtoId,
        dataAgendada,
        descricao: observacao,
      });

      alert("Medição atualizada com sucesso!");
      window.location.href = "/medicoes";
    } catch (err) {
      console.error(err);
      alert("Erro ao atualizar medição");
    }
  }

  if (carregando) return <p>Carregando...</p>;

  return (
    <div className="medicao-container">
      <div className="medicao-card">
        <h2>Editar Medição</h2>

        <form onSubmit={salvar}>
          
          {/* CLIENTE (somente exibição, não pode alterar) */}
          <label>Cliente</label>
          <select value={clienteId} disabled>
            {clientes.map((c) => (
              <option key={c.id} value={c.id}>
                {c.nome} — {c.cpf}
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
                {p.nome} • R${p.valorM2}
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
            value={observacao}
            onChange={(e) => setObservacao(e.target.value)}
          />

          <button className="btn-salvar">Salvar Alterações</button>
        </form>
      </div>
    </div>
  );
}