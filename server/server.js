
const express = require("express");
const cors = require("cors");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = 3000;

const FILE = path.join(__dirname, "cortes.json");

let cortes = JSON.parse(fs.readFileSync(FILE, "utf8"));

app.use(cors({ origin: "http://localhost:5173" }));
app.use(express.json());

function saveCortes() {
  fs.writeFileSync(FILE, JSON.stringify(cortes, null, 2));
}

// GET - Mostrar todos os cortes
app.get("/api/cortes", (req, res) => {
  res.json(cortes);
});

// POST - Adicionar um novo corte
app.post("/api/cortes", (req, res) => {
  const { nome, animal, horas } = req.body;

  if (!nome || !animal || horas === undefined || horas === "") {
    return res.status(400).json({
      error: "O nome, o animal e as horas são obrigatórios."
    });
  }

  if (Number.isNaN(Number(horas)) || Number(horas) < 0) {
    return res.status(400).json({
      error: "As horas devem ser um número igual ou superior a zero."
    });
  }

  const corte = {
    id: cortes.length > 0
      ? Math.max(...cortes.map((c) => c.id)) + 1
      : 1,
    nome,
    animal,
    horas: Number(horas)
  };

  cortes.push(corte);
  saveCortes();

  res.status(201).json(corte);
});

// DELETE - Apagar um corte
app.delete("/api/cortes/:id", (req, res) => {
  const id = Number(req.params.id);

  const index = cortes.findIndex((corte) => corte.id === id);

  if (index === -1) {
    return res.status(404).json({
      error: "Corte de carne não encontrado."
    });
  }

  cortes.splice(index, 1);
  saveCortes();

  res.status(204).send();
});

// Rota para páginas inexistentes
app.use((req, res) => {
  res.status(404).json({
    error: "Rota não encontrada."
  });
});

app.listen(PORT, () => {
  console.log(`Server a correr em http://localhost:${PORT}`);
});
