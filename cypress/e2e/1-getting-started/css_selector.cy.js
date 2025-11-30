describe('category selection of rokomary dot com', () => {
  it('redirect to the category page', () => {
    cy.visit('https://www.rokomari.com/')
    cy.title().then((title)=> {
        cy.log('page title: $(title)')

    });
    const publishermenu = '#js--publishers'
    cy.get(publishermenu).trigger('mouseover');
    cy.wait(500);

    const somoyprokason= '#js--publishers-menu > div > div.bangla-menu:nth-of-type(3) > li.nth-child(4) > a' 
    cy.get(somoyprokason).should('be.visible').click()
  })
})
