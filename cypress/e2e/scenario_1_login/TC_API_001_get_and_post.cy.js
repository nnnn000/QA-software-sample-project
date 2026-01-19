describe('API Testing with Cypress', () => {
  
  it('GET - Verify the first post', () => {
    cy.request('GET', 'https://jsonplaceholder.typicode.com/posts/1')
      .then((response) => {
        expect(response.status).to.eq(200); // Check status
        expect(response.body).to.have.property('id', 1); // Check body details
      });
  });

  
  it('POST - Create a new post', () => {
    cy.request({
      method: 'POST',
      url: 'https://jsonplaceholder.typicode.com/posts',
      body: {
        title: 'Cypress API Test',
        body: 'Learning to automate APIs',
        userId: 1
      }
    }).then((response) => {
      expect(response.status).to.eq(201);
      expect(response.body.title).to.eq('Cypress API Test');
    });
  });
  
});