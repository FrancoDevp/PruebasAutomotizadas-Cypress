/* global cy */
describe("Visita la pagina Principal", () => {

    it("verificar la version en ES", () => {
        cy.visit("http://localhost:3000/");
        cy.url().should("include", "localhost:3000")
        cy.get('[href="/Contacto"]')
    })

}) 