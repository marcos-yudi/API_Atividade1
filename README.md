# API_Atividade1

Product Management API
Esta é uma API RESTful simples para gerenciamento de produtos, desenvolvida com Node.js e Express.

🚀 Como Executar
Certifique-se de ter o Node.js instalado.

Instale as dependências: npm install

Inicie o servidor: node server.js

A API estará disponível em: http://localhost:3000


🛠 Endpoints
1. Listar todos os produtos
Retorna a lista completa de produtos cadastrados.

URL: /api/products

Método: GET

Resposta de Sucesso: * Código: 200 OK

Conteúdo: [{ "id": 1, "name": "Produto A", "price": 10.5 }, ...]


2. Buscar produtos por nome
Filtra os produtos com base em uma query string.

URL: /api/products/search

Método: GET

Parâmetros de Query: q=[string]

Exemplo: /api/products/search?q=cadeira

Erros: * 400 Bad Request: Se a query estiver vazia ou for inválida.


3. Obter produto por ID
Retorna os detalhes de um produto específico.

URL: /api/product/:id

Método: GET

Erros:

404 Not Found: Se o ID não existir.


4. Cadastrar novo produto
Cria um novo produto e gera um ID automaticamente.

URL: /api/product

Método: POST

Corpo da Requisição (JSON):

JSON
{
  "name": "Nome do Produto",
  "price": 49.90
}
Resposta de Sucesso: 201 Created


5. Atualizar produto (Completo)
Substitui todos os dados de um produto existente. Todos os campos são obrigatórios.

URL: /api/product/:id

Método: PUT

Corpo da Requisição (JSON):

JSON
{
  "name": "Novo Nome",
  "price": 55.00
}
Erros:

400 Bad Request: Se faltar algum campo ou os dados forem inválidos.

404 Not Found: Se o ID não existir.


6. Atualizar produto (Parcial)
Atualiza apenas os campos enviados no corpo da requisição.

URL: /api/product/:id

Método: PATCH

Corpo da Requisição (JSON - Opcional):

JSON
{
  "price": 35.00
}
Nota: Você pode enviar apenas name, apenas price, ou ambos.


7. Remover produto
Exclui um produto do sistema.

URL: /api/product/:id

Método: DELETE

Resposta de Sucesso:

Código: 200 OK

Conteúdo: { "message": "Produto removido com sucesso." }

⚠️ Tratamento de Erros
A API retorna objetos de erro no seguinte formato:

JSON
{
  "error": "Descrição da mensagem de erro"
}
400: Requisição malformatada ou dados inválidos.

404: Recurso não encontrado.

500: Erro interno do servidor.

Documentação gerada para o projeto de transição de carreira em Tecnologia.
