import { myBike } from '../fixtures/bike'

describe('Listagem de Anúncios', () => {
  it('deve listar os anúncios aprovados', { tags: '@BRD0001' }, () => {
    cy.setupBoardMock([myBike])
    cy.visit('/board')
    cy.wait('@listAds').its('request.url').should('include', 'status=aprovado')
    cy.contains(myBike.title).should('be.visible')
    cy.contains(`${myBike.brand} • ${myBike.model}`).should('be.visible')
    cy.contains(myBike.description).should('be.visible')
    cy.contains(myBike.sellerName).should('be.visible')
    cy.contains(/^1\.800$/).should('be.visible')
  })

  it('deve mostrar o estado vazio quando não há anúncios', { tags: '@BRD0002' }, () => {
    cy.setupBoardMock([])
    cy.visit('/board')
    cy.contains('Nenhuma bicicleta encontrada').should('be.visible')
    cy.contains('Seja o primeiro a anunciar').should('be.visible')
    cy.contains('a', 'Seja o primeiro a anunciar').click()
    cy.url().should('include', '/cadastrar')
  })
})
