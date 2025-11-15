describe("Autenticação - Login", () => {
  it("deve logar com sucesso e redirecionar para /home", () => {
    cy.visit("http://localhost:5173/login");

    cy.get("#email")
      .type("teste@exemplo.com")
      .should("have.value", "teste@exemplo.com");

    cy.get("#password").type("teste123").should("have.value", "teste123");

    cy.get("#btnSubmit").should("not.be.disabled").click();

    cy.contains("Login realizado com sucesso.").should("exist");
  });

  it("deve exibir mensagem de erro ao tentar logar com credenciais inválidas", () => {
    cy.visit("http://localhost:5173/login");

    cy.get("#email").type("admin@gmail.com");
    cy.get("#password").type("admin123");

    cy.get("#btnSubmit").should("not.be.disabled").click();

    cy.contains("Credenciais inválidas.").should("exist");
  });

  it("verifica o botão desabilitado enquanto email e senha não estiverem preenchidos", () => {
    cy.visit("http://localhost:5173/login");

    // verifico se ta desabilitado no inicio com os dois campos vazios
    cy.get("#btnSubmit").should("be.disabled");

    // preencho o email e verifico se ta desabilitado
    cy.get("#email").type("teste@example.com");
    cy.get("#btnSubmit").should("be.disabled");

    cy.get("#email").clear();

    // preencho so a senha e verifico se ta desabilitado
    cy.get("#password").type("senha123");
    cy.get("#btnSubmit").should("be.disabled");

    cy.get("#password").clear();

    // preencho email e senha e verifico se ta habilitado
    cy.get("#email").type("teste@example.com");
    cy.get("#password").type("senha123");
    cy.get("#btnSubmit").should("not.be.disabled");
  });

  it("verifica validação do campo email e senha", () => {
    cy.visit("http://localhost:5173/login");

    // insiro um email invalido e verifico a mensagem
    cy.get("#email").type("teste.com");
    cy.contains("Informe um e-mail válido.").should("exist");

    cy.get("#email").clear();

    // insiro uma senha com menos de 6 caracteres e verifico a mensagem
    cy.get("#password").type("12345");
    cy.contains("Senha tem que ter ao menos 6 caracteres.").should("exist");

    cy.get("#password").clear();

    // deixo os campos email e senha vazios
    cy.contains("Informe um e-mail válido.").should("exist");
    cy.contains("Senha tem que ter ao menos 6 caracteres.").should("exist");

    // insiro email e senha validos e verifico se ta habilitado
    cy.get("#email").type("teste@example.com");
    cy.get("#password").type("senha123");
    cy.get("#btnSubmit").should("not.be.disabled");
  });
});
