# Sistema de Gerenciamento de Tarefas

Este é um projeto full-stack completo, desenvolvido para oferecer uma solução robusta e intuitiva para o gerenciamento de tarefas. O sistema foi concebido para ser autocontido, com a aplicação front-end consumindo sua própria API back-end.

## Principais Funcionalidades
O sistema oferece as funcionalidades essenciais para um gerenciamento de tarefas eficiente:

### Criação de Novas Tarefas:
Permite que o usuário adicione novas tarefas ao sistema de forma rápida e simples, iniciando o processo de gerenciamento.

### Edição de Itens (Tarefas):
Possibilita a modificação de detalhes de tarefas existentes (como título, descrição, status, etc.), garantindo que as informações estejam sempre atualizadas.

### Exclusão de Tarefas:
Oferece a funcionalidade de remover tarefas que não são mais necessárias, mantendo a lista limpa e focada.

## Resumo
O Sistema de Gerenciamento de Tarefas é uma demonstração prática de um desenvolvimento full-stack integrado, onde a aplicação web consome sua API dedicada para fornecer uma experiência completa de CRUD (Criação, Remédio, Update, Delete) de tarefas.

# API Connection

Este projeto é composto por um backend (Node.js + TypeScript) e um frontend (React + Vite), ambos containerizados com Docker.

## Pré-requisitos
- [Docker](https://www.docker.com/get-started)
- [Docker Compose](https://docs.docker.com/compose/install/)

## Instalação e execução rápida

1. **Clone o repositório:**

   ```bash
   git clone <URL_DO_REPOSITORIO>
   ```

2. **Suba os containers:**

   ```bash
   docker-compose up --build
   ```
   Isso irá construir e iniciar o backend e o frontend.

3. **Acesse a aplicação:**

   - Frontend: http://localhost:3000
   - Backend: http://localhost:3001


## Estrutura do projeto

```
api_connection/
├── backend/        # API Node.js/TypeScript
├── frontend/       # Aplicação React/Vite
└── docker-compose.yml
```

## Scripts úteis (sem Docker)

### Backend

```bash
cd backend
npm install
npm run dev
```

### Frontend

```bash
cd frontend
npm install
npm run dev
```

## Variáveis de ambiente
- Configure variáveis de ambiente no backend conforme necessário (exemplo: banco de dados, portas, etc).

## Observações
- Certifique-se de que as portas 3000 (frontend) e 3001 (backend) estejam livres.

- Para parar os containers:

  ```bash
  docker-compose down
  ```
