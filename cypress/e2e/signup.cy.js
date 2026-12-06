// Example signup tests. Change the selectors and URL patterns to match your app,
// then run with APP_URL pointing at it.
const describeApp = Cypress.config('baseUrl') ? describe : describe.skip;

describeApp('signup', () => {
  it('sends a working verification link', () => {
    cy.createInbox().then((inbox) => {
      cy.visit('/signup');
      cy.get('input[name=email]').type(inbox.address);
      cy.get('input[name=password]').type('Correct-Horse-42');
      cy.contains('button', 'Create account').click();
      cy.contains('Check your inbox').should('be.visible');

      cy.waitForEmail(inbox.local, 'Verify')
        .emailLink(/\/verify/)
        .then((link) => {
          cy.visit(link);
          cy.contains('Your email is verified').should('be.visible');
        });
    });
  });

  it('accepts the emailed 6-digit code', () => {
    cy.createInbox().then((inbox) => {
      cy.visit('/login');
      cy.get('input[name=email]').type(inbox.address);
      cy.contains('button', 'Email me a code').click();

      cy.waitForEmail(inbox.local, 'code').then((email) => {
        const code = email.text.match(/\b(\d{6})\b/)[1];
        cy.get('input[name=code]').type(code);
        cy.contains('button', 'Verify').click();
        cy.url().should('include', '/dashboard');
      });
    });
  });
});
