const products = ["Laptop", "Phone", "Headphones", "Monitor"];
function logFirstProduct() {
  console.log(products[0]);
}

logFirstProduct();
console.log(`First product: ${products[0]}`);function addProduct(productName) {
  products.push(productName);
}

addProduct("Keyboard");
console.log(products);
function updateProductName(index, newName) {
  products[index] = newName;
}

updateProductName(1, "Smartphone");
console.log(products);function removeLastProduct() {
  products.pop();
}

removeLastProduct();
console.log(products);



