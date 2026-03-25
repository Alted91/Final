const LoginPage = require('../pageobjects/login.page');
const InventoryPage = require('../pageobjects/inventory.page');

describe('UC-2 Handling Latency', () => {

    it('should handle slow user without pause/sleep', async () => {
        await LoginPage.open();

        await LoginPage.login('performance_glitch_user', 'secret_sauce');


        await InventoryPage.waitForPageLoaded();

        await expect(InventoryPage.inventoryContainer).toBeDisplayed();

        await InventoryPage.openMenu();

        await InventoryPage.resetAppState();

        await InventoryPage.logout();
    });

});