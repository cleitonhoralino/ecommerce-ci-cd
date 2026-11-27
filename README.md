
# E-commerce | Projeto de CI/CD

Projeto de uma aplicação de comércio eletrônico desenvolvido como atividade acadêmica, com foco na implementação de testes automatizados e integração contínua utilizando GitHub Actions.

## Sobre o projeto

O sistema de e-commerce permite a visualização e pesquisa de produtos, aplicação de filtros, ordenação e interação com funcionalidades de compra.

Além do desenvolvimento da aplicação, o projeto contempla práticas de qualidade de software e automação do processo de validação do código.

## Tecnologias utilizadas

- React
- TypeScript
- Vite
- Tailwind CSS
- Node.js
- Vitest
- Git e GitHub
- GitHub Actions

## Funcionalidades

- Listagem e visualização de produtos.
- Pesquisa de produtos.
- Filtros por categoria.
- Ordenação de produtos por preço.
- Funcionalidades de carrinho de compras.
- Interface responsiva.

## Testes automatizados

Os testes foram desenvolvidos utilizando Vitest, contemplando os seguintes cenários:

| Cenário | Resultado |
|---|---|
| Pesquisa ignorando acentos | Aprovado |
| Filtro por categoria | Aprovado |
| Combinação de pesquisa e categoria | Aprovado |
| Ordenação crescente | Aprovado |
| Ordenação decrescente | Aprovado |
| Retorno de lista vazia | Aprovado |

**Resultado: 6 testes aprovados.**

Para executar os testes:

```bash
npm test
```

## Integração contínua (CI)

O projeto utiliza GitHub Actions para automatizar a validação da aplicação.

O pipeline é executado automaticamente quando ocorre:

- Envio de código (push) para as branches `main` ou `master`.
- Criação ou atualização de Pull Requests direcionados a essas branches.

### Etapas do pipeline

1. Checkout do código.
2. Configuração do Node.js 20.
3. Instalação das dependências com `npm ci`.
4. Execução dos testes automatizados com `npm test`.
5. Geração do build de produção com `npm run build`.

## Como executar o projeto

### Pré-requisitos

- Node.js 20 ou superior.
- npm.

### Instalação

Clone o repositório:

```bash
git clone https://github.com/cleitonhoralino/ecommerce-ci-cd.git
```

Acesse a pasta do projeto:

```bash
cd ecommerce-ci-cd
```

Instale as dependências:

```bash
npm ci
```

Inicie o ambiente de desenvolvimento:

```bash
npm run dev
```

### Executar os testes

```bash
npm test
```

### Gerar build de produção

```bash
npm run build
```

## Estrutura do CI/CD

```text
.github/
└── workflows/
    └── ci.yml
```

## Autor

**Cleiton Horalino**

Projeto acadêmico - Engenharia de Software.
