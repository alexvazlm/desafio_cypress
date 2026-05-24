# 🧪 Meu Desafio de Automação com Cypress & BDD

Criei esse projeto para automatizar e testar os fluxos do site [Automation Exercise](https://automationexercise.com). A ideia aqui foi construir uma arquitetura limpa, inteligente e escalável usando o padrão **Page Objects**, cenários escritos em **Gherkin (BDD)** e dados totalmente dinâmicos para os testes não quebrarem.

## 🛠️ O que usei no projeto?
* **Cypress**: Para toda a automação de tela e chamadas de API.
* **JavaScript**: A linguagem base do projeto.
* **Cucumber (Gherkin)**: Para escrever os cenários em português de um jeito bem descritivo.
* **Faker**: Para gerar nomes, e-mails e dados de endereço aleatórios a cada execução.

## 📐 Como o projeto foi estruturado?
* **Features (`.feature`)**: Cenários de negócio descritos passo a passo em português.
* **Step Definitions (`.steps.js`)**: Onde a mágica acontece. Usei uma estratégia híbrida: o teste cria o usuário direto via API (em milissegundos) e depois abre a tela só para fazer o login e as ações, economizando muito tempo.
* **Page Objects (`.js`)**: Separei os seletores e as funções de cada tela em arquivos próprios. Foquei o máximo possível em usar atributos `data-qa`, que são muito mais estáveis.
* **Services**: Onde estruturei os métodos de API usando o `cy.request()`.
* **Utils (FakerData)**: Minha fábrica de dados que sorteia inclusive os países aceitos pelo site para evitar erros de validação.
