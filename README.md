# BikeBoard: testes E2E com Cypress

![E2E Tests](https://github.com/XvKmaxXv/bikeboard-cypress/actions/workflows/e2e-tests.yml/badge.svg?branch=main)
![Cypress](https://img.shields.io/badge/Cypress-69D3A7?style=flat-square&logo=cypress&logoColor=black)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)

Automação de **testes E2E** com Cypress para o BikeBoard, uma plataforma de classificados para compra e venda de bicicletas.

> Projeto de estudo desenvolvido no curso **[One Click Testing](https://www.udemy.com/course/one-click-testing)** (Udemy). A aplicação testada e a base do projeto vêm do curso; a automação foi feita por mim. A mesma aplicação também está automatizada com Playwright e Robot Framework (ver [Outras versões](#outras-versões)).

## Sumário

- [Stack](#stack)
- [Cenários cobertos](#cenários-cobertos)
- [Estrutura do projeto](#estrutura-do-projeto)
- [Como rodar](#como-rodar)
- [CI/CD](#cicd)
- [Boas práticas aplicadas](#boas-práticas-aplicadas)
- [Além do curso](#além-do-curso)
- [Outras versões](#outras-versões)

## Stack

| Ferramenta | Uso |
| --- | --- |
| Cypress | Testes E2E em Chrome, Firefox e Edge |
| JavaScript | Linguagem dos testes |
| serve | Servidor estático da aplicação |
| start-server-and-test | Sobe a aplicação antes dos testes e derruba no fim |
| dotenv | Configuração por variáveis de ambiente |

## Cenários cobertos

**6 testes E2E** do cadastro de anúncio. A aplicação não tem back-end, então as respostas da API são simuladas com `cy.intercept`.

| Funcionalidade | Cenários |
| --- | --- |
| Cadastro de anúncio | Cadastro com sucesso · todos os campos obrigatórios vazios · WhatsApp com formato inválido · WhatsApp com menos de 10 dígitos · descrição com menos de 30 caracteres · preço abaixo de R$ 100 |

## Estrutura do projeto

```
bikeboard-cypress/
├── cypress/
│   ├── e2e/
│   │   └── ads.cy.js      # Cadastro de anúncio
│   ├── fixtures/
│   │   └── bike.js        # Massa de dados
│   └── support/
│       ├── actions/       # Comandos customizados do cadastro
│       ├── mocks/         # Respostas simuladas da API
│       ├── commands.js
│       └── e2e.js
├── src/                   # Build da aplicação (vem do curso)
├── .github/workflows/     # Pipeline de CI
├── .env.example
└── cypress.config.js
```

## Como rodar

### Pré-requisitos

- [Node.js](https://nodejs.org/) 22 ou superior
- [Yarn](https://yarnpkg.com/)
- Google Chrome

### Instalação

```bash
git clone https://github.com/XvKmaxXv/bikeboard-cypress.git
cd bikeboard-cypress
yarn install
cp .env.example .env
```

### Testes

```bash
# Sobe a aplicação e roda todos os testes no Chrome, sem interface
yarn test

# Modo interativo: aplicação num terminal, Cypress no outro
yarn start
yarn cy:open
```

### Variáveis de ambiente

| Variável | Descrição | Exemplo |
| --- | --- | --- |
| `BASE_URL` | URL da aplicação | `http://localhost:3000` |

## CI/CD

Os testes rodam no **GitHub Actions** a cada push e pull request na `main`, com a action oficial do Cypress. Pela aba **Actions** também dá para rodar manualmente e escolher o navegador (Chrome, Firefox ou Edge). O vídeo de cada execução e os screenshots das falhas ficam disponíveis como artefatos.

## Boas práticas aplicadas

- **Comandos customizados** (`support/actions/`): os testes chamam `cy.fillAdForm()` e `cy.submitAdForm()` em vez de repetir seletores
- **Mock da API** com `cy.intercept`, já que a aplicação não tem back-end
- **Massa de dados centralizada** em `fixtures/`, com variações por cenário (`{ ...myBike, price: 99 }`)
- **Vídeo de cada execução** no CI
- URL da aplicação fora do código, em variável de ambiente

## Além do curso

_Em construção._

## Outras versões

_Em construção._

---

Feito por **Matheus Peyerl** · [LinkedIn](https://www.linkedin.com/in/matheus-peyerl) · [GitHub](https://github.com/XvKmaxXv)
