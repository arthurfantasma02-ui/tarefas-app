# 📝 Tarefas App

Aplicação desenvolvida com **Next.js 15 (App Router) + TypeScript**, com foco em:

- Server Components
- Client Components
- Hooks personalizados
- Testes unitários com Jest e Testing Library

Projeto criado como prática para aplicar conceitos reais de desenvolvimento e testes no ecossistema Next.js.

---

## 🚀 Objetivo da Aplicação

A aplicação permite:

- Exibir uma lista de tarefas vinda de um arquivo simulado (como se fosse uma API)
- Adicionar novas tarefas via formulário controlado
- Contar o número total de tarefas usando um hook personalizado
- Validar funcionalidades através de testes unitários

---

## 🏗 Estrutura do Projeto


src/
├── app/
│ └── page.tsx → Server Component (lista inicial)
│
├── components/
│ └── NovaTarefa.tsx → Client Component (formulário)
│
├── hooks/
│ └── useContadorDeTarefas.ts → Hook personalizado
│
├── data/
│ └── tarefas.ts → Fonte simulada de dados
│
└── tests/
├── NovaTarefa.test.tsx
├── useContadorDeTarefas.test.tsx
└── page.test.tsx


---

## 🧠 Conceitos Aplicados

### ✔ Server Component

A página principal (`app/page.tsx`) carrega as tarefas iniciais simulando um fetch com `Promise.resolve()`.

### ✔ Client Component

O componente `<NovaTarefa />` permite adicionar tarefas dinamicamente utilizando `useState`.

### ✔ Hook Personalizado

O hook `useContadorDeTarefas` recebe a lista e retorna a quantidade atual de tarefas.

### ✔ Testes Unitários

Foram implementados testes para:

- Renderização correta dos elementos
- Validação do formulário
- Submissão de nova tarefa
- Funcionamento isolado do hook
- Renderização da página principal

---

## 🧪 Testes

Tecnologias utilizadas:

- Jest
- @testing-library/react
- @testing-library/jest-dom

Para rodar os testes:

```bash
npm test


Como Rodar o Projeto

Instale as dependências:

npm install


Rodar em ambiente de desenvolvimento:

npm run dev


Acesse:

http://localhost:3000



Tecnologias Utilizadas
Next.js 15 (App Router)

TypeScript

React

Jest

Testing Library


Observações Técnicas
Utilização de Server Components por padrão.

Separação clara entre lógica de estado (Client) e carregamento inicial (Server).

Estrutura organizada seguindo boas práticas.

Simulação de API utilizando Promise.resolve().


