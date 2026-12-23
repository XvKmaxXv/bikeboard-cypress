import { myBike } from '../fixtures/bike'

describe('Cadastro de Anúncio', () => {
  beforeEach(() => {
    cy.gotoHomePage()
    cy.clickAdvertiseLink()
  })

  it('deve cadastrar um anúncio com sucesso', { tags: '@CAD0001' }, () => {
    cy.setupAdCreationMock(myBike)
    cy.fillAdForm(myBike)
    cy.submitAdForm()

    cy.url().should('include', '/sucesso')
    cy.get('h3').contains('Anúncio Enviado com Sucesso!').should('be.visible')

    cy.contains('Obrigado por escolher o BikeBoard para anunciar sua bicicleta').should(
      'be.visible'
    )

    cy.contains('Seu anúncio foi enviado para nossa equipe de moderação').should('be.visible')
  })

  it(
    'deve exibir erro em cada campo obrigatório quando o formulário é enviado vazio',
    { tags: '@CAD0002' },
    () => {
      cy.submitAdForm()

      const expectedAlerts = [
        'Título deve ter pelo menos 10 caracteres',
        'Descrição deve ter pelo menos 30 caracteres',
        'Marca é obrigatória',
        'Modelo é obrigatório',
        'Preço mínimo é R$ 100',
        'Ano é obrigatório',
        'Nome é obrigatório',
        'WhatsApp inválido (formato: 11999999999)'
      ]

      expectedAlerts.forEach(msg => {
        cy.contains(msg).should('be.visible')
      })
    }
  )

  it('não deve cadastrar quando o WhatsApp tem formato inválido', { tags: '@CAD0003' }, () => {
    cy.fillAdForm({ ...myBike, whatsapp: '1111' })
    cy.submitAdForm()

    cy.contains('WhatsApp inválido (formato: 11999999999)').should('be.visible')
  })

  it('não deve cadastrar quando o WhatsApp tem menos de 10 dígitos', { tags: '@CAD0004' }, () => {
    cy.fillAdForm({ ...myBike, whatsapp: '119999999' })
    cy.submitAdForm()

    cy.contains('WhatsApp deve ter 10 ou 11 dígitos').should('be.visible')
  })

  it(
    'não deve cadastrar quando a descrição tem menos de 30 caracteres',
    { tags: '@CAD0005' },
    () => {
      cy.fillAdForm({ ...myBike, description: 'Bike muito bonita!' })
      cy.submitAdForm()

      cy.contains('Descrição deve ter pelo menos 30 caracteres').should('be.visible')
    }
  )

  it('não deve cadastrar quando o preço é menor que R$ 100', { tags: '@CAD0006' }, () => {
    cy.fillAdForm({ ...myBike, price: 99 })
    cy.submitAdForm()
    cy.alertMessage('Preço (R$) *', 'Preço mínimo é R$ 100')
  })

  it('não deve cadastrar quando o título passa de 80 caracteres', { tags: '@CAD0007' }, () => {
    cy.fillAdForm({ ...myBike, title: 'a'.repeat(81) })
    cy.submitAdForm()
    cy.alertMessage('Título do Anúncio *', 'Título deve ter no máximo 80 caracteres')
  })

  it('não deve cadastrar quando o título tem caracteres especiais', { tags: '@CAD0008' }, () => {
    cy.fillAdForm({ ...myBike, title: 'Caloi Cross 1994 - clássica e conservada$' })
    cy.submitAdForm()
    cy.alertMessage('Título do Anúncio *', 'Título contém caracteres inválidos')
  })

  it('não deve cadastrar quando a descrição passa de 800 caracteres', { tags: '@CAD0009' }, () => {
    cy.fillAdForm({ ...myBike, description: 'a'.repeat(801) })
    cy.submitAdForm()
    cy.alertMessage('Descrição Detalhada *', 'Descrição muito longa (máximo 800 caracteres)')
  })

  it('não deve cadastrar quando o preço passa de R$ 100 mil', { tags: '@CAD0010' }, () => {
    cy.fillAdForm({ ...myBike, price: 100001 })
    cy.submitAdForm()
    cy.alertMessage('Preço (R$) *', 'Preço máximo é R$ 100.000')
  })

  it('não deve cadastrar quando o ano é anterior a 1980', { tags: '@CAD0011' }, () => {
    cy.fillAdForm({ ...myBike, year: 1979 })
    cy.submitAdForm()
    cy.alertMessage('Ano de Fabricação *', 'Ano mínimo é 1980')
  })

  it('não deve cadastrar quando o ano é posterior ao ano que vem', { tags: '@CAD0012' }, () => {
    const currentYear = new Date().getFullYear()
    const invalidYear = currentYear + 2
    const maxYear = currentYear + 1
    cy.fillAdForm({ ...myBike, year: invalidYear })
    cy.submitAdForm()
    cy.alertMessage('Ano de Fabricação *', `Ano máximo é ${maxYear}`)
  })

  it('não deve cadastrar quando o nome tem números', { tags: '@CAD0013' }, () => {
    cy.fillAdForm({ ...myBike, sellerName: 'Matheus Peyerl 666' })
    cy.submitAdForm()
    cy.alertMessage('Seu Nome *', 'Nome deve conter apenas letras')
  })

  it('deve cadastrar com uma marca fora da lista ("Outra")', { tags: '@CAD0014' }, () => {
    cy.setupAdCreationMock(myBike)
    cy.fillAdForm({ ...myBike, brand: 'Outra' })
    cy.get('input[placeholder="Digite o nome da marca"]').type('MatheusBike')
    cy.submitAdForm()
    cy.wait('@createAd').its('request.body.marca').should('eq', 'MatheusBike')
    cy.url().should('include', '/sucesso')
  })

  it('deve enviar o ano como número e o WhatsApp só com dígitos', { tags: '@CAD0015' }, () => {
    cy.setupAdCreationMock(myBike)
    cy.fillAdForm(myBike)
    cy.submitAdForm()
    cy.wait('@createAd')
      .its('request.body')
      .then(body => {
        expect(body.anoFabricacao).to.equal(1994)
        expect(body.whatsapp).to.equal('11930091001')
        expect(body.preco).to.equal(1800)
      })
  })

  it('deve formatar o preço e o WhatsApp enquanto o usuário digita', { tags: '@CAD0016' }, () => {
    cy.fillAdForm(myBike)
    cy.fieldValue('Preço (R$) *', '1.800')
    cy.fieldValue('WhatsApp *', '(11) 93009-1001')
  })

  it('deve avisar quando a API falha ao criar o anúncio', { tags: '@CAD0017' }, () => {
    cy.setupAdCreationErrorMock()
    cy.fillAdForm(myBike)
    cy.submitAdForm()
    cy.contains('Erro interno do servidor').should('be.visible')
    cy.contains('Tente novamente em alguns minutos').should('be.visible')
    cy.url().should('include', '/cadastrar')
    cy.contains('button', 'Publicar Anúncio').should('be.enabled')
  })

  it('deve mostrar a mensagem da API quando ela recusa o anúncio', { tags: '@CAD0018' }, () => {
    cy.setupAdRejectionMock('Já existe um anúncio com este título')
    cy.fillAdForm(myBike)
    cy.submitAdForm()
    cy.contains('Já existe um anúncio com este título').should('be.visible')
    cy.contains('Verifique os dados e tente novamente').should('be.visible')
    cy.url().should('include', '/cadastrar')
    cy.contains('button', 'Publicar Anúncio').should('be.enabled')
  })
})
