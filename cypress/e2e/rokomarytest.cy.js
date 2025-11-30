// cypress/e2e/rokomariTest.cy.js

class SearchPage {
  visit() {
    cy.visit('https://www.rokomari.com/');
  }

  closePopupIfPresent() {
    cy.get('body').then(($body) => {
      // এখানে আসল popup selector বসাবে
      if ($body.find('.popup-modal, .popup, .modal').length > 0) {
        cy.get('.popup-modal .close, .popup .close, .modal .close')
          .click({ multiple: true, force: true });
      }
    });
  }

  searchForProduct(productName) {
    // আসল search box selector DevTools দিয়ে দেখে বসাও
    cy.get('input[placeholder="Search"], #search, .search-box')
      .first()
      .click()
      .type(`${productName}{enter}`);
  }

  addFirstSearchResultToCart() {
    // Search result এ first বইয়ের "Add to Cart" বাটনের selector বসাও
    cy.get('.book-list .book-item, .search-result-product')
      .first()
      .within(() => {
        cy.contains('Add to Cart', { matchCase: false }).click({ force: true });
      });
  }
}

class CartPage {
  openCart() {
    // Cart icon / link এর selector বসাও
    cy.get('a[href*="/cart"], .cart-menu, .header-cart-icon')
      .first()
      .click({ force: true });
  }

  verifyProductInCart(productName) {
    // Cart table/list এ product নাম আছে কিনা চেক
    cy.get('body').should('contain.text', productName);
  }

  verifyTotalAmountGreaterThanZero() {
    // Total payable amount এর selector বসাও
    cy.get('.cart-total, .total-amount, .grand-total')
      .first()
      .invoke('text')
      .then((text) => {
        const amount = parseFloat(text.replace(/[^\d.]/g, ''));
        expect(amount, 'Total amount should be > 0').to.be.greaterThan(0);
      });
  }
}

const searchPage = new SearchPage();
const cartPage = new CartPage();

describe('Rokomari E2E: Search -> Add to Cart -> Cart Verify', () => {
  const productName = 'নক্ষত্রের রাত'; // এখানে যে কোনো valid বইয়ের নাম দিতে পারো

  beforeEach(() => {
    // Application এর random JS error ignore করার জন্য
    cy.on('uncaught:exception', () => false);

    searchPage.visit();
    searchPage.closePopupIfPresent();
  });

  it('should search a book, add to cart and verify in cart', () => {
    searchPage.searchForProduct(productName);
    searchPage.addFirstSearchResultToCart();

    cartPage.openCart();
    cartPage.verifyProductInCart(productName);
    cartPage.verifyTotalAmountGreaterThanZero();
  });
});
