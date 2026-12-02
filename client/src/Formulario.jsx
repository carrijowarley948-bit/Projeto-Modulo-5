
import { useState } from "react";

function Formulario({ onAdicionar }) {
  const [nome, setNome] = useState("");
  const [animal, setAnimal] = useState("");
  const [horas, setHoras] = useState("");
  const [erro, setErro] = useState("");
  const [enviando, setEnviando] = useState(false);

  async function adicionarCorte(e) {
    e.preventDefault();

    setErro("");
    setEnviando(true);

    try {
      const resposta = await fetch("http://localhost:3000/api/cortes", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          nome,
          animal,
          horas: Number(horas)
        })
      });

      const dados = await resposta.json();

      if (!resposta.ok) {
        throw new Error(dados.error || "Erro ao adicionar corte.");
      }

      onAdicionar(dados);

      setNome("");
      setAnimal("");
      setHoras("");

    } catch (error) {
      setErro(error.message);

    } finally {
      setEnviando(false);
    }
  }

  return (
    <form onSubmit={adicionarCorte}>
      <h2>Adicionar corte</h2>

      <label>Nome do corte:</label>
      <input
        type="text"
        value={nome}
        onChange={(e) => setNome(e.target.value)}
        placeholder="Ex: Picanha"
        required
      />

      <label>Animal:</label>
      <select
        value={animal}
        onChange={(e) => setAnimal(e.target.value)}
        required
      >
        <option value="">Escolher animal</option>
        <option value="Boi">Boi</option>
        <option value="Porco">Porco</option>
        <option value="Galinha">Galinha</option>
        <option value="Peixe">Peixe</option>
        <option value="Ovelha">Ovelha</option>
      </select>

      <label>Horas:</label>
      <input
        type="number"
        min="0"
        value={horas}
        onChange={(e) => setHoras(e.target.value)}
        required
      />

      {erro && <p>{erro}</p>}

      <button type="submit" disabled={enviando}>
        {enviando ? "A adicionar..." : "Adicionar corte"}
      </button>
    </form>
  );
}

export default Formulario;
