let products = [
  {
    id: "1",
    name: "Laptop",
    description: "15-inch gaming laptop",
    price: 1200,
    category: "Electronics",
    stock: 10,
  },
  {
    id: "2",
    name: "Smartphone",
    description: "Latest model with OLED display",
    price: 800,
    category: "Electronics",
    stock: 25,
  },
  {
    id: "3",
    name: "Headphones",
    description: "Noise-cancelling over-ear headphones",
    price: 150,
    category: "Accessories",
    stock: 50,
  },
  {
    id: "4",
    name: "Coffee Maker",
    description: "Automatic drip coffee maker",
    price: 70,
    category: "Home Appliances",
    stock: 30,
  },
  {
    id: "5",
    name: "Office Chair",
    description: "Ergonomic swivel chair",
    price: 200,
    category: "Furniture",
    stock: 15,
  },
];

// Retrieve Products
export const getProducts = (req, res) => {
  if (products.length == 0) {
    return res.status(400).json({
      message: "No Products Found",
    });
  }
  return res.status(200).json(products);
};

// Retrieve Product By Id
export const getProductById = (req, res) => {
  const { id } = req.params;

  //1. Find product By Id
  const product = products.find((prod) => prod.id == id);
  if (!product) {
    return res.status(400).json({
      message: `Product with ${id} not found`,
    });
  }
  return res.status(200).json(product);
};

// Post Product
export const addProduct = (req, res) => {
  const { name, description, price, category, stock } = req.body;
  const addedProduct = {
    id: String(products.length + 1),
    name: name,
    description: description,
    price: price,
    category: category,
    stock: stock,
  };
  products.push(addedProduct);
  return res.status(200).json(addedProduct);
};

// PUT update product
export const updateProductById = (req, res) => {
  const { id } = req.params;
  const { name, description, price, category, stock } = req.body;
  const product = products.find((product) => product.id == id);

  if (!product) {
    return res.send(400).json({ message: `Product with ${id} not found` });
  }

  product.name = name !== undefined ? name : product.name;
  product.description =
    description != undefined ? description : product.description;
  product.category = category !== undefined ? category : product.category;
  product.price = price !== undefined ? price : product.price;
  product.stock = stock !== undefined ? stock : product.stock;

  return res
    .status(200)
    .json({ product, message: "Product updated Successfully" });
};

// DELETE product
export const deleteProductById = (req, res) => {
  const { id } = req.params;
  // Find Product
  const product = products.find((product) => product.id == id);

  if (!product) {
    return res.status(400).json({ message: `Product with ${id} not found` });
  }
  products.pop(id);
  return res
    .status(200)
    .json({ product, message: "Product deleted successfully" });
};
