#utf - 8
#language: pt

  Funcionalidade: Criar usuário via API

    Cenário: Criar novo usuário via API
      Dado que possuo dados válidos de usuário
      Quando inicio um novo cadastro pela API
      Então o novo usuário deve ser criado com sucesso