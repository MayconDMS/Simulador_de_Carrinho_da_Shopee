# Simulador de Carrinho da Shopee

Este projeto foi desenvolvido durante o curso de Node.js da DIO como parte dos exercícios práticos. Além da implementação proposta, foi utilizado para praticar organização de código, modularização e separação de responsabilidades.

## Estrutura do projeto

- package.json
- src/
  - index.js (entrada do programa)
  - services/
    - item.js
    - cart.js

## Tecnologias

- JavaScript (ES Modules)
- Node.js (recomendado >= 16)

## Como executar

1. Clone o repositório:

   git clone https://github.com/MayconDMS/Simulador_de_Carrinho_da_Shopee.git

2. Entre na pasta do projeto:

   cd Simulador_de_Carrinho_da_Shopee

3. Instale dependências (se houver):

   npm install

4. Execute o projeto:

   node src/index.js

> Observação: o projeto usa módulos ES ("type": "module" no package.json), portanto é necessário Node.js 16+ para melhor compatibilidade.

## Funcionalidades

- Criar itens com nome, preço e quantidade
- Adicionar itens ao carrinho
- Remover ou deletar itens do carrinho
- Calcular e exibir o total do carrinho

## Contribuição

Contribuições são bem-vindas! Abra uma issue ou envie um pull request com melhorias ou correções.

## Licença

Este repositório utiliza a licença ISC conforme definido no package.json.
