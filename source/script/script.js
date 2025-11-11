const products = [
  {
    name: "Yie Amam Kimplot",
    price: "15.000",
    desc: "Top Seller Food",
    img: "./image/product/img1.png"
  },
  {
    name: "Yie Amam Spicy Kimplot",
    price: "16.000",
    desc: "Hot & Crispy Edition",
    img: "./image/product/img1.png"
  },
  {
    name: "Yie Amam Cheese Kimplot",
    price: "17.000",
    desc: "Cheese Overload",
    img: "./image/product/img1.png"
  }
];

let currentIndex = 0;

function showSlide(index) {
  const product = products[index];
  document.getElementById("product-name").textContent = product.name;
  document.getElementById("product-price").textContent = `Price: ${product.price}`;
  document.getElementById("product-desc").textContent = product.desc;
  document.getElementById("product-image").src = product.img;
}

function nextSlide() {
  currentIndex = (currentIndex + 1) % products.length;
  showSlide(currentIndex);
}

function prevSlide() {
  currentIndex = (currentIndex - 1 + products.length) % products.length;
  showSlide(currentIndex);
}

// Initialize first slide
showSlide(currentIndex);
