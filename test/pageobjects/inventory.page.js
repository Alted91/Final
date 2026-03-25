const Page = require('./page');

class InventoryPage extends Page {

    get cartBtn() {
        return $('.shopping_cart_link');
    }

    get menuBtn() {
        return $('#react-burger-menu-btn');
    }

    get resetApp() {
        return $('#reset_sidebar_link');
    }

    get logoutBtn() {
        return $('#logout_sidebar_link');
    }

    get firstAddToCartBtn() {
        return $('button[data-test^="add-to-cart"]');
    }

    get inventoryContainer() {
        return $('#inventory_container');
    }

    async waitForPageLoaded() {
        await this.inventoryContainer.waitForDisplayed();
    }

    async addFirstItemToCart() {
        await this.firstAddToCartBtn.click();
    }

    async openCart() {
        await this.cartBtn.click();
    }
    
    async openMenu() {
        await this.menuBtn.waitForClickable();
        await this.menuBtn.click();
    }

    async resetAppState() {
        await this.resetApp.waitForClickable();
        await this.resetApp.click();
    }

    async logout() {
        await this.logoutBtn.waitForClickable();
        await this.logoutBtn.click();
    }


}

module.exports = new InventoryPage();