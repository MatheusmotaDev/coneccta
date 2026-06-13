# CONECCTA
## Product Requirements Document (PRD)
### requisitos.md

**CLASSIFICAÇÃO:** Confidencial — Uso Interno
**STATUS:** Living Document — Versão 1.0
**PRODUTO:** CONECCTA — Plataforma SaaS de Gestão de Projetos e Inteligência Operacional

---

## Controle de Versões

| Versão | Data | Responsável | Alterações Realizadas | Status |
|---|---|---|---|---|
| 1.0 | 12/06/2026 | Matheus Alves | Criação do PRD a partir do Documento Institucional Mestre v1.0 e do design.md v1.0 | Ativo |

> Toda alteração de escopo, prioridade ou critério de aceite deve ser registrada nesta tabela antes de iniciar o desenvolvimento correspondente.

---

## 1. Visão Geral do Produto

### 1.1 Resumo

O CONECCTA é uma plataforma de gestão de projetos e colaboração corporativa que unifica três paradigmas hoje fragmentados entre ferramentas distintas: **rastreamento ágil visual** (Kanban/Gantt), **documentação rica** (estilo Notion) e **inteligência operacional preditiva** (BI + Machine Learning + NLP). O produto elimina a necessidade de equipes alternarem entre múltiplas plataformas para mensageria, tarefas e documentação.

### 1.2 Objetivo deste Documento

Definir, em nível de detalhe suficiente para o início do desenvolvimento, os requisitos funcionais e não funcionais do produto, organizados por módulo, acompanhados de histórias de usuário, critérios de aceite e priorização.

### 1.3 Público-Alvo deste Documento

Equipe de produto, engenharia (frontend, backend, dados), design e stakeholders de negócio do CONECCTA.

### 1.4 Fora de Escopo (Nesta Versão)

- Aplicativos móveis nativos (iOS/Android) — a versão 1.0 é web responsiva;
- Integrações com ERPs corporativos (SAP, TOTVS) — previstas para o Plano Enterprise em versão futura;
- Editor colaborativo em tempo real estilo Google Docs (multiplayer cursor) — documentação rica na v1.0 é assíncrona, com bloqueio de edição simples.

---

## 2. Personas (Referência)

As personas detalhadas constam no Documento Institucional Mestre, seção 8. Resumo operacional para uso neste PRD:

| ID | Persona | Necessidade Central no Produto |
|---|---|---|
| **P1** | Profissional Autônomo | Visualização simples, exportação de status para clientes |
| **P2** | Gestor de Equipe | Visibilidade de carga de trabalho, alertas de prazo |
| **P3** | Startup/PME (Executivo) | BI consolidado, governança e auditoria |
| **P4** | Equipe de Desenvolvimento | Velocidade de interface, integração com código, atalhos de teclado |

---

## 3. Estrutura de Priorização

Este documento utiliza o método **MoSCoW** para priorização de requisitos:

| Tag | Significado |
|---|---|
| **Must** | Obrigatório para o lançamento do MVP — sem isso o produto não cumpre sua proposta de valor |
| **Should** | Importante, mas o MVP pode ser lançado sem isso em caráter excepcional |
| **Could** | Desejável, candidato a versões subsequentes próximas |
| **Won't** | Explicitamente fora do escopo da versão atual |

---

## 4. Épicos e Módulos

| Épico | Módulo | Personas Primárias |
|---|---|---|
| E1 | Autenticação, Onboarding e Workspaces | P1, P2, P3, P4 |
| E2 | Gestão de Projetos e Tarefas (Kanban) | P1, P2, P4 |
| E3 | Documentação Rica | P2, P3, P4 |
| E4 | Visualizações — Timeline, Gantt e Calendário | P2, P3 |
| E5 | Busca Global e Comando Rápido (Cmd+K) | P4 |
| E6 | Dashboards e BI Analítico | P2, P3 |
| E7 | Inteligência Preditiva (ML + NLP) | P2, P3 |
| E8 | Administração, RBAC e Multi-Tenancy | P3 |
| E9 | Segurança, LGPD e Auditoria | P3 |
| E10 | Integrações com Terceiros | P3, P4 |

---

## 5. Épico 1 — Autenticação, Onboarding e Workspaces

### 5.1 Descrição

Fluxo de entrada do usuário na plataforma, desde o cadastro até a primeira configuração do workspace (espaço de trabalho da organização), incluindo a personalização inicial baseada em perfil profissional.

### 5.2 Histórias de Usuário

---

**US-101 — Cadastro via OAuth**
> **Como** um novo usuário,
> **quero** me cadastrar usando minha conta Google,
> **para** começar a usar a plataforma sem precisar criar e memorizar outra senha.

**Critérios de Aceite:**
- [ ] O botão "Continuar com Google" está visível na tela de cadastro e login;
- [ ] Ao autenticar, o sistema cria automaticamente um workspace pessoal caso o usuário não tenha sido convidado para nenhuma organização;
- [ ] E-mail, nome e foto de perfil são importados automaticamente da conta Google;
- [ ] Em caso de falha na autenticação, uma mensagem clara explica o motivo (ex: "Não foi possível conectar com o Google. Tente novamente.") sem termos técnicos.

**Prioridade:** Must

---

**US-102 — Questionário de Onboarding Inteligente**
> **Como** um novo usuário,
> **quero** responder algumas perguntas rápidas sobre minha profissão e tipo de trabalho,
> **para** que a plataforma já configure um workspace inicial adequado ao meu contexto.

**Critérios de Aceite:**
- [ ] Após o primeiro login, o usuário é apresentado a um questionário de no máximo 4 perguntas (perfil profissional, tamanho da equipe, tipo de projeto principal, ferramentas usadas atualmente);
- [ ] O usuário pode pular o questionário e começar com um workspace vazio;
- [ ] Com base nas respostas, o sistema sugere automaticamente um template de projeto inicial (ex: persona "Profissional Autônomo" recebe template "Gestão de Clientes"; persona "Equipe de Desenvolvimento" recebe template "Sprint Board");
- [ ] O tempo total do questionário não deve exceder 60 segundos para um usuário médio.

**Prioridade:** Must

---

**US-103 — Criação e Configuração de Workspace**
> **Como** um administrador de organização,
> **quero** criar um workspace com nome, logotipo e subdomínio personalizados,
> **para** que minha equipe acesse a plataforma através de uma URL com a identidade da empresa.

**Critérios de Aceite:**
- [ ] O administrador pode definir um nome de workspace e um subdomínio único (ex: `empresa.coneccta.com`);
- [ ] O sistema valida em tempo real a disponibilidade do subdomínio escolhido;
- [ ] Upload de logotipo é opcional, com preview imediato;
- [ ] Subdomínios não podem conter caracteres especiais, espaços ou começar com números (validação client-side e server-side).

**Prioridade:** Must

---

**US-104 — Convite de Membros para o Workspace**
> **Como** um administrador,
> **quero** convidar colegas por e-mail para meu workspace,
> **para** que toda a equipe trabalhe no mesmo ambiente.

**Critérios de Aceite:**
- [ ] É possível convidar múltiplos e-mails simultaneamente (separados por vírgula ou quebra de linha);
- [ ] Cada convite recebe um papel (role) padrão definível pelo administrador no momento do envio (Membro, Gestor, Administrador — ver Épico 8);
- [ ] Convites pendentes aparecem em uma lista com opção de reenvio ou cancelamento;
- [ ] O e-mail de convite contém o nome do workspace e o nome de quem convidou.

**Prioridade:** Must

---

### 5.3 Requisitos Não Funcionais — Épico 1

| ID | Requisito | Métrica de Aceite |
|---|---|---|
| RNF-101 | Tempo de resposta do fluxo OAuth | < 3 segundos do clique até o redirecionamento ao dashboard |
| RNF-102 | Disponibilidade do serviço de autenticação | 99.9% mensal |
| RNF-103 | Sessões persistentes via JWT em cookie HttpOnly | Expiração configurável, padrão 7 dias |

---

## 6. Épico 2 — Gestão de Projetos e Tarefas (Kanban)

### 6.1 Descrição

Núcleo operacional do produto: criação de projetos, organização em marcos (Milestones), tarefas granulares e visualização em quadro Kanban com interações de arrastar-e-soltar e atualização otimista de interface (Optimistic UI — conforme design.md, seção 7).

### 6.2 Histórias de Usuário

---

**US-201 — Criação de Projeto**
> **Como** um usuário,
> **quero** criar um novo projeto a partir da Lista de Projetos,
> **para** começar a organizar um novo trabalho ou cliente.

**Critérios de Aceite:**
- [ ] O modal de criação solicita nome do projeto, descrição opcional e template inicial (Kanban vazio, Sprint Board, Gestão de Clientes);
- [ ] O projeto criado aparece imediatamente na Lista de Projetos sem necessidade de recarregar a página;
- [ ] Cada projeto recebe automaticamente três colunas padrão no Kanban: "A Fazer", "Em Andamento", "Concluído" — editáveis posteriormente.

**Prioridade:** Must

---

**US-202 — Criação de Marcos (Milestones)**
> **Como** um gestor de equipe,
> **quero** dividir um projeto em marcos com datas-alvo,
> **para** organizar entregas em etapas com prazos definidos.

**Critérios de Aceite:**
- [ ] Cada Milestone possui nome, data-alvo (opcional) e descrição;
- [ ] Tarefas podem ser associadas a um Milestone no momento da criação ou posteriormente via edição;
- [ ] A barra de progresso do Milestone (Burn-down, conforme Documento Institucional Mestre seção 13) é exibida automaticamente com base na proporção de tarefas concluídas;
- [ ] Um Milestone pode ser arquivado sem excluir as tarefas associadas a ele.

**Prioridade:** Must

---

**US-203 — Criação Rápida de Tarefa**
> **Como** um membro da equipe,
> **quero** criar uma tarefa diretamente em uma coluna do Kanban com o mínimo de cliques,
> **para** capturar trabalho pendente sem interromper meu fluxo.

**Critérios de Aceite:**
- [ ] Um botão "+" no topo de cada coluna abre um campo de texto inline (sem modal) para digitar o título da tarefa;
- [ ] Pressionar Enter cria a tarefa e mantém o campo aberto para a próxima criação;
- [ ] A tarefa criada aparece no topo da coluna imediatamente (Optimistic UI), antes da confirmação do servidor;
- [ ] Em caso de falha de rede, a tarefa exibe um indicador visual de erro e opção de "Tentar novamente", sem perder o texto digitado.

**Prioridade:** Must

---

**US-204 — Movimentação de Tarefas via Drag-and-Drop**
> **Como** um membro da equipe,
> **quero** arrastar um card de tarefa entre colunas do Kanban,
> **para** atualizar seu status de forma visual e imediata.

**Critérios de Aceite:**
- [ ] O card eleva-se visualmente durante o arraste (conforme design.md, seção 7 — elevação de 100ms);
- [ ] A mudança de status é refletida na tela imediatamente, com sincronização assíncrona em segundo plano (Optimistic UI);
- [ ] O indicador granular de status (design.md, seção 4) do card muda de cor instantaneamente ao ser solto na nova coluna, com transição de 150ms;
- [ ] Se a sincronização falhar, o card retorna à posição anterior com uma notificação não-intrusiva explicando o motivo.

**Prioridade:** Must

---

**US-205 — Detalhe da Tarefa (Modal)**
> **Como** um membro da equipe,
> **quero** abrir uma tarefa para ver e editar todos os seus detalhes,
> **para** acompanhar e atualizar o progresso do trabalho.

**Critérios de Aceite:**
- [ ] O modal exibe: título (editável inline), descrição em rich text, responsável(is), prioridade, datas, status, anexos e comentários;
- [ ] É possível convidar novos membros do workspace diretamente do modal da tarefa, caso ainda não tenham acesso ao projeto;
- [ ] Upload de arquivos é feito por arrastar-e-soltar diretamente sobre o modal;
- [ ] Alterações de campos são salvas automaticamente (sem botão "Salvar"), com indicador discreto de "Salvo" após cada edição.

**Prioridade:** Must

---

**US-206 — Atribuição de Prioridade e Indicador Granular**
> **Como** um gestor de equipe,
> **quero** definir a prioridade de uma tarefa (Baixa, Média, Alta, Urgente),
> **para** que minha equipe saiba o que tratar primeiro.

**Critérios de Aceite:**
- [ ] A prioridade é representada por um indicador granular (design.md, seção 4) com cor correspondente;
- [ ] É possível filtrar e ordenar o Kanban por prioridade;
- [ ] Tarefas com prioridade "Urgente" recebem destaque visual sutil (borda esquerda colorida no card), sem uso de animações chamativas (alinhado ao princípio de "motion como feedback", design.md seção 7).

**Prioridade:** Should

---

### 6.3 Requisitos Não Funcionais — Épico 2

| ID | Requisito | Métrica de Aceite |
|---|---|---|
| RNF-201 | Latência percebida de interações no Kanban (Optimistic UI) | Reflexo visual em < 50ms após a ação do usuário |
| RNF-202 | Sincronização em background | Confirmação do servidor em até 2 segundos sob condições normais de rede |
| RNF-203 | Suporte a Kanban com alto volume de cards | Renderização fluida com até 500 cards em um único projeto, sem degradação perceptível de scroll |

---

## 7. Épico 3 — Documentação Rica

### 7.1 Descrição

Módulo de documentação integrada às tarefas e projetos, com edição de blocos de texto (rich text), permitindo que especificações, atas e bases de conhecimento vivam ao lado das tarefas que descrevem — eliminando a dependência de ferramentas externas como Notion.

### 7.2 Histórias de Usuário

---

**US-301 — Criação de Documento dentro do Projeto**
> **Como** um membro da equipe,
> **quero** criar um documento de texto rico dentro de um projeto,
> **para** registrar especificações, decisões ou atas de reunião próximas ao trabalho que elas descrevem.

**Critérios de Aceite:**
- [ ] A aba "Documentos" do projeto lista todos os documentos criados, com data de última edição e autor;
- [ ] O editor suporta formatação básica: títulos (H1-H3), listas (com e sem marcadores), negrito, itálico, links, blocos de código e citações;
- [ ] Blocos de código possuem realce de sintaxe (syntax highlighting) e usam `--font-mono` (IBM Plex Mono, conforme design.md);
- [ ] Documentos são salvos automaticamente a cada alteração, com histórico de versões simplificado (últimas 10 versões).

**Prioridade:** Must

---

**US-302 — Vínculo entre Documentos e Tarefas**
> **Como** um Tech Lead,
> **quero** referenciar uma tarefa específica dentro de um documento (e vice-versa),
> **para** manter a documentação de arquitetura conectada às issues de código correspondentes.

**Critérios de Aceite:**
- [ ] Digitar "@" dentro do editor de documento abre um seletor de tarefas do projeto atual;
- [ ] A referência inserida exibe o título e o indicador granular de status da tarefa, atualizados em tempo real;
- [ ] Clicar na referência abre o modal de detalhe da tarefa (US-205) sem sair do documento;
- [ ] A tarefa referenciada exibe, em sua aba de atividade, um link de volta para o documento que a referencia.

**Prioridade:** Should

---

**US-303 — Modo Escuro no Editor de Documentos**
> **Como** um desenvolvedor que trabalha predominantemente em ambiente escuro,
> **quero** que o editor de documentos respeite o tema escuro da plataforma,
> **para** manter consistência visual e reduzir fadiga ocular.

**Critérios de Aceite:**
- [ ] O editor utiliza os tokens de cor `[data-theme="dark"]` definidos em design.md, seção 6;
- [ ] Blocos de código mantêm contraste AA mínimo no tema escuro;
- [ ] A alternância de tema é instantânea, sem recarregamento da página.

**Prioridade:** Should

---

### 7.3 Requisitos Não Funcionais — Épico 3

| ID | Requisito | Métrica de Aceite |
|---|---|---|
| RNF-301 | Tamanho máximo de documento | Suporte fluido a documentos de até 50.000 caracteres sem degradação de digitação |
| RNF-302 | Upload de arquivos em documentos | Limite de 25MB por arquivo no Plano Freemium; 250MB no Plano Pro (referência: Documento Institucional Mestre, seção 10) |

---

## 8. Épico 4 — Visualizações: Timeline, Gantt e Calendário

### 8.1 Descrição

Visualizações alternativas ao Kanban, voltadas a planejamento temporal e alinhamento de dependências entre tarefas — atendendo principalmente às Personas Gestor (P2) e Executivo (P3).

### 8.2 Histórias de Usuário

---

**US-401 — Visualização em Timeline/Gantt**
> **Como** um gestor de equipe,
> **quero** visualizar as tarefas do projeto em um gráfico de Gantt,
> **para** entender dependências e prazos de forma visual.

**Critérios de Aceite:**
- [ ] Tarefas com data de início e fim definidas aparecem como barras horizontais na timeline;
- [ ] É possível criar uma relação de dependência entre duas tarefas (arrastando uma seta entre as barras);
- [ ] Tarefas atrasadas (data fim ultrapassada e status ≠ "Concluído") exibem a barra com o indicador granular `--status-blocked`;
- [ ] A visualização é renderizada com Apache ECharts (conforme Documento Institucional Mestre, seção 14), suportando zoom temporal (dia/semana/mês).

**Prioridade:** Should

---

**US-402 — Visualização em Calendário**
> **Como** um profissional autônomo,
> **quero** ver minhas tarefas com data definida em formato de calendário mensal,
> **para** ter uma visão rápida da minha semana e mês.

**Critérios de Aceite:**
- [ ] Tarefas com data-alvo aparecem no dia correspondente, com indicador granular de status e prioridade;
- [ ] É possível alternar entre visualização mensal e semanal;
- [ ] Arrastar uma tarefa para outro dia no calendário atualiza sua data-alvo (Optimistic UI).

**Prioridade:** Could

---

### 8.3 Requisitos Não Funcionais — Épico 4

| ID | Requisito | Métrica de Aceite |
|---|---|---|
| RNF-401 | Performance da Timeline com grande volume de tarefas | Renderização fluida com até 200 tarefas em uma única timeline (Apache ECharts via Canvas, conforme design.md) |

---

## 9. Épico 5 — Busca Global e Comando Rápido (Cmd+K)

### 9.1 Descrição

Arquitetura "Keyboard-First" (Documento Institucional Mestre, seção 9) que permite a Persona Desenvolvedor (P4) executar ações centrais sem depender do mouse, através de uma paleta de comandos acionável globalmente.

### 9.2 Histórias de Usuário

---

**US-501 — Abertura da Paleta de Comandos**
> **Como** um desenvolvedor,
> **quero** pressionar Cmd/Ctrl+K em qualquer tela,
> **para** acessar rapidamente ações e navegação sem usar o mouse.

**Critérios de Aceite:**
- [ ] O atalho Cmd/Ctrl+K abre a paleta de comandos sobre qualquer tela da aplicação, com foco automático no campo de busca;
- [ ] A paleta fecha com a tecla `Esc` ou ao clicar fora;
- [ ] A paleta exibe sugestões contextuais mesmo sem texto digitado (ex: "Criar nova tarefa", "Ir para Projeto X");
- [ ] Navegação entre resultados via setas do teclado, seleção via Enter.

**Prioridade:** Must

---

**US-502 — Busca Global de Tarefas, Projetos e Documentos**
> **Como** um usuário,
> **quero** digitar um termo na paleta de comandos e encontrar tarefas, projetos e documentos relacionados,
> **para** localizar informação rapidamente sem navegar por menus.

**Critérios de Aceite:**
- [ ] A busca retorna resultados de tarefas, projetos, documentos e membros da equipe, agrupados por tipo;
- [ ] Resultados exibem o indicador granular de status (quando aplicável) e um trecho de contexto (snippet);
- [ ] A busca é realizada com debounce de 200ms para evitar excesso de requisições;
- [ ] Resultados vazios exibem uma mensagem orientativa (ex: "Nenhum resultado para 'X'. Tente outro termo ou crie uma nova tarefa.").

**Prioridade:** Must

---

**US-503 — Ações Rápidas via Paleta**
> **Como** um desenvolvedor,
> **quero** executar ações como "Criar tarefa", "Mudar status", "Atribuir responsável" diretamente pela paleta de comandos,
> **para** reduzir o número de cliques no fluxo de trabalho diário.

**Critérios de Aceite:**
- [ ] As ações disponíveis são contextuais à tela atual (ex: dentro de um projeto, "Criar tarefa" já preenche o projeto correspondente);
- [ ] Ações que requerem confirmação adicional (ex: excluir projeto) abrem um sub-passo dentro da própria paleta, sem fechar e abrir modais separados;
- [ ] Todas as ações executadas via paleta seguem o princípio de Optimistic UI (design.md, seção 7).

**Prioridade:** Should

---

## 10. Épico 6 — Dashboards e BI Analítico

### 10.1 Descrição

Painéis analíticos que transformam os dados operacionais da plataforma em métricas de produtividade e saúde de projeto, atendendo principalmente as Personas Gestor (P2) e Executivo (P3).

### 10.2 Histórias de Usuário

---

**US-601 — Dashboard Principal (Visão Pessoal)**
> **Como** um usuário,
> **quero** ver, ao fazer login, um painel com minhas tarefas prioritárias de todos os projetos,
> **para** saber imediatamente o que preciso fazer hoje.

**Critérios de Aceite:**
- [ ] O Dashboard Principal lista tarefas atribuídas ao usuário, ordenadas por prioridade e data-alvo, agrupadas por "Atrasadas", "Hoje" e "Próximos 7 dias";
- [ ] Cada item exibe o indicador granular de status e o nome do projeto de origem;
- [ ] É possível marcar uma tarefa como concluída diretamente do Dashboard (Optimistic UI), sem navegar até o projeto.

**Prioridade:** Must

---

**US-602 — Painel de Métricas de Projeto (Burn-down e Cycle Time)**
> **Como** um gestor de equipe,
> **quero** visualizar o gráfico de Burn-down e o Cycle Time médio de um projeto,
> **para** avaliar se o ritmo de entrega está dentro do esperado.

**Critérios de Aceite:**
- [ ] O gráfico de Burn-down exibe a evolução de tarefas concluídas vs. total ao longo do tempo, renderizado com Recharts (conforme Documento Institucional Mestre, seção 14);
- [ ] O Cycle Time médio é exibido como um número destacado (`--type-display-md`, Fraunces) com a unidade (dias) e a variação percentual em relação ao período anterior;
- [ ] Os gráficos utilizam exclusivamente as cores semânticas de status definidas em design.md, seção 1.3, sem paletas arco-íris adicionais.

**Prioridade:** Should

---

**US-603 — Heatmap de Atividade da Equipe**
> **Como** um gestor de equipe,
> **quero** ver um mapa de calor que mostre os dias e membros com maior volume de atividade,
> **para** identificar sobrecarga e ociosidade na equipe.

**Critérios de Aceite:**
- [ ] O heatmap utiliza o sistema de indicador granular (design.md, seção 4), com intensidade representada por `opacity` (0.2 a 1.0) sobre a cor `--status-progress`;
- [ ] Passar o mouse sobre uma célula exibe um tooltip com o valor exato e o nome do membro/dia correspondente;
- [ ] O heatmap é acessível via leitor de tela através de uma tabela de dados alternativa oculta visualmente (`sr-only`).

**Prioridade:** Could

---

**US-604 — Exportação de Relatórios Executivos**
> **Como** um executivo (CEO/Diretor),
> **quero** exportar um relatório em PDF com as principais métricas de um projeto ou portfólio,
> **para** compartilhar o status com investidores ou stakeholders externos.

**Critérios de Aceite:**
- [ ] O relatório exportado inclui: resumo executivo do período, gráfico de Burn-down, Cycle Time médio, e lista de Milestones com status;
- [ ] O layout do PDF segue a identidade visual do CONECCTA (tipografia Fraunces para títulos, paleta de design.md);
- [ ] A exportação é assíncrona — o usuário recebe uma notificação quando o PDF estiver disponível para download.

**Prioridade:** Could

---

### 10.3 Requisitos Não Funcionais — Épico 6

| ID | Requisito | Métrica de Aceite |
|---|---|---|
| RNF-601 | Tempo de carregamento de dashboards | < 2 segundos para projetos com até 1.000 tarefas |
| RNF-602 | Atualização de métricas | Near real-time — defasagem máxima de 5 minutos entre uma ação e sua reflexão no dashboard |

---

## 11. Épico 7 — Inteligência Preditiva (ML + NLP)

### 11.1 Descrição

Camada de "Inteligência Operacional Nativa" (Documento Institucional Mestre, seção 4) que antecipa riscos de atraso e identifica padrões de bloqueio através de Machine Learning e Processamento de Linguagem Natural.

> **Nota de escopo:** este épico representa o diferencial estratégico do produto, mas depende de volume mínimo de dados históricos para treinamento dos modelos. Recomenda-se que as histórias US-701 e US-702 sejam desenvolvidas com um modelo heurístico inicial (baseado em regras) antes da introdução de modelos de ML treinados (SVM/ANN/KNN, conforme Documento Institucional Mestre, seção 13), evitando bloquear o lançamento do MVP.

### 11.2 Histórias de Usuário

---

**US-701 — Alerta Preditivo de Risco de Atraso**
> **Como** um gestor de equipe,
> **quero** receber um alerta quando uma tarefa apresentar risco elevado de atraso,
> **para** intervir antes que o prazo seja perdido.

**Critérios de Aceite:**
- [ ] O sistema calcula um score de risco para tarefas com data-alvo definida, com base em: tempo restante, histórico de Cycle Time de tarefas similares, e número de dependências bloqueadoras ativas;
- [ ] Tarefas com score de risco "Alto" exibem o indicador `--status-ai-flag` (laranja-coral, design.md seção 1.2) com a animação de pulso único especificada em design.md, seção 4;
- [ ] O alerta inclui uma explicação textual em linguagem simples (ex: "Esta tarefa está 40% mais lenta que tarefas similares e tem 2 dependências pendentes.");
- [ ] O usuário pode descartar o alerta, o que não o impede de reaparecer caso o risco aumente posteriormente.

**Prioridade:** Should

---

**US-702 — Detecção de Linguagem de Bloqueio em Comentários (NLP)**
> **Como** um Scrum Master,
> **quero** ser notificado quando comentários de uma tarefa contiverem linguagem indicando bloqueio,
> **para** agir proativamente sem precisar ler todos os comentários manualmente.

**Critérios de Aceite:**
- [ ] O sistema analisa comentários novos em busca de termos e padrões associados a bloqueio (ex: "dependência", "bloqueado", "esperando revisão", "aguardando aprovação");
- [ ] Quando detectado, a tarefa recebe o indicador `--status-ai-flag` e uma notificação é enviada ao responsável pelo projeto;
- [ ] A análise ocorre em português, considerando variações coloquiais comuns em ambientes corporativos brasileiros;
- [ ] Falsos positivos podem ser marcados pelo usuário como "Não é um bloqueio", retroalimentando o sistema (feedback loop).

**Prioridade:** Could

---

### 11.3 Requisitos Não Funcionais — Épico 7

| ID | Requisito | Métrica de Aceite |
|---|---|---|
| RNF-701 | Latência da análise de NLP | Processamento assíncrono — não pode bloquear o envio do comentário pelo usuário |
| RNF-702 | Transparência do modelo | Toda sinalização de IA deve ser acompanhada de explicação textual (sem "caixa-preta") |

---

## 12. Épico 8 — Administração, RBAC e Multi-Tenancy

### 12.1 Descrição

Painel administrativo para gestão de permissões, membros e configurações do workspace, suportado pela arquitetura multi-tenant descrita no Documento Institucional Mestre, seção 14.

### 12.2 Histórias de Usuário

---

**US-801 — Gestão de Papéis (RBAC)**
> **Como** um administrador,
> **quero** atribuir papéis (Membro, Gestor, Administrador) aos usuários do workspace,
> **para** controlar o que cada pessoa pode visualizar e modificar.

**Critérios de Aceite:**
- [ ] Três papéis padrão estão disponíveis: **Membro** (acesso a projetos onde é convidado), **Gestor** (cria projetos, gerencia membros de seus projetos), **Administrador** (acesso total ao workspace, incluindo faturamento e configurações);
- [ ] A alteração de papel de um usuário tem efeito imediato, sem necessidade de novo login;
- [ ] Um workspace não pode ficar sem nenhum Administrador ativo — o sistema impede a remoção do último administrador.

**Prioridade:** Must

---

**US-802 — Configuração de Permissões por Projeto**
> **Como** um Gestor,
> **quero** definir quais membros têm acesso a um projeto específico,
> **para** manter informações sensíveis restritas às pessoas certas.

**Critérios de Aceite:**
- [ ] Projetos podem ser configurados como "Privados" (acesso por convite) ou "Workspace" (visível a todos os membros do workspace);
- [ ] A lista de membros de um projeto privado é gerenciável a partir da própria tela do projeto;
- [ ] Remover o acesso de um membro a um projeto não exclui suas tarefas atribuídas, mas as marca como "Sem responsável" se ele era o único atribuído.

**Prioridade:** Must

---

### 12.3 Requisitos Não Funcionais — Épico 8

| ID | Requisito | Métrica de Aceite |
|---|---|---|
| RNF-801 | Isolamento multi-tenant | 100% das consultas a dados de tarefas, projetos e documentos devem respeitar Row-Level Security por `tenant_id` (Documento Institucional Mestre, seção 14) |
| RNF-802 | Propagação de alteração de RBAC | Mudanças de permissão refletidas em no máximo 5 segundos em sessões ativas |

---

## 13. Épico 9 — Segurança, LGPD e Auditoria

### 13.1 Descrição

Requisitos de conformidade regulatória e governança de dados, conforme detalhado no Documento Institucional Mestre, seção 14.

### 13.2 Histórias de Usuário

---

**US-901 — Exportação de Dados Pessoais (Portabilidade LGPD)**
> **Como** um usuário,
> **quero** solicitar a exportação de todos os meus dados pessoais armazenados na plataforma,
> **para** exercer meu direito de portabilidade garantido pela LGPD.

**Critérios de Aceite:**
- [ ] A opção "Exportar meus dados" está disponível nas configurações de conta do usuário;
- [ ] O arquivo exportado (formato JSON ou CSV) inclui dados de perfil, tarefas atribuídas, comentários e documentos criados pelo usuário;
- [ ] A exportação é processada de forma assíncrona, com notificação ao usuário quando concluída;
- [ ] O link de download expira em 24 horas por motivos de segurança.

**Prioridade:** Must

---

**US-902 — Exclusão de Conta e Direito ao Esquecimento**
> **Como** um usuário,
> **quero** solicitar a exclusão da minha conta e de meus dados pessoais,
> **para** exercer meu direito ao esquecimento garantido pela LGPD.

**Critérios de Aceite:**
- [ ] A solicitação de exclusão exige confirmação explícita (digitar o e-mail da conta) para evitar exclusões acidentais;
- [ ] Dados pessoais identificáveis são anonimizados (ex: nome substituído por "Usuário Removido"), preservando a integridade de relatórios agregados de produtividade (conforme Documento Institucional Mestre, seção 14);
- [ ] Tarefas e comentários do usuário excluído permanecem visíveis para a equipe, atribuídos ao registro anonimizado;
- [ ] O processo de anonimização é registrado na trilha de auditoria (US-903).

**Prioridade:** Must

---

**US-903 — Trilha de Auditoria de Alterações**
> **Como** um Administrador,
> **quero** consultar um histórico de alterações feitas em tarefas e configurações críticas do workspace,
> **para** atender requisitos de auditoria interna ou externa.

**Critérios de Aceite:**
- [ ] Toda alteração em tarefas, projetos e configurações de permissão gera um registro de auditoria com: usuário responsável, timestamp, valor anterior e novo valor (armazenados em JSONB, conforme Documento Institucional Mestre, seção 14);
- [ ] O painel de auditoria permite filtrar por usuário, tipo de alteração e período;
- [ ] Registros de auditoria não podem ser editados ou excluídos por nenhum usuário, incluindo Administradores (somente leitura).

**Prioridade:** Should

---

### 13.3 Requisitos Não Funcionais — Épico 9

| ID | Requisito | Métrica de Aceite |
|---|---|---|
| RNF-901 | Notificação de incidentes de segurança | Procedimento operacional para notificação à ANPD e usuários afetados em até 3 dias úteis (Documento Institucional Mestre, seção 14) |
| RNF-902 | Retenção de logs de auditoria | Mínimo de 12 meses, armazenados em schema `audit.change_log` separado dos dados operacionais |

---

## 14. Épico 10 — Integrações com Terceiros

### 14.1 Descrição

Conectores que ampliam o ecossistema do CONECCTA, identificados no Documento Institucional Mestre (seção 7) como vetores potenciais de retenção.

### 14.2 Histórias de Usuário

---

**US-1001 — Integração com GitHub**
> **Como** um desenvolvedor,
> **quero** vincular um repositório GitHub a um projeto do CONECCTA,
> **para** que o status de tarefas seja atualizado automaticamente quando Pull Requests forem mesclados.

**Critérios de Aceite:**
- [ ] A vinculação é feita via OAuth do GitHub, com seleção do(s) repositório(s) desejado(s);
- [ ] Uma regra de automação padrão pode ser ativada: "Quando um PR referenciando esta tarefa for mesclado, mover para 'Concluído'";
- [ ] O modal de detalhe da tarefa (US-205) exibe o status do PR vinculado (Aberto, Em revisão, Mesclado) com seu próprio indicador granular.

**Prioridade:** Could

---

**US-1002 — Notificações via Slack**
> **Como** um Gestor de Equipe,
> **quero** receber notificações de alertas de IA e atualizações de Milestones em um canal do Slack,
> **para** acompanhar o projeto sem precisar abrir o CONECCTA constantemente.

**Critérios de Aceite:**
- [ ] A integração permite selecionar quais tipos de evento são enviados ao Slack (alertas de risco, conclusão de Milestone, menções);
- [ ] As mensagens enviadas ao Slack seguem um formato consistente, incluindo link direto para o item correspondente no CONECCTA;
- [ ] A integração pode ser desativada a qualquer momento sem afetar o funcionamento da plataforma.

**Prioridade:** Could

---

## 15. Matriz de Rastreabilidade — Épicos × Personas

| Épico | P1 (Autônomo) | P2 (Gestor) | P3 (Executivo) | P4 (Dev) |
|---|---|---|---|---|
| E1 — Onboarding | ✔ | ✔ | ✔ | ✔ |
| E2 — Kanban | ✔ | ✔ | — | ✔ |
| E3 — Documentação | — | ✔ | ✔ | ✔ |
| E4 — Timeline/Gantt | — | ✔ | ✔ | — |
| E5 — Busca/Cmd+K | — | — | — | ✔ |
| E6 — Dashboards/BI | — | ✔ | ✔ | — |
| E7 — IA Preditiva | — | ✔ | ✔ | — |
| E8 — RBAC/Admin | — | ✔ | ✔ | — |
| E9 — LGPD/Auditoria | ✔ | ✔ | ✔ | ✔ |
| E10 — Integrações | — | ✔ | — | ✔ |

---

## 16. Resumo de Priorização do MVP

### Must (Bloqueadores de Lançamento)
- E1: US-101, US-102, US-103, US-104
- E2: US-201, US-202, US-203, US-204, US-205
- E5: US-501, US-502
- E6: US-601
- E8: US-801, US-802
- E9: US-901, US-902

### Should (Lançamento Idealmente Inclui)
- E2: US-206
- E3: US-301, US-302, US-303
- E4: US-401
- E5: US-503
- E6: US-602
- E7: US-701
- E9: US-903

### Could (Pós-MVP / Iterações Próximas)
- E4: US-402
- E6: US-603, US-604
- E7: US-702
- E10: US-1001, US-1002

### Won't (Fora do Escopo desta Versão)
- Aplicativos móveis nativos;
- Integrações com ERPs corporativos;
- Editor colaborativo multiplayer em tempo real.

---

## 17. Critérios de Aceite Globais (Aplicáveis a Todas as Histórias)

Os seguintes critérios, derivados do design.md, aplicam-se transversalmente a toda funcionalidade desenvolvida, independentemente de estarem listados individualmente em cada história:

- [ ] Contraste de texto atende ao mínimo AA (4.5:1) em ambos os temas claro e escuro;
- [ ] Todo elemento interativo possui estado de foco visível via teclado;
- [ ] Nenhuma informação é transmitida exclusivamente por cor — indicadores granulares sempre acompanham texto ou tooltip;
- [ ] `prefers-reduced-motion` desativa animações não essenciais;
- [ ] Componentes seguem os tokens de cor, tipografia e espaçamento definidos em design.md — nenhuma cor ou fonte "ad-hoc" fora do sistema é introduzida sem atualização do design.md correspondente.

---

