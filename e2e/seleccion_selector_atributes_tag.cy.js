/* global cy */
describe("Examinar pagina productos, con respectivos atributos, ID, CONTENEDORES, IMG, etc", () => {

    //Optimizacion beforeEach
    beforeEach(() => {
        cy.visit("http://localhost:3000/Productos");
    })

    it("Abre la pagina web, verificar la card, examina contenedores", () => {
        cy.url()
            .should("include", "localhost:3000");
    });

    it("Examinar renderizado de la imagen", () => {
        cy.get(':nth-child(1) > .card-body > .card-img-top')
            .should("exist")
            .and("have.attr", "alt");
    });

    it("Verificar contenido", () => {
        cy.contains("Home")
            .should("have.attr", "href");
    })

    it("Verificacion de enlaces y contenido", () => {
        cy.get('a')
            .contains("Ver más")
            .and("be.visible")
    })
})