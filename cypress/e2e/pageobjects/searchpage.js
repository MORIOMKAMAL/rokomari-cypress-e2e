class SearchPage {
  visit() {
    cy.visit('https://www.rokomari.com/');
  }
  closePopupIfPresent() {
    cy.get('body').then($body => {
      if ($body.find('.popup-modal, .promo-modal-class').length) {
        cy.get('.popup-modal .close-btn, .promo-modal-class .close-btn').click({ multiple: true, force: true });
      }
    });
  }
  searchForProduct(product) {
    cy.get('input[placeholder="Search"]').type(`${product}{enter}`);
  }
  addFirstProductToCart() {
    cy.get('.search-results-class .add-to-cart-btn').first().click();
  }
}
export default SearchPage;
