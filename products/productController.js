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

export const getProducts = (req, res) => {
  return res.status(200).json(products);
};
