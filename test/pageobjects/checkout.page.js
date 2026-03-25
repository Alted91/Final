const Page = require('./page');

class CheckoutPage extends Page {

    get firstName() {
        return $('#first-name');
    }

    get lastName() {
        return $('#last-name');
    }

    get postalCode() {
        return $('#postal-code');
    }

    get continueBtn() {
        return $('#continue');
    }

    get errorMessage() {
        return $('h3[data-test="error"]');
    }

    async continueCheckout() {
        await this.continueBtn.click();
    }

    async fillPartialInfo(first, last) {
        await this.firstName.setValue(first);
        await this.lastName.setValue(last);
    }
}

module.exports = new CheckoutPage();