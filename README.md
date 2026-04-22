# 📚 Book List

Aplicação de gerenciamento de livros desenvolvida com **React**, **TypeScript** e integração com a API **CrudCrud**.

Projeto desenvolvido como tarefa do curso Full Stack Java da **EBAC**.

---

## 🚀 Funcionalidades

- ✅ Listar livros cadastrados
- ✅ Adicionar novo livro (título, autor e status)
- ✅ Remover livro da lista
- ✅ Atualizar status do livro (Lido / Não lido)

---

## 🛠️ Tecnologias

- [React](https://reactjs.org/)
- [TypeScript](https://www.typescriptlang.org/)
- [Axios](https://axios-http.com/)
- [CrudCrud API](https://crudcrud.com/)

---

## 📁 Estrutura do Projeto

​```
src/
├── components/
│   ├── BookForm.tsx
│   ├── BookList.tsx
│   └── BookItem.tsx
├── api.ts
├── types.ts
└── App.tsx
​```

---

## ▶️ Como rodar o projeto

### Pré-requisitos

- Node.js instalado
- Conta gratuita no [CrudCrud](https://crudcrud.com/)

### Instalação

​```bash
git clone https://github.com/seu-usuario/book-list.git
cd book-list
npm install
​```

### Configuração da API

Acesse [https://crudcrud.com](https://crudcrud.com), copie sua URL e atualize o `src/api.ts`:

​```ts
const API_URL = 'https://crudcrud.com/api/SEU_ENDPOINT/livros'
​```

### Rodando

​```bash
npm start
​```

Acesse em: [http://localhost:3000](http://loc
