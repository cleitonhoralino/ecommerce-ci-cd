# E-commerce — Testes Automatizados e CI/CD

## Sobre o projeto

Este projeto consiste em uma aplicação de e-commerce desenvolvida anteriormente em outra oportunidade acadêmica e utilizada como base para a realização desta atividade.

A partir da aplicação existente, foram realizadas adaptações e novas implementações para atender aos requisitos propostos, com foco em testes automatizados e integração contínua (CI).

O objetivo foi aplicar na prática conceitos de qualidade de software, automação de testes e integração contínua, utilizando ferramentas que permitem verificar automaticamente as alterações realizadas no código.

## Tecnologias utilizadas

- React
- TypeScript
- Vite
- Tailwind CSS
- Node.js
- Vitest
- Git e GitHub
- GitHub Actions

## Implementações realizadas nesta atividade

- Configuração do ambiente de testes automatizados utilizando Vitest.
- Desenvolvimento de testes unitários para as funcionalidades de filtros de produtos.
- Validação da pesquisa de produtos, incluindo buscas sem acentuação.
- Testes de filtragem por categoria.
- Testes de combinação entre pesquisa textual e categoria.
- Testes de ordenação crescente e decrescente.
- Validação do retorno de listas vazias quando nenhum produto é encontrado.
- Configuração de um pipeline de integração contínua utilizando GitHub Actions.
- Automatização da instalação de dependências, execução dos testes e geração do build.

## Testes automatizados

Foram implementados 6 testes automatizados para validar as funcionalidades de filtragem e ordenação de produtos.

Os testes verificam:

1. Pesquisa ignorando acentos.
2. Filtragem por categoria.
3. Combinação de pesquisa textual e categoria.
4. Ordenação crescente.
5. Ordenação decrescente.
6. Retorno de lista vazia quando não há resultados.

Todos os 6 testes foram executados com sucesso no ambiente local.

## Pipeline CI/CD

Foi criado um workflow utilizando GitHub Actions, localizado em:

`.github/workflows/ci.yml`

O pipeline é executado automaticamente quando ocorre um `push` ou `pull request` nas branches `main` e `master`.

As etapas automatizadas são:

1. Download do código-fonte.
2. Configuração do Node.js.
3. Instalação das dependências.
4. Execução dos testes automatizados.
5. Geração do build da aplicação.

A execução do pipeline no GitHub Actions foi concluída com sucesso.

## Como executar o projeto

Instale as dependências:

```bash
npm install
```

Execute a aplicação em ambiente de desenvolvimento:

```bash
npm run dev
```

Execute os testes automatizados:

```bash
npm test
```

Gere o build da aplicação:

```bash
npm run build
```

## Repositório

https://github.com/cleitonhoralino/ecommerce-ci-cd

## Autor

Cleiton Horalino