# Caderneta Digital

Aplicação web para coordenação escolar do ensino médio, com gestão de turnos, turmas, alunos, ocorrências, medidas disciplinares, comunicações e relatórios.

## Funcionalidades

- Login por perfil de acesso (demonstração).
- Visão geral com indicadores do turno.
- Gestão de turmas e classes.
- Consulta e cadastro de alunos.
- Registro de ocorrências com nível, estado e alunos associados.
- Acompanhamento de medidas aplicadas e contacto com encarregados.
- Registo de comunicações e agendamento de reuniões.
- Relatórios por turma.
- Gestão de utilizadores/permissões e configurações da instituição.

## Tecnologias

- React 19 + TypeScript
- Vite 8
- Tailwind CSS v4 (`@tailwindcss/vite`)
- React Router 7
- Lucide React
- pnpm

## Pré-requisitos

- Node.js `22`
- pnpm `10.34.3`

As versões recomendadas estão em `.mise.toml`. Com o [mise](https://mise.jdx.dev/) instalado:

```bash
mise install
```

## Instalação

```bash
pnpm install
```

## Executar o sistema

### Ambiente de desenvolvimento

```bash
pnpm dev
```

O servidor Vite usa a porta `8443` por padrão (ou a porta definida na variável `PORT`).
Acesse no navegador: `http://localhost:8443`

> No ambiente Figma Make, o servidor de desenvolvimento pode já estar em execução.

### Build de produção

```bash
pnpm build
```

### Pré-visualizar o build

```bash
pnpm preview
```

### Formatação do código

```bash
pnpm format
```

## Acesso de demonstração

- Perfil: qualquer perfil disponível no ecrã de login
- Palavra-passe: `admin123`

## Estrutura principal

- `src/main.tsx` — ponto de entrada da aplicação React.
- `src/App.tsx` — exporta a aplicação principal.
- `src/app/App.tsx` — configura o `RouterProvider`.
- `src/app/routes.tsx` — rotas e telas da aplicação (login e dashboard).
- `src/index.css` — estilos globais e import do Tailwind CSS.
- `index.html` — shell HTML da aplicação.
- `vite.config.ts` — configuração do Vite (plugins, alias `@` e servidor).
- `.figma/make/site.json` — metadados/configuração do site no Figma Make.

## Observações

- Os dados apresentados são de demonstração (mockados no código).
- A sessão e os alunos adicionados são guardados no `localStorage` do navegador (`caderneta-session` e `caderneta-students`).
- Não há scripts de testes/lint configurados no `package.json` neste momento.
