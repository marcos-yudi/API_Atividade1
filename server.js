const express = require("express");
const app = express();

let products = require("./productsData");

const PORT = 3000;

app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// --- GET, POST, DELETE (Mantidos do seu original) ---

app.get("/api/products", (req, res) => {
  res.json(products);
});

app.get("/api/products/search", (req, res) => {
  const q = req.query.q;
  if (!q || typeof q !== "string") {
    return res.status(400).json({ error: "Query inválida." });
  }
  const results = products.filter((p) =>
    p.name.toLowerCase().includes(q.toLowerCase())
  );
  res.json(results);
});

app.get("/api/product/:id", (req, res) => {
  const { id } = req.params;
  const product = products.find((p) => p.id == id);
  if (!product) {
    return res.status(404).json({ error: "Produto não encontrado." });
  }
  res.json(product);
});

app.post("/api/product", (req, res) => {
  const { name, price } = req.body;
  const formattedPrice = parseFloat(price);

  if (!name || name.trim().length < 1) {
    return res.status(400).json({ error: "Nome do produto inválido." });
  }
  if (isNaN(formattedPrice) || formattedPrice <= 0) {
    return res.status(400).json({ error: "Preço deve ser maior que 0." });
  }

  const newProduct = {
    id: products.length ? products[products.length - 1].id + 1 : 1,
    name: name.trim(),
    price: formattedPrice,
  };

  products.push(newProduct);
  res.status(201).json(newProduct);
});

// --- NOVOS MÉTODOS: PUT E PATCH ---

// PUT: Substitui o recurso inteiro
app.put("/api/product/:id", (req, res) => {
  const { id } = req.params;
  const { name, price } = req.body;
  
  const index = products.findIndex((p) => p.id == id);

  if (index === -1) {
    return res.status(404).json({ error: "Produto não encontrado." });
  }

  const formattedPrice = parseFloat(price);

  // No PUT, validamos se todos os campos obrigatórios foram enviados
  if (!name || name.trim().length < 1 || isNaN(formattedPrice) || formattedPrice <= 0) {
    return res.status(400).json({ error: "Dados inválidos para atualização completa." });
  }

  products[index] = {
    id: Number(id),
    name: name.trim(),
    price: formattedPrice
  };

  res.json(products[index]);
});

// PATCH: Atualização parcial (apenas o que for enviado)
app.patch("/api/product/:id", (req, res) => {
  const { id } = req.params;
  const { name, price } = req.body;

  const product = products.find((p) => p.id == id);

  if (!product) {
    return res.status(404).json({ error: "Produto não encontrado." });
  }

  if (name !== undefined) {
    if (name.trim().length < 1) {
        return res.status(400).json({ error: "Nome inválido." });
    }
    product.name = name.trim();
  }

  if (price !== undefined) {
    const formattedPrice = parseFloat(price);
    if (isNaN(formattedPrice) || formattedPrice <= 0) {
      return res.status(400).json({ error: "Preço inválido." });
    }
    product.price = formattedPrice;
  }

  res.json(product);
});

// --- FIM DOS NOVOS MÉTODOS ---

app.delete("/api/product/:id", (req, res) => {
  const { id } = req.params;
  const exists = products.some((p) => p.id == id);

  if (!exists) {
    return res.status(404).json({ error: "Produto não encontrado." });
  }

  products = products.filter((p) => p.id != id);
  res.json({ message: "Produto removido com sucesso." });
});

app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: "Erro interno do servidor." });
});

app.listen(PORT, () => {
  console.log(`Running server on http://localhost:${PORT}`);
});