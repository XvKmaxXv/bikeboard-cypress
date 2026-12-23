describe('Pagina Inexistente', () => {
  it('deve mostrar a página 404 em uma rota inexistente', { tags: '@PNF0001' }, () => {
    cy.visit('/pagina-inexistente')
    cy.contains('404').should('be.visible')
    cy.contains('Página Não Encontrada').should('be.visible')
    cy.url().should('include', '/pagina-inexistente')
  })

  it('deve voltar ao início a partir da página 404', { tags: '@PNF0002' }, () => {
    cy.visit('/pagina-inexistente')
    cy.contains('Voltar ao Início').should('be.visible')
    cy.contains('button', 'Voltar ao Início').click()
    cy.url().should('include', '/')
  })

  it('deve ir para os anúncios a partir da página 404', { tags: '@PNF0003' }, () => {
    cy.visit('/pagina-inexistente')
    cy.contains('Ver Anúncios').should('be.visible')
    cy.contains('button', 'Ver Anúncios').click()
    cy.url().should('include', '/board')
  })
})
