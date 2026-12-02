
import { useState, useEffect } from "react";
import Item from "./Item";
import Formulario from "./Formulario";

function App() {
  const [cortes, setCortes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [erro, setErro] = useState("");
  const [erroApagar, setErroApagar] = useState("");
  const [filtro, setFiltro] = useState("Todos");
  const [pesquisa, setPesquisa] = useState("");

  useEffect(() => {
    fetch("http://localhost:3000/api/cortes")
      .then((res) => {
        if (!res.ok) {
          throw new Error("Erro ao carregar os cortes.");
        }
        return res.json();
      })
      .then((data) => {
        setCortes(data);
        setLoading(false);
      })
      .catch(() => {
        setErro("Não foi possível carregar os cortes.");
        setLoading(false);
      });
  }, []);

  function adicionarCorte(novoCorte) {
    setCortes((lista) => [...lista, novoCorte]);
  }

  function apagarCorte(id) {
    setErroApagar("");

    fetch(`http://localhost:3000/api/cortes/${id}`, { method: "DELETE" })
      .then(async (res) => {
        if (!res.ok) {
          const dados = await res.json();
          throw new Error(`${res.status}: ${dados.error}`);
        }
        setCortes((lista) => lista.filter((corte) => corte.id !== id));
      })
      .catch((error) => setErroApagar(error.message));
  }

  const animais = [...new Set(cortes.map((corte) => corte.animal))];

  const visiveis = cortes
    .filter((corte) => filtro === "Todos" || corte.animal === filtro)
    .filter((corte) => corte.nome.toLowerCase().includes(pesquisa.trim().toLowerCase()));

  return (
    <div>
      <h1>Coleção de Cortes de Carne</h1>

      <Formulario onAdicionar={adicionarCorte} />

      <h2>Lista de cortes</h2>

      <div>
        <select value={filtro} onChange={(e) => setFiltro(e.target.value)}>
          <option value="Todos">Todos os animais</option>
          {animais.map((animal) => (
            <option key={animal} value={animal}>{animal}</option>
          ))}
        </select>

        <input
          value={pesquisa}
          onChange={(e) => setPesquisa(e.target.value)}
          placeholder="Procurar pelo nome..."
        />
      </div>

      <p>A mostrar {visiveis.length} de {cortes.length}</p>

      {loading && <p>A carregar...</p>}

      {erro && <p>{erro}</p>}

      {erroApagar && <p>Erro ao apagar: {erroApagar}</p>}

      {!loading && !erro && cortes.length === 0 && (
        <p>Não existem cortes registados.</p>
      )}

      {!loading && !erro && cortes.length > 0 && visiveis.length === 0 && (
        <p>Nenhum corte corresponde.</p>
      )}

      <ul>
        {visiveis.map((corte) => (
          <Item key={corte.id} corte={corte} onDelete={apagarCorte} />
        ))}
      </ul>
    </div>
  );
}

export default App;
