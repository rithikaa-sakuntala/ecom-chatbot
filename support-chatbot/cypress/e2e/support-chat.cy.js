describe('Morrow House storefront and support chat', () => {
  beforeEach(() => {
    cy.visit('/')
  })

  it('renders the storefront, featured products, and welcome prompts', () => {
    cy.title().should('include', 'Morrow House')
    cy.get('h1').should('contain.text', 'Make room for')
    cy.get('.product-card').should('have.length', 3)
    cy.get('.chat-panel').should('be.visible')
    cy.contains('.message-row.assistant', 'Hi there! I’m June').should('be.visible')
    cy.contains('.prompt-list button', 'Where is my order?').should('be.visible')
  })

  it('minimizes and reopens the support chat', () => {
    cy.get('[aria-label="Minimize chat"]').click()
    cy.get('.chat-panel').should('not.exist')

    cy.get('[aria-label="Open customer support chat"]').click()
    cy.get('.chat-panel').should('be.visible')
  })

  it('fetches the order-help answer from a suggested question', () => {
    cy.contains('.prompt-list button', 'Where is my order?').click()

    cy.contains('.message-row.user', 'Where is my order?').should('be.visible')
    cy.contains('.message-row.assistant', 'I can’t access personal order details in this demo.')
      .should('be.visible')
    cy.get('.prompt-list').should('not.exist')
  })

  it('submits a typed shipping question and clears the composer on success', () => {
    cy.get('#chat-message').type('How long does shipping take?')
    cy.get('[aria-label="Send message"]').click()

    cy.contains('.message-row.user', 'How long does shipping take?').should('be.visible')
    cy.contains('.message-row.assistant', '1–2 business days').should('be.visible')
    cy.get('#chat-message').should('have.value', '')
  })

  it('shows a retry action after a server error and recovers', () => {
    cy.intercept(
      { method: 'POST', url: '/api/chat', times: 1 },
      { statusCode: 503, body: { error: 'Temporary support outage' } },
    ).as('failedChatRequest')

    cy.get('#chat-message').type('Tell me about shipping')
    cy.get('[aria-label="Send message"]').click()
    cy.wait('@failedChatRequest').its('response.statusCode').should('equal', 503)
    cy.get('[role="alert"]').should('contain.text', 'We couldn’t reach the help desk.')

    cy.get('[role="alert"] button').click()
    cy.contains('.message-row.assistant', '1–2 business days').should('be.visible')
    cy.get('[role="alert"]').should('not.exist')
  })

  it('rejects empty and oversized API messages with JSON validation errors', () => {
    cy.request({
      method: 'POST',
      url: '/api/chat',
      body: { message: '   ' },
      failOnStatusCode: false,
    }).then((response) => {
      expect(response.status).to.equal(400)
      expect(response.headers['content-type']).to.include('application/json')
    })

    cy.request({
      method: 'POST',
      url: '/api/chat',
      body: { message: 'x'.repeat(1001) },
      failOnStatusCode: false,
    }).then((response) => {
      expect(response.status).to.equal(400)
      expect(response.body.error).to.contain('1 to 1000 characters')
    })
  })
})
