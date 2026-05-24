#utf - 8
# language: pt

  Funcionalidade: Gerenciar acesso

    Cenário: Criar usuário via UI
      Dado que acesso o site Automation Exercise
      E clico em Signup e Login
      Quando inicio um novo cadastro
      Então devo visualizar a mensagem de conta criada com sucesso

    Cenário: Realizar login no sistema
      Dado que possuo usuário válido criado via API
      Quando realizo login
      Então devo visualizar a mensagem de login realizado com sucesso