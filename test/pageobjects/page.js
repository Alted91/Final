class Page {

    async open(path) {
        await browser.url(path);
    }

    async click(element) {
        await element.waitForClickable();
        await element.click();
    }

    async type(element, value) {
        await element.waitForDisplayed();
        await element.setValue(value);
    }

    async getText(element) {
        await element.waitForDisplayed();
        return element.getText();
    }
}

module.exports = Page;