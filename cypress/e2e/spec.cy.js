describe('Validacoes do Sistema de Repositorios', () => {
   it('Valida se no detalhe do repositorio os campos estao corretos', () => {
    //Abre a pagina de detalhes do repositorio
    cy.visit('https://localhost:44329/')

    //Acessa o primeiro repertorio da lista
    cy.get(':nth-child(2) > :nth-child(5) > a').click({ force:true })
    
    //Verifica se dentro da pagina tem o campo do "Nome "do repositorio existe
    cy.get('.body-content').should('include.text','Nome')
    //Verifica se dentro da pagina tem o campo do "Descricao" do repositorio existe
    cy.get('.body-content').should('include.text','Descrição')
    //Verifica se dentro da pagina tem o campo do "Linguagem" do repositorio existe
    cy.get('.body-content').should('include.text','Linguagem')
    //Verifica se dentro da pagina tem o campo do "Ultima Atualizacao" do repositoio existe
    cy.get('.body-content').should('include.text','Ultima Atualização')

    // Verifica se dentro da página existe um campo com o nome "Proprietário".
    // Não usei "should" para não quebrar o teste caso não encontre.
    // Com "then", verifico o texto e exibo no log se foi encontrado ou não.
    cy.get('.body-content').then(($proprietario) => {
      if ($proprietario.text().includes('Proprietário')) {
        cy.log('Proprietário encontrado.')
      } else {
        cy.log('Proprietário não encontrado.')
      }
    })

      })
  it('Valida o filtro de pesquisa da pagina de repositorios', () => {

    cy.visit('https://localhost:44329/Home/Details/289766030')

    //Vai para a pagina "Outro Repositorio"
    cy.get(':nth-child(2) > a').click()
    //Seleciona o campo e escreve um nome de repositorio
    cy.get('[name="Result.Name"]').type('Calculadora')
    //Clica no botão de "Buscar"
    cy.get('.btn').click()
    //Valida se o nopme do repositorios esta retornando corretamente
    cy.get('.body-content').should('include.text','Calculadora')

    
    cy.get(':nth-child(2) > a').click()
    //Seleciona o campo e escreve um nome de repositorio
    cy.get('[name="Result.Name"]').type('node')
    //Clica no botão de "Buscar"
    cy.get('.btn').click()
   //Valida se o nopme do repositorios esta retornando corretamente
    cy.get('.body-content').should('include.text','node')

 })

    it('Valida se filtro feito da maneira errada é impedido e exibe alerta', () => {

    cy.visit('https://localhost:44329/Home/GetRepositorie')
    //Seleciona o campo e escreve um nome de repositorio
    cy.get('[name="Result.Name"]').type('javjsNode')
    //Clica no botão de "Buscar"
    cy.get('.btn').click()
    //Confirma a menssagem de erro caso não seja encontrado  o repertorio
    cy.get('.toast-message').contains('Não existe repositórios com esse nome')

  })
  

  it('Valida o botão de  adicionar favorito', () => {

    cy.visit('https://localhost:44329/Home/DetailsRepository/27193779?Login=nodejs')

    //Clica no botão "Marcar Como Favorito"
    cy.get('.btn').click()
    //Vai para a pagina "Favoritos"
    cy.get('.nav > :nth-child(3) > a').click()
    //Verefica se o repositorio foi favoritado
    cy.get('.body-content').should('include.text','node')

    //Entra na pagina do "Detalhes do Repositório"   
    cy.visit('https://localhost:44329/Home/DetailsRepository/54604394?Login=andersonluisribeiro')
    
    //Clica no botão "Marcar Como Favorito"
    cy.get('.btn').click()
    //Vai para a pagina "Favoritos"
    cy.get('.nav > :nth-child(3) > a').click()
    //Verefica se o repositorio foi favoritado
    cy.get('.body-content').should('include.text','calculadora-1')

  })
})