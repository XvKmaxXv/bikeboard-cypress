const toApiAd = (bike, id) => ({
  id,
  titulo: bike.title,
  descricao: bike.description,
  marca: bike.brand,
  modelo: bike.model,
  preco: bike.price,
  anoFabricacao: bike.year,
  nomeVendedor: bike.sellerName,
  whatsapp: bike.whatsapp,
  status: 'aprovado',
  criadoEm: new Date().toISOString()
})

Cypress.Commands.add('setupBoardMock', bikes => {
  cy.intercept(
    { method: 'GET', pathname: '/api/anuncios' },
    {
      statusCode: 200,
      body: { sucesso: true, anuncios: bikes.map((bike, i) => toApiAd(bike, i + 1)) }
    }
  ).as('listAds')
})
