describe('template spec', () => {
  it('passes', () => {
    cy.visit('https://demo.evershop.io/')
    cy.get(':nth-child(1) > .product-thumbnail-listing').click();
  })
})