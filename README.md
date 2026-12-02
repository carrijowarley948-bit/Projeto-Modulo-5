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
- **Status:** 204 (No Content), 404 (Not Found) com `{ "error": "Esse corte não existe." }` se o corte não existir.

## Testes da Feature B (Afonso)

- DELETE de um corte existente → 204; depois de reiniciar o server o corte continua apagado.
- App aberta em dois separadores: apagar o mesmo corte nos dois mostra «Erro ao apagar: 404: Esse corte não existe.» no segundo.
- O corte só sai da lista depois de o server responder.
- Filtro «Boi» → «A mostrar 2 de 5»; «Boi» + pesquisa «pic» → «A mostrar 1 de 5».
- Acrescentar um corte com o formulário da Feature A atualiza o contador; as duas features usam o mesmo `useState` `cortes` no `App.jsx`.

## 4. Revisão do colega

### Revisão do Warley pelo Afonso


### Revisão do Afonso pelo Warley


## 5. Registo de trabalho

| Dia | Trabalho realizado | Dificuldades e soluções |
|---|---|---|
| Dia 1 | Definição do tema, criação do repositório e estrutura inicial. | escolher o tema, usar a IA para acelerar o README.md e depois corrigir |
| Dia 2 | (Afonso) Botão Apagar com `onDelete`, rota DELETE, filtro por animal, pesquisa por nome e contador; `.gitignore` e remoção do `node_modules` do repositório. | Os animais no `cortes.json` estavam em minúsculas e não coincidiam com as opções do select, o que estragava o filtro; foram normalizados. |
| Dia 3 |  |  |
| Dia 4 |  |  |
| Dia 5 |  |  |
| Dia 6 |  |  |

### Utilização de Inteligência Artificial

- **Aluno 1:** Usei IA para .
- **Aluno 2:** Usei IA para implementar a Feature B (rota DELETE, botão Apagar, filtro, pesquisa e contador) seguindo o contrato da API, e verifiquei o resultado com as provas da feature.
