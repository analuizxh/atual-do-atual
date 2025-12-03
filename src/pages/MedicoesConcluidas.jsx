import { useEffect, useState } from "react";
import "../styles/medicoes.css";
import api from "../api";

export default function MedicoesConcluidas() {
  const [medicoes, setMedicoes] = useState([]);

  useEffect(() => {
    async function carregar() {
      const res = await api.get("/medicoes/concluidas");
      setMedicoes(res.data);
    }
    carregar();
  }, []);

  return (
    <div className="page-container">
      <h2 className="page-title">Medições Concluídas</h2>

      <div className="list-container">
        <table className="list-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Cliente</th>
              <th>Endereço</th>
              <th>Altura</th>
              <th>Largura</th>
              <th>Obs</th>
            </tr>
          </thead>

          <tbody>
            {medicoes.map(m => (
              <tr key={m.id}>
                <td>{m.id}</td>
                <td>{m.cliente.nome}</td>
                <td>{m.endereco.logradouro}</td>
                <td>{m.altura} m</td>
                <td>{m.largura} m</td>
                <td>{m.observacao}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}