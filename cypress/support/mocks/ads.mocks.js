Cypress.Commands.add('setupAdCreationMock', (bikeData) => {

  cy.intercept('POST', '**/anuncios', {
    statusCode: 201,
    body: {
      sucesso: true,
      mensagem: "Anúncio criado com sucesso!",
      anuncio: {
        id: 1,
        titulo: bikeData.title,
        descricao: bikeData.description,
        marca: bikeData.brand,
        modelo: bikeData.model,
        preco: bikeData.price,
        anoFabricacao: bikeData.year,
        nomeVendedor: bikeData.sellerName,
        whatsapp: bikeData.whatsapp,
        status: "em analise",
        criadoEm: new Date().toISOString(),
        atualizadoEm: new Date().toISOString()
      }
    }
  }).as('createAd')
})

Cypress.Commands.add('setupAdCreationErrorMock', () => {
  cy.intercept('POST', '**/anuncios', {
    statusCode: 500,
    body: { sucesso: false, erro: 'Falha no banco de dados' }
  }).as('createAd')
})

Cypress.Commands.add('setupAdRejectionMock', message => {
  cy.intercept('POST', '**/anuncios', {
    statusCode: 200,
    body: { sucesso: false, erro: message }
  }).as('createAd')
})

