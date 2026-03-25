const LoginPage = require('../pageobjects/login.page');
const InventoryPage = require('../pageobjects/inventory.page');
const CheckoutPage = require('../pageobjects/checkout.page');
const CartPage = require('../pageobjects/cart.page');

it('should show error when postal code is missing', async () => {
    await LoginPage.open();
    await LoginPage.login('standard_user', 'secret_sauce');

    await InventoryPage.addFirstItemToCart();
    await InventoryPage.openCart();

    await CartPage.proceedToCheckout();
    
    await CheckoutPage.fillPartialInfo('John', 'Doe');
    await CheckoutPage.continueCheckout();

    await expect(CheckoutPage.errorMessage).toBeDisplayed();
    await expect(CheckoutPage.errorMessage).toHaveText(
        expect.stringContaining('Postal Code is required')
    );
});

describe('UC-1 Negative & Validation Tests', () => {

    it('should show error for empty username and password', async () => {
        await LoginPage.open();
        await LoginPage.login('', '');

        await expect(LoginPage.errorMessage).toBeDisplayed();
        await expect(LoginPage.errorMessage).toHaveText(
            expect.stringContaining('Username is required')
        );
    });

    it('should show error for missing password', async () => {
        await LoginPage.open();
        await LoginPage.login('standard_user', '');

        await expect(LoginPage.errorMessage).toBeDisplayed();
        await expect(LoginPage.errorMessage).toHaveText(
            expect.stringContaining('Password is required')
        );
    });

});