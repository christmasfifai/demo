const slider = document.querySelector(".slider");
const slides = document.querySelector(".slides");
const images = document.querySelectorAll(".slides img");
const dotsContainer = document.querySelector(".dots");

let index = 0;
const total = images.length;

images.forEach((_, i) => {
  const dot = document.createElement("div");
  dot.classList.add("dot");
  if (i === 0) dot.classList.add("active");
  dot.addEventListener("click", () => {
    index = i;
    updateSlider();
    resetAutoSlide();
  });
  dotsContainer.appendChild(dot);
});

const dots = document.querySelectorAll(".dot");

function setSlideSizes() {
  const width = slider.getBoundingClientRect().width;
  slides.style.width = `${width * total}px`;
  images.forEach((image) => {
    image.style.width = `${width}px`;
  });
}

function updateSlider() {
  const slideWidth = slider.getBoundingClientRect().width;
  slides.style.transform = `translateX(-${index * slideWidth}px)`;
  dots.forEach((dot) => dot.classList.remove("active"));
  dots[index]?.classList.add("active");
}

function nextSlide() {
  index = (index + 1) % total;
  updateSlider();
}

let autoSlide = setInterval(nextSlide, 3000);

function resetAutoSlide() {
  clearInterval(autoSlide);
  autoSlide = setInterval(nextSlide, 3000);
}

const flashImages = ["sale1.jpg", "sale2.jpg", "sale3.jpg"];
let flashIndex = 0;
const flashSaleSection = document.querySelector(".flash-sale");
const saleProductContainer = document.querySelector(".product-grid");

const saleProductData = [
  {
    img: "a1.avif",
    title: "Sữa bột PediaSure Vani",
    price: "1.079.000đ",
    old: "1.460.000đ",
  },
  {
    img: "a2.avif",
    title: "Bỉm Bobby gói lớn",
    price: "139.000đ",
    old: "157.000đ",
  },
  {
    img: "a3.avif",
    title: "Trung Nguyên Legend",
    price: "159.000đ",
    old: "180.349đ",
  },
  {
    img: "a4.avif",
    title: "Bioderma Sensibio",
    price: "489.000đ",
    old: "560.000đ",
  },
  {
    img: "a5.avif",
    title: "Sữa tươi Vinamilk 1L",
    price: "472.800đ",
    old: "573.091đ",
  },
  {
    img: "a6.avif",
    title: "Omo Matic 4.1kg",
    price: "261.000đ",
    old: "263.000đ",
  },
];

const totalSaleItems = 60;
saleProductContainer.innerHTML = Array.from(
  { length: totalSaleItems },
  (_, index) => {
    const product = saleProductData[index % saleProductData.length];
    return `
          <article class="sale-product">
            <img src="${product.img}" alt="${product.title}" />
            <div class="product-info">
              <p class="product-title">${product.title}</p>
              <p class="product-price">${product.price} <span class="old-price">${product.old}</span></p>
            </div>
          </article>
        `;
  },
).join("");

const saleProducts = document.querySelectorAll(".sale-product");
saleProducts.forEach((product) => {
  product.addEventListener("mouseenter", () => {
    product.classList.add("hovered");
  });
  product.addEventListener("mouseleave", () => {
    product.classList.remove("hovered");
  });
});

function updateFlashSale() {
  flashIndex = (flashIndex + 1) % flashImages.length;
  flashSaleSection.style.backgroundImage = `url('${flashImages[flashIndex]}')`;
}

setInterval(updateFlashSale, 3000);

function refreshSlider() {
  setSlideSizes();
  updateSlider();
}

window.addEventListener("load", refreshSlider);
window.addEventListener("resize", refreshSlider);
refreshSlider();

function handleSearch(event) {
  event.preventDefault();
  const keyword = document.getElementById("searchInput").value.trim();
  if (keyword) {
    alert(`Tìm kiếm: ${keyword}`);
  }
}
let totalTime = 3 * 60 * 60;

const hour = document.getElementById("hour");
const minute = document.getElementById("minute");
const second = document.getElementById("second");

function countdown() {
  let h = Math.floor(totalTime / 3600);
  let m = Math.floor((totalTime % 3600) / 60);
  let s = totalTime % 60;

  hour.textContent = String(h).padStart(2, "0");
  minute.textContent = String(m).padStart(2, "0");
  second.textContent = String(s).padStart(2, "0");

  if (totalTime <= 0) {
    clearInterval(timer);
    return;
  }

  totalTime--;
}

countdown();

const timer = setInterval(countdown, 1000);
