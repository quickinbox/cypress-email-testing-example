// Runs anywhere, no app needed: checks that a fresh inbox can be created and read.
describe('inbox helper', () => {
  it('creates a fresh, empty inbox', () => {
    cy.createInbox(5).then((inbox) => {
      expect(inbox.address).to.match(/^[a-z0-9]+@/);
      cy.request(`https://quickinbox.net/api/inbox/${inbox.local}`)
        .its('body.messages')
        .should('deep.equal', []);
    });
  });
});
