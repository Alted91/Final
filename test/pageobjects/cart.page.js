const Page = require('./page');

class CartPage extends Page {

    get checkoutBtn() {
        return $('#checkout');
    }

    async proceedToCheckout() {
        await this.checkoutBtn.click();
    }
}

module.exports = new CartPage();