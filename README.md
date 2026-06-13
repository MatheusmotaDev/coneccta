<div align="center">
  <h1>🚀 Coneccta</h1>
  <p><strong>Plataforma B2B para Gestão de Projetos, Etapas e Equipes em Tempo Real</strong></p>

  [![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://reactjs.org/)
  [![Vite](https://img.shields.io/badge/Vite-B73BFE?style=for-the-badge&logo=vite&logoColor=FFD62E)](https://vitejs.dev/)
  [![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)](https://nodejs.org/)
  [![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
  [![Supabase](https://img.shields.io/badge/Supabase-181818?style=for-the-badge&logo=supabase&logoColor=3ECF8E)](https://supabase.io/)
</div>

<hr />

## 📖 Sobre o Projeto

O **Coneccta** foi idealizado para resolver o desafio de alinhar times e acompanhar o progresso de entregáveis com máxima eficiência. Com uma interface *Mobile-First* amigável e recursos de modo escuro (Dark Mode) integrados, o sistema permite que as empresas visualizem seu Kanban, deleguem tarefas e analisem o status dos projetos com clareza.

## ✨ Funcionalidades Principais

- **Dashboard Executivo:** Visão macro do progresso, atividades recentes e métricas de desempenho.
- **Gestão em Níveis:** Estruturação hierárquica em *Projetos > Etapas > Tarefas > Entregáveis*.
- **Controle de Acesso (RBAC):** Níveis de permissão seguros (Admin, Gerente, Colaborador) através de Row Level Security.
- **Interface Responsiva:** Acessibilidade e conforto visual garantidos em Desktop, Tablets e Mobile.
- **API Documentada:** Documentação interativa via Swagger UI integrada diretamente ao backend.

## 🛠️ Arquitetura Tecnológica

O ecossistema é dividido em duas frentes independentes para maior escalabilidade:

- **Frontend (`/frontend`)**: 
  - SPA construída com React, Vite e TypeScript.
  - Estilização Vanilla CSS pautada em variáveis globais para *theming*.
  - Autenticação e integrações geridas pelo `@supabase/supabase-js`.
  
- **Backend API (`/backend`)**: 
  - API RESTful moderna em Node.js e Express.
  - Validação rigorosa de *payloads* via Zod.
  - Documentação automatizada em formato YAML (Swagger).

## 🚀 Como Executar Localmente

### Pré-requisitos
- [Node.js](https://nodejs.org/en/) (v18+)
- Uma conta e projeto ativo no [Supabase](https://supabase.com/)

### 1. Configurando o Ambiente

Clone o repositório e crie os arquivos `.env` em suas respectivas pastas.

**No `/backend` (`.env`):**
```env
PORT=3333
SUPABASE_URL=sua_url_do_supabase
SUPABASE_KEY=sua_anon_key_ou_service_role_key
```

**No `/frontend` (`.env`):**
```env
VITE_SUPABASE_URL=sua_url_do_supabase
VITE_SUPABASE_ANON_KEY=sua_anon_key
```

### 2. Rodando o Backend
```bash
cd backend
npm install
npm run dev
```
> O servidor iniciará em `http://localhost:3333`. A documentação da API pode ser testada e visualizada diretamente na rota `http://localhost:3333/api-docs`.

### 3. Rodando o Frontend
Em um novo terminal, abra a aplicação web:
```bash
cd frontend
npm install
npm run dev
```
> A aplicação estará disponível em `http://localhost:5173`.

## 🧪 Testes Automatizados (Postman/Newman)

A integridade das rotas pode ser validada usando a nossa collection do Postman através da ferramenta Newman.

1. Instale o executor globalmente:
```bash
npm install -g newman newman-reporter-html
```

2. Execute o pipeline de testes para gerar um relatório em formato HTML:
```bash
newman run postman/coneccta_collection.json -e postman/coneccta_environment.json -r html --reporter-html-export docs/relatorio.html
```
