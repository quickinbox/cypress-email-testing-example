// cypress/support/commands.js
const BASE = 'https://quickinbox.net';

// Creates a disposable address. Yields { address, local }.
Cypress.Commands.add('createInbox', (minutes = 10) => {
  return cy
    .request('POST', `${BASE}/api/generate`, { minutes })
    .its('body')
    .then(({ address }) => ({ address, local: address.split('@')[0] }));
});

// Polls the inbox until an email whose subject contains `subject` arrives.
Cypress.Commands.add('waitForEmail', (local, subject = '', tries = 30) => {
  return cy
    .request({ url: `${BASE}/api/inbox/${local}`, failOnStatusCode: false })
    .then((res) => {
      const hit = (res.body.messages || []).find((m) => m.subject.includes(subject));
      if (hit) return hit;
      if (tries <= 1) throw new Error(`No "${subject}" email arrived`);
      cy.wait(2000);
      return cy.waitForEmail(local, subject, tries - 1);
    });
});

// Yields the first link in the email that matches `pattern`.
Cypress.Commands.add('emailLink', { prevSubject: true }, (email, pattern) => {
  const links = [...email.html.matchAll(/href="([^"]+)"/g)]
    .map((m) => m[1].replace(/&amp;/g, '&'));
  const link = links.find((url) => pattern.test(url));
  expect(link, `link matching ${pattern}`).to.exist;
  return link;
});
