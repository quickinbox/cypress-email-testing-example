# Cypress email testing example

Test **email verification links** and **one-time codes (OTP)** in [Cypress](https://www.cypress.io) with real, disposable inboxes, without mocking your mailer.

Three small custom commands (`cy.createInbox()`, `cy.waitForEmail()`, `.emailLink()`) use the free [QuickInbox](https://quickinbox.net) API through `cy.request`, so your test can create an address, wait for the real email and use the link or code inside it.

- No signup and no API key for the free API
- No plugins, just `cy.request`
- One inbox per test, so specs stay independent

## Quick start

```bash
git clone https://github.com/ahmed0105275975-hue/cypress-email-testing-example
cd cypress-email-testing-example
npm install

# 1. Check the inbox commands work (no app needed)
npx cypress run --spec cypress/e2e/inbox.cy.js

# 2. Run the signup examples against your own app
APP_URL=http://localhost:3000 npx cypress run
```

## What's inside

| File | What it does |
|------|--------------|
| [`cypress/support/commands.js`](cypress/support/commands.js) | `cy.createInbox()`, `cy.waitForEmail()`, `.emailLink()` |
| [`cypress/e2e/inbox.cy.js`](cypress/e2e/inbox.cy.js) | Self-check: creates an inbox and reads it |
| [`cypress/e2e/signup.cy.js`](cypress/e2e/signup.cy.js) | Signup with a verification link, and login with an emailed 6-digit code |

## How it works

```js
cy.createInbox().then((inbox) => {
  cy.get('input[name=email]').type(inbox.address);
  // ...submit your form...
  cy.waitForEmail(inbox.local, 'Verify')
    .emailLink(/\/verify/)
    .then((link) => cy.visit(link));
});
```

If the verification link opens on a different domain than your `baseUrl`, wrap the steps after `cy.visit(link)` in `cy.origin()`.

## Tips

- **Retries are built in.** `waitForEmail` checks every 2 seconds for up to a minute. Raise `tries` if your provider is slow.
- **Rate limit.** The free API allows about 10 new addresses per minute per IP. Big suites should reuse one address per spec file.
- **Test data only.** A free temporary inbox can be read by anyone who knows its address.

## Private inboxes, webhooks and CI at scale

For teams and CI, the [QuickInbox Business API](https://quickinbox.net/) gives you private namespaces only your API key can read, webhooks instead of polling, custom domains, SMS/OTP testing, and an [email MCP server](https://quickinbox.net/business-mcp) for AI coding agents. See the [API docs](https://quickinbox.net/business-api-docs).

## Learn more

- Step-by-step guide: [Email testing in Cypress: verification links and OTP codes](https://quickinbox.net/blog/cypress-email-testing)
- Same thing for Playwright: [playwright-email-testing-example](https://github.com/ahmed0105275975-hue/playwright-email-testing-example)
- Node, Python and curl: [email-otp-testing-examples](https://github.com/ahmed0105275975-hue/email-otp-testing-examples)

## License

MIT
