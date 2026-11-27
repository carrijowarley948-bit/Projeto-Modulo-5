# Projeto Modulo 5

## Projeto Final — Redes de Comunicação · Módulo 5

## 1. O Projeto

O projeto é um codigo para mostrar e escolher diferentes cortes de carne. Cada elemento possui um id, o nome do corte, o animal de origem e tempo de preparação em horas.

### Integrantes

- **Aluno 1:** Nome: Warley Henrique Carrijo | Número: 2224128 | Turma: TGPSI24U | Feature A (Adicionar cortes).
- **Aluno 2:** Nome: Afonso Nunes | Número: 2224106 | Turma: TGPSI24U | Feature B (Pesquisar, filtrar e apagar cortes).

## 2. Como executar o projeto

Para executar o projeto a partir de um clone do repositório, é necessário instalar as dependências do servidor e do cliente.

### Servidor 

No primeiro terminal:

```bash
cd server
npm install
node server.js
```

### Cliente 

No segundo terminal:

```bash
cd client
npm install
npm run dev
```

Depois, entre no endereço apresentado pelo Vite no terminal `http://localhost:5173`.

## 3. API

### Estrutura de um corte

Cada corte de carne possui os seguintes campos:

```json
{
  "id": 1,
  "nome": "Picanha",
  "animal": "Boi",
  "horas": 2
}
```

| Campo | Descrição | Tipo |
|---|---|---|
| id | Identificador único do corte | Número |
| nome | Nome do corte de carne | Texto |
| animal | Animal de origem | Select |
| horas | Tempo de preparação em horas | Número |

### Rotas da API

| Método | Rota | Descrição |
|---|---|---|
| GET | `/api/cortes` | Devolve todos os cortes de carne. |
| POST | `/api/cortes` | Adiciona um novo corte de carne. |
| DELETE | `/api/cortes/:id` | Apaga um corte usando o ID. |
| GET | `/api/cortes/aleatorio` | Devolve um corte de carne aleatório. |

### GET — Consultar cortes

- **Recebe:** Nenhum parâmetro obrigatório.
- **Responde:** Lista de todos os cortes de carne.
- **Status:** 200 (OK).


### POST — Adicionar corte

- **Recebe:** `nome`, `animal` e `horas`.
- **Validação:** Nome e animal são obrigatórios e horas deve ser igual ou superior a zero.
- **Responde:** O novo corte com o ID atribuído pelo servidor.
- **Status:** 201 (Created), 400 (Bad Request) se os dados forem inválidos.

### DELETE — Apagar corte

- **Recebe:** ID do corte através do endereço da rota.
- **Responde:** Sem conteúdo quando o corte é apagado.
- **Status:** 204 (No Content), 404 (Not Found) se o corte não existir.

### GET — Corte aleatório

- **Recebe:** Nenhum parâmetro obrigatório.
- **Responde:** Um corte de carne escolhido aleatoriamente da coleção.
- **Status:** 200 (OK).

## 4. Revisão do colega

### Revisão do Warley pelo Afonso


### Revisão do Afonso pelo Warley


## 5. Registo de trabalho

| Dia | Trabalho realizado | Dificuldades e soluções |
|---|---|---|
| Dia 1 | Definição do tema, criação do repositório e estrutura inicial. | escolher o tema, usar a IA para acelerar o README.md e depois corrigir |
| Dia 2 |  |  |
| Dia 3 |  |  |
| Dia 4 |  |  |
| Dia 5 |  |  |
| Dia 6 |  |  |

### Utilização de Inteligência Artificial

- **Aluno 1:** Usei IA para .
- **Aluno 2:** Usei IA para .
