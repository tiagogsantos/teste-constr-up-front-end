# 🖥️ Produtos Front-end — Vue.js 3

Interface web para gerenciamento de produtos. Desenvolvida com **Vue 3**, **Bootstrap 5**, **SweetAlert2** e **Axios**.

## ✅ Requisitos

- Node.js >= 18
- npm
- [API Laravel](https://github.com/seu-usuario/laravel-produtos) rodando em `http://localhost:`

## 🚀 Como rodar o projeto

### 1. Clone o repositório

```bash
git clone https://github.com/tiagogsantos/teste-constr-up-front-end.git
cd teste-constr-up-front-end
```

### 2. Instale as dependências

```bash
npm install
```

### 3. Configure a URL da API (se necessário)

O projeto consome a API em `http://localhost/api` por padrão.
Para alterar, edite `src/services/productService.js`:

```js
const api = axios.create({
  baseURL: 'http://localhost/api', // ← altere aqui
})
```

### 4. Inicie o servidor de desenvolvimento

```bash
npm install e depois npm run dev
```

Acesse: **`http://localhost:5173`** ou  sua porta cadastrada

---

## 📋 Funcionalidades

| Funcionalidade      | Descrição                                               |
|---------------------|---------------------------------------------------------|
| Listar produtos     | Tabela paginada com todos os produtos                   |
| Cadastrar produto   | Formulário com validação client-side e server-side(API) |
| Editar produto      | Formulário pré-preenchido com dados atuais              |
| Excluir produto     | Confirmação via SweetAlert2 antes de deletar            |
| Feedback de ações   | Alertas SweetAlert2 para sucesso e erro em todas ações  |

---

## 🛠️ Tecnologias

- **Vue 3** — Composition API com `<script setup>`
- **Vue Router 4** — Roteamento SPA
- **Bootstrap 5** — Layout e componentes UI
- **SweetAlert2** — Alertas e confirmações
- **Axios** — Requisições HTTP para a API Laravel

---

## 📁 Estrutura

```
src/
├── assets/main.css             # Estilos customizados (complementam o Bootstrap)
├── router/index.js             # Definição de rotas
├── services/productService.js  # Serviço Axios para a API
├── views/
│   ├── ProductList.vue         # Listagem com tabela e paginação
│   ├── ProductCreate.vue       # Formulário de cadastro
│   └── ProductEdit.vue         # Formulário de edição
└── App.vue                     # Navbar + RouterView
```
