#utf-8
# language: pt

  Funcionalidade: Carrinho de compras

    Cenário: Buscar e adicionar produto ao carrinho
      Dado que acesso o sistema
      Quando busco o produto Men Tshirt
      E adiciono o produto ao carrinho
      Então devo validar o nome e o valor do produto no carrinho
      E se a quantidade reflete o valor total