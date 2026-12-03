//q2 - CRUD Operations
let cart = [
  { id: 1, name: 'Laptop', price: 1200 },
  { id: 2, name: 'Phone', price: 800 },
];

//A - Create
function addProduct(product) {
  cart = [...cart, product];
}

//B - Read
function getProducts() {
  return cart;
}
console.log(getProducts());

//C - Update the price of product w id = 2
function updatePrice(id, price) {
  const product = cart.find((prod) => prod.id === id);
  if (!product) {
    console.log('product not found');
    return;
  }
  product.price = price;
  return product;
}
updatePrice(2, 200);
console.log(cart);

//D - delete cart
function deleteProduct(id) {
  const products = products.filter((products) => products.id != id);
}
deleteProduct(1);
