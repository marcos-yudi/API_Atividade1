const express = require("express");
const app = express();


let products = require("./productsData");

const PORT = 3000;

app.use(express.urlencoded({ extended: true }));
app.use(express.json());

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
    return res.status(404).json({
      error: "Produto não encontrado.",
    });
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

  res.status(500).json({
    error: "Erro interno do servidor.",
  });
});

app.listen(PORT, () => {
  console.log(`Running server on http://localhost:${PORT}`);
});