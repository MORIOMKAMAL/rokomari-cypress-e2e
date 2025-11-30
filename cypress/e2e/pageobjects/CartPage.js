class CartPage {
  goToCart() {
    cy.get('.cart-link-class').click();
  }
  verifyProductInCart(productName) {
    cy.get('.cart-items-table-class').should('contain.text', productName);
  }
  verifyTotalAmount() {
    cy.get('.cart-total-amount-class')
      .invoke('text')
      .then((text) => {
        const amount = parseFloat(text.replace(/[^\d.]/g, ''));
        expect(amount).to.be.greaterThan(0);
      });
  }
}
export default CartPage;
