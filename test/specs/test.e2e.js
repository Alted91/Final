const LoginPage = require('../pageobjects/login.page');

describe('Login Test', () => {
    it('should show error with empty credentials', () => {
        LoginPage.open();
        LoginPage.login('', '');

        expect(LoginPage.errorMessage).toBeExisting();
    });
});