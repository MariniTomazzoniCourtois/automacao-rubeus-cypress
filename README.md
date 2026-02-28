# Automação de Inscrição - Cypress

Projeto de automação de testes para a funcionalidade de inscrição em certificações, focado em garantir a integridade do fluxo de cadastro em múltiplas etapas.

## Tecnologias Utilizadas
* **Framework:** [Cypress 13+](https://www.cypress.io/)
* **Linguagem:** JavaScript (Node.js)

## Bugs Identificados
Durante o desenvolvimento, foi mapeado um erro crítico no site:
* **Bug:** O botão "Avançar" não funciona como o esperado mesmo após preencher os campos visíveis.
* **Causa:** O sistema aguarda o preenchimento do campo `base_legal`, mas este campo não existe na interface.

## Evidências
As capturas de tela que comprovam o bloqueio do formulário e a ausência do campo estão na pasta:
* `./evidencias/`

## Como Rodar o Projeto
1. `git clone https://github.com/MariniTomazzoniCourtois/automacao-rubeus-cypress.git`
2. `Entrar na pasta do projeto: cd automacao-rubeus-cypress`
2. `Instalar as dependências: npm install`
3. `Abrir o cypress: npx cypress open`
4. `Rodar no terminal: npx cypress run`
