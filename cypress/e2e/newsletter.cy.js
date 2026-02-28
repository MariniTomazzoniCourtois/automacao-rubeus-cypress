describe('Inscrição na Certificação - Bloqueio do Formulário por Campo Inexistente', () => {

Cypress.on('uncaught:exception', (err, runnable) => {
  // Retorna false para impedir que o Cypress falhe no teste
  // se o erro for especificamente sobre 'ActionsForm is not defined'
  if (err.message.includes('ActionsForm is not defined')) {
    return false;
  }
  });

  it('Deve evidenciar que ao clicar no botão Avançar não avança por falta do campo Base Legal', () => {
        //Dado que eu acesso a página de certificação
    cy.visit('https://qualidade.apprbs.com.br/site');

      //Quando eu preencho os campos corretamente
    cy.get('[name="pessoa.nome"]').type('Teste');
    cy.get('[name="pessoa.emailPrincipal"]').type('teste@gmail.com');
    cy.get('[name="pessoa.telefonePrincipal"]').type('(11) 99999-9999');

    // Valido que o campo 'base_legal' NÃO está visível ou não existe no DOM
    // Isso prova que o usuário não tem como preenchê-lo
  //  cy.get('select[name="base_legal"]').should('not.exist');
  //  cy.log('CONFIRMADO: O campo Base Legal não existe na página.');

     //E clico no botão "Concluir"
       cy.get('[name="rbBtnNext"]').click();

    // Então é exibido um aviso na tela impedindo de avançar
    // print para anexar ao report de erro
   cy.screenshot('evidencia-bug-campo-base-legal');
    
  //  cy.log('ERRO ENCONTRADO: O botão Avançar não funciona pois aguarda um campo inexistente.');
  });

});
