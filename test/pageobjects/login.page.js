const Page = require('./page');

class LoginPage extends Page {

    get username() {
        return $('#user-name');
    }

    get password() {
        return $('#password');
    }

    get loginBtn() {
        return $('#login-button');
    }

    get errorMessage() {
        return $('h3[data-test="error"]');
    }

    async open() {
        await super.open('/');
    }

async login(username, password) {
    await this.username.waitForDisplayed();
    await this.username.setValue(username);

    await this.password.setValue(password);
    await this.loginBtn.click();
}
}

module.exports = new LoginPage();