import { useState } from "react";
import api from "../api";
import "../styles/clienteForm.css";

// --- Validação completa de CPF ---
function validarCPF(cpf) {
  cpf = cpf.replace(/\D/g, "");

  if (cpf.length !== 11) return false;
  if (/^(\d)\1+$/.test(cpf)) return false;

  let soma = 0;
  let resto;

  for (let i = 1; i <= 9; i++)
    soma += parseInt(cpf.substring(i - 1, i)) * (11 - i);

  resto = (soma * 10) % 11;
  if (resto === 10 || resto === 11) resto = 0;
  if (resto !== parseInt(cpf.substring(9, 10))) return false;

  soma = 0;

  for (let i = 1; i <= 10; i++)
    soma += parseInt(cpf.substring(i - 1, i)) * (12 - i);

  resto = (soma * 10) % 11;
  if (resto === 10 || resto === 11) resto = 0;

  return resto === parseInt(cpf.substring(10, 11));
}


// --- Máscara CPF ---
function mascararCpf(valor) {
  let v = valor.replace(/\D/g, "");
  v = v.replace(/(\d{3})(\d)/, "$1.$2");
  v = v.replace(/(\d{3})(\d)/, "$1.$2");
  v = v.replace(/(\d{3})(\d{1,2})$/, "$1-$2");
  return v;
}

export default function ClienteNovo() {
  const [nome, setNome] = useState("");
  const [telefone, setTelefone] = useState("");
  const [cpf, setCpf] = useState("");
  const [erro, setErro] = useState("");

  async function salvar(e) {
    e.preventDefault();
    setErro("");

    const cpfLimpo = cpf.replace(/\D/g, "");

    if (!validarCPF(cpf)) {
      setErro("❌ CPF inválido. Verifique os números digitados.");
      return;
    }

    try {
      await api.post("/clientes", { nome, telefone, cpf: cpfLimpo });
      alert("Cliente cadastrado com sucesso!");
      window.location.href = "/clientes";
    } catch (err) {
      console.log(err);
      setErro("❌ Este CPF já está cadastrado.");
    }
  }

  return (
    <div className="cliente-container">
      <div className="cliente-card">

        <h2>Cadastrar Cliente</h2>

        {erro && <p className="erro-msg">{erro}</p>}

        <form onSubmit={salvar}>

          <div className="linha">
            <div className="campo">
              <label>Nome</label>
              <input 
                type="text"
                value={nome}
                onChange={(e) => setNome(e.target.value)}
                required
              />
            </div>

            <div className="campo">
              <label>Telefone</label>
              <input 
                type="text"
                value={telefone}
                onChange={(e) => setTelefone(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="linha">
            <div className="campo">
              <label>CPF</label>
              <input 
                type="text"
                maxLength="14"
                value={cpf}
                onChange={(e) => setCpf(mascararCpf(e.target.value))}
                required
              />
            </div>
          </div>

          <button className="btn-salvar">Salvar</button>
        </form>

      </div>
    </div>
  );
}