const navbarEmail = document.querySelector(".navbar-email");
const desktopMenu = document.querySelector(".desktop-menu");
const hamburguerMenu = document.querySelector(".menu");
const mobileMenu = document.querySelector(".mobile-menu");
const shoppingCartIcon = document.querySelector(".navbar-shopping-cart");
const shoppingCartContainer = document.querySelector("#shoppingCartContainer");
const productDetailContainer = document.querySelector("#productDetail");
const productDetailCloseIcon = document.querySelector(".product-detail-close");
const cardsContainer = document.querySelector(".cards-container");

// Escuchadores de Evento
navbarEmail.addEventListener("click", toggleDestockpMenu);
hamburguerMenu.addEventListener("click", toggleMobileMenu);
shoppingCartIcon.addEventListener("click", toggleProductDetail);
productDetailCloseIcon.addEventListener("click", closeProductDetail);

// Funciones
function toggleDestockpMenu() {
  const isProductDetailClosed =
    shoppingCartContainer.classList.contains("inactive");

  if (!isProductDetailClosed) {
    shoppingCartContainer.classList.add("inactive");
  } else {
  }

  desktopMenu.classList.toggle("inactive");
}

function toggleMobileMenu() {
  const isProductDetailClosed =
    shoppingCartContainer.classList.contains("inactive");

  if (!isProductDetailClosed) {
    //cerrar el Carrito de compras
    shoppingCartContainer.classList.add("inactive");
  }

  closeProductDetail();

  mobileMenu.classList.toggle("inactive");
}

function toggleProductDetail() {
  const isMobileMenuClosed = mobileMenu.classList.contains("inactive");
  const isDescktopMenuClosed = desktopMenu.classList.contains("inactive");

  if (!isMobileMenuClosed) {
    //cerrar el menu movil
    mobileMenu.classList.add("inactive");
  }

  if (!isDescktopMenuClosed) {
    desktopMenu.classList.add("inactive");
  }

  const isProductDetailClosed =
    productDetailContainer.classList.contains("inactive");

  if (!isProductDetailClosed) {
    //cerrar el menu movil
    productDetailContainer.classList.add("inactive");
  }

  shoppingCartContainer.classList.toggle("inactive");
}

function openProductDetail() {
  productDetailContainer.classList.remove("inactive");
  shoppingCartContainer.classList.add("inactive");
}

function closeProductDetail() {
  productDetailContainer.classList.add("inactive");
}

// Array de Productos
const products = [];
products.push({
  name: "Bike",
  price: 120,
  image:
    "https://images.pexels.com/photos/276517/pexels-photo-276517.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
});
products.push({
  name: "Laptop",
  price: 220,
  image:
    "https://images.pexels.com/photos/4065876/pexels-photo-4065876.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
});
products.push({
  name: "Nintendo Switch",
  price: 100,
  image:
    "https://images.pexels.com/photos/7196477/pexels-photo-7196477.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
});

function renderProducts(array) {
  for (product of array) {
    const productCard = document.createElement("div");
    productCard.classList.add("product-card");

    const imageProduct = document.createElement("img");
    imageProduct.setAttribute("src", product.image);
    imageProduct.addEventListener("click", openProductDetail);

    const productInfo = document.createElement("div");
    productInfo.classList.add("product-info");

    const productInfoDiv = document.createElement("div");

    const paragraphPrice = document.createElement("p");
    paragraphPrice.innerText = "$" + product.price;

    const paragraphName = document.createElement("p");
    paragraphName.innerText = product.name;

    productInfoDiv.appendChild(paragraphPrice);
    productInfoDiv.appendChild(paragraphName);

    const productFigure = document.createElement("figure");

    const imgFigure = document.createElement("img");
    imgFigure.setAttribute("src", "./icons/bt_add_to_cart.svg");

    productFigure.appendChild(imgFigure);

    productInfo.appendChild(productInfoDiv);
    productInfo.appendChild(productFigure);

    productCard.appendChild(imageProduct);
    productCard.appendChild(productInfo);

    cardsContainer.appendChild(productCard);
  }
}

renderProducts(products);
