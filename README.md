# WebdriverIO Saucedemo Automation

## Project Overview

This project contains automated end-to-end tests for https://www.saucedemo.com/ using WebdriverIO.

The main objectives are:

* Validate form behavior using negative test scenarios
* Handle application latency without using hard waits
* Apply proper wait strategies
* Execute tests in parallel across multiple browsers

## Tech Stack

* WebdriverIO
* Mocha
* Node.js
* Page Object Model (POM)
* CSS Selectors

## Browsers

Tests are executed in parallel on:

* Firefox
* Microsoft Edge

Parallel execution is configured via the `capabilities` setting in `wdio.conf.js`.

## Project Structure

test/
pageobjects/
page.js
login.page.js
inventory.page.js
cart.page.js
checkout.page.js
specs/
negative.e2e.js
performance.e2e.js
data/
users.js

## Test Scenarios

UC-1 Form Validation (Negative Testing):

* Login with empty username and password
* Login with username only (missing password)
* Checkout with missing postal code

UC-2 Handling Latency:

* Login using performance_glitch_user
* Handle delayed page load without using pause or sleep
* Use explicit waits such as waitForDisplayed and waitForClickable
* Reset application state
* Logout

## How to Run

Install dependencies:
npm install

Run tests:
npx wdio run wdio.conf.js

## Implementation Details

* Page Object Model is used for maintainability and readability
* No hard-coded waits are used
* Smart waits ensure stability in slow conditions
* Tests are executed in parallel across browsers

## Wait Strategy

The framework uses explicit waits instead of hard-coded delays:

- waitForDisplayed()
- waitForClickable()

This ensures stable execution, especially for the `performance_glitch_user`, which simulates slow application behavior.

No `pause()` or `sleep()` methods are used.

## Expected Results

* All tests pass successfully
* Tests run across multiple browsers
* Stable execution even under simulated latency
