# BikeBoard: testes E2E com Cypress
 
![E2E Tests](https://github.com/matheus-peyerl/bikeboard-cypress/actions/workflows/e2e-tests.yml/badge.svg?branch=main)
![Cypress](https://img.shields.io/badge/Cypress-69D3A7?style=flat-square&logo=cypress&logoColor=black)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![Prettier](https://img.shields.io/badge/Prettier-F7B93E?style=flat-square&logo=prettier&logoColor=black)
 
Automação de **testes E2E** com Cypress para o BikeBoard, uma plataforma de classificados para compra e venda de bicicletas.
 
> Projeto de estudo desenvolvido no curso **[One Click Testing](https://www.udemy.com/course/one-click-testing)** , do **Fernando Papito** (Udemy). A aplicação testada e a base do projeto vêm do curso; a automação foi feita por mim. A mesma aplicação também está automatizada com Playwright e Robot Framework (ver [Outras versões](#outras-versões)).
 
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
| @cypress/grep | Rodar testes pelo ID (tag) |
| Prettier | Formatação do código, conferida no CI |
| serve | Servidor estático da aplicação |
| start-server-and-test | Sobe a aplicação antes dos testes e derruba no fim |
| dotenv | Configuração por variáveis de ambiente |
 
## Cenários cobertos
 
**23 testes E2E**. A aplicação não tem back-end, então as respostas da API são simuladas com `cy.intercept`.
 
| Funcionalidade | Testes | Cenários |
| --- | --- | --- |
| Cadastro de anúncio | 18 | Cadastro com sucesso · campos obrigatórios · limites de título, descrição, preço e ano · formato do nome e do WhatsApp · marca "Outra" · máscaras · dados enviados para a API · falha e recusa da API |
| Listagem de anúncios | 2 | Anúncios aprovados · lista vazia |
| Página não encontrada | 3 | Página 404 · voltar ao início · ir para os anúncios |
 
Cada teste tem um ID como tag (`@CAD0001`, `@BRD0001`, `@PNF0001`…), o mesmo nas versões em Playwright e Robot Framework.
 
## Estrutura do projeto
 
```
bikeboard-cypress/
├── cypress/
│   ├── e2e/
│   │   ├── ads.cy.js          # Cadastro de anúncio
│   │   ├── board.cy.js        # Listagem de anúncios
│   │   └── not-found.cy.js    # Página 404
│   ├── fixtures/
│   │   └── bike.js            # Massa de dados
│   └── support/
│       ├── actions/           # Comandos customizados (abrir, preencher, enviar, conferir)
│       ├── mocks/             # Respostas simuladas da API (cadastro e listagem)
│       ├── commands.js
│       └── e2e.js
├── src/                       # Build da aplicação (vem do curso)
├── .github/workflows/         # Pipeline de CI
├── .vscode/settings.json      # Prettier como formatador no VS Code
├── .env.example
├── .prettierrc.json
└── cypress.config.js
```
 
## Como rodar
 
### Pré-requisitos
 
- [Node.js](https://nodejs.org/) 22 ou superior
- [Yarn](https://yarnpkg.com/)
- Google Chrome
 
### Instalação
 
```bash
git clone https://github.com/matheus-peyerl/bikeboard-cypress.git
cd bikeboard-cypress
yarn install
cp .env.example .env
```
 
### Testes
 
```bash
# Sobe a aplicação e roda todos os testes no Chrome, sem interface
yarn test
```
 
Para os comandos abaixo, a aplicação precisa estar no ar em outro terminal, com `yarn start`.
 
```bash
# Modo interativo
yarn cy:open
 
# Só um cenário, pelo ID
yarn cy:run --expose grepTags=@CAD0015
```
 
### Formatação
 
```bash
# Formata todos os arquivos
yarn format
 
# Só confere, sem alterar (o mesmo que o CI roda)
yarn format:check
```
 
### Variáveis de ambiente
 
| Variável | Descrição | Exemplo |
| --- | --- | --- |
| `BASE_URL` | URL da aplicação | `http://localhost:3000` |
 
## CI/CD
 
Os testes rodam no **GitHub Actions** a cada push e pull request na `main`, com a action oficial do Cypress. Antes dos testes, o pipeline confere a formatação com o Prettier: se algum arquivo estiver fora do padrão, o job falha. Pela aba **Actions** também dá para rodar manualmente e escolher o navegador (Chrome, Firefox ou Edge). O vídeo de cada execução e os screenshots das falhas ficam disponíveis como artefatos.
 
## Boas práticas aplicadas
 
- **Comandos customizados** (`support/actions/`): os testes chamam `cy.fillAdForm()`, `cy.submitAdForm()`, `cy.alertMessage()` e `cy.fieldValue()` em vez de repetir seletores
- **Mock da API** com `cy.intercept`, já que a aplicação não tem back-end, simulando sucesso, recusa e falha
- **Conferência da requisição** com `cy.wait('@alias')`, além do que aparece na tela
- **Massa de dados centralizada** em `fixtures/`, com variações por cenário (`{ ...myBike, price: 99 }`)
- **Datas calculadas no teste** (`new Date().getFullYear()`), para o teste do ano máximo continuar certo nos próximos anos
- **IDs como tag** com o `@cypress/grep`, para rodar um cenário pelo ID sem mudar o título
- **Chrome como navegador padrão** (`defaultBrowser`), sem depender do Electron
- **Vídeo de cada execução** no CI
- **Prettier** com conferência no CI
- URL da aplicação fora do código, em variável de ambiente
 
## Além do curso
 
O curso cobre 6 cenários do cadastro. Por conta própria, acrescentei:
 
- **17 cenários autorais**, com o resultado esperado tirado do comportamento de cada rota da aplicação
- **IDs por cenário** (`CAD0001`, `BRD0001`, `PNF0001`…), iguais nas versões em Playwright, Cypress e Robot Framework, usados como tag para rodar um teste pelo ID
- **Testes da listagem de anúncios e da página 404**, que o curso não cobre
- **Conferência dos dados enviados para a API**, além do que aparece na tela
- **Correção de um bug do curso**: o comando de preenchimento escolhia sempre a mesma marca, ignorando a massa de dados
- **Prettier** com conferência da formatação no CI
 
| ID | Cenário |
| --- | --- |
| CAD0007 | não deve cadastrar quando o título passa de 80 caracteres |
| CAD0008 | não deve cadastrar quando o título tem caracteres especiais |
| CAD0009 | não deve cadastrar quando a descrição passa de 800 caracteres |
| CAD0010 | não deve cadastrar quando o preço passa de R$ 100 mil |
| CAD0011 | não deve cadastrar quando o ano é anterior a 1980 |
| CAD0012 | não deve cadastrar quando o ano é posterior ao ano que vem |
| CAD0013 | não deve cadastrar quando o nome tem números |
| CAD0014 | deve cadastrar com uma marca fora da lista ("Outra") |
| CAD0015 | deve enviar o ano como número e o WhatsApp só com dígitos |
| CAD0016 | deve formatar o preço e o WhatsApp enquanto o usuário digita |
| CAD0017 | deve avisar quando a API falha ao criar o anúncio |
| CAD0018 | deve mostrar a mensagem da API quando ela recusa o anúncio |
| BRD0001 | deve listar os anúncios aprovados |
| BRD0002 | deve mostrar o estado vazio quando não há anúncios |
| PNF0001 | deve mostrar a página 404 em uma rota inexistente |
| PNF0002 | deve voltar ao início a partir da página 404 |
| PNF0003 | deve ir para os anúncios a partir da página 404 |
 
## Outras versões

A mesma aplicação, com os mesmos 23 testes e os mesmos IDs, automatizada com três ferramentas:

| | [Playwright](https://github.com/matheus-peyerl/bikeboard-playwright) | [Cypress](https://github.com/matheus-peyerl/bikeboard-cypress) | [Robot Framework](https://github.com/matheus-peyerl/bikeboard-robot) |
| --- | --- | --- | --- |
| Linguagem dos testes | JavaScript | JavaScript | Keywords (mocks em JavaScript) |
| Navegadores a cada push | Chromium, Firefox e WebKit | Chrome | Chromium |
| Outros navegadores | — | Firefox e Edge, na execução manual | Firefox e WebKit, na execução manual |
| Mock da API | `page.route` | `cy.intercept` | `page.route` via extensão JavaScript |
| Reaproveitamento | Funções de ação | Comandos customizados | Keywords em `.resource` |
| Subir a aplicação | `webServer` no config | `start-server-and-test` | Passo no workflow (`wait-on`) |
| Conferir a requisição | `waitForRequest` | `cy.wait('@alias')` | `Promise To` + `Wait For Request` |
| Texto exato | `{ exact: true }` | regex `/^…$/` | `text="…"` |
| Rodar um ID | `--grep @CAD0015` | `--expose grepTags=@CAD0015` (plugin `@cypress/grep`) | `--include CAD0015` |
| Linhas de código de teste | 492 | 337 | 455 |

### O que a comparação mostrou

- **Cypress** precisou de menos código para os mesmos cenários, porque o `cy.intercept` guarda a requisição pelo nome do mock e dispensa preparar a captura antes da ação.
- **Playwright** foi o único a rodar os 3 navegadores a cada push sem configuração extra, e o único que sobe a aplicação sozinho pelo próprio config.
- **Robot Framework** usa o Playwright por baixo, mas pede uma extensão em JavaScript para os mocks, e a lista de marcas precisou ser escolhida pelo clique na lista visível: a lista escondida some quando a opção "Outra" é escolhida e trava o `Select Options By`.
 
---
 
Feito por **Matheus Peyerl** · [LinkedIn](https://www.linkedin.com/in/matheus-peyerl) · [GitHub](https://github.com/matheus-peyerl)
