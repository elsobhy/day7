let Products = [];
let currentIndex = null;

var nameInput = document.getElementById("Name");
var priceInput = document.getElementById("Price");
var descInput = document.getElementById("Description");
var categoryInput = document.getElementById("Category");
var imageInput = document.getElementById("image");

var addBtn = document.querySelector(".add-product");
var updateBtn = document.querySelector(".update-product");

function addProduct() {

  let product = {
    name: nameInput.value,
    price: priceInput.value,
    description: descInput.value,
    category: categoryInput.value,
    image: "./hello.jpg",
  };

  Products.push(product);
  displayProducts();
}

function displayProducts() {
  let cartona = "";

  for (let i = 0; i < Products.length; i++) {
    cartona += `
      <div class="card-item">
        <img src="${Products[i].image}" alt="">
        <h3>Product Name : ${Products[i].name}</h3>
        <h3>Product Price : ${Products[i].price}</h3>
        <h3>Product Description : ${Products[i].description}</h3>
        <h3>Product Category : ${Products[i].category}</h3>

        <button class="delete-btn" onclick="deleteProduct(${i})">Delete</button>
        <button class="update-btn" onclick="startUpdate(${i})">Update</button>
      </div>
    `;
  }

  document.querySelector(".card-div").innerHTML = cartona;
}

function deleteProduct(index) {
  Products.splice(index, 1);
  displayProducts();
}

function startUpdate(index) {
  currentIndex = index;

  nameInput.value = Products[index].name;
  priceInput.value = Products[index].price;
  descInput.value = Products[index].description;
  categoryInput.value = Products[index].category;


  addBtn.style.display = "none";
  updateBtn.style.display = "block";
}

function updateProduct() {

  Products[currentIndex].name = nameInput.value;
  Products[currentIndex].price = priceInput.value;
  Products[currentIndex].description = descInput.value;
  Products[currentIndex].category = categoryInput.value;

  displayProducts();

  addBtn.style.display = "block";
  updateBtn.style.display = "none";
}
