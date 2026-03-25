const LoginPage = require('../pageobjects/login.page');
const InventoryPage = require('../pageobjects/inventory.page');

describe('UC-2 Handling Latency', () => {

    it('should handle slow user without pause/sleep', async () => {
         console.log('🔹 Starting performance test');
        await LoginPage.open();

        await LoginPage.login('performance_glitch_user', 'secret_sauce');
        console.log('Logging in as performance_glitch_user');


        await InventoryPage.waitForPageLoaded();
        console.log('Inventory loaded');

        await expect(InventoryPage.inventoryContainer).toBeDisplayed();
        

        await InventoryPage.openMenu();
        console.log('Menu opened');

        await InventoryPage.resetAppState();
        console.log('App state reset');

        await InventoryPage.logout();
        console.log('Logged out');
    });

});