const categoriesWrapper = document.getElementById("categoriesWrapper");
const swiperWrapper = document.getElementsByClassName("swiper-wrapper");

function getData() {
  fetch(
    "https://raw.githubusercontent.com/mirafgan/PerfectJson/refs/heads/main/UmicoProducts.json",
  )
    .then((response) => response.json())
    .then((data) => {
      renderCategories(data);
      renderDiscountedProducts(data);
    })
    .catch((error) => {
      console.error("Error fetching data:", error);
    });
}

getData();
initializeSwiper();



function renderCategories(data) {
  const categories = data.map((category) => category);

  categories.map(
    (item) => {
      categoriesWrapper.innerHTML += `
        <li class="categoriesLists">
            <a href="pages/category.html?category=${item.slugged_name}">${item.category_name}</a>
            </li > `
    }
  );
}

function renderDiscountedProducts(data) {
  let products = data.map((item) => item.products).flat();
  let discountedProducts = products.filter((item) => item.discount > 0);

  let slicedDiscountedProducts = discountedProducts.slice(0, 50);

  console.log(slicedDiscountedProducts);

  slicedDiscountedProducts.map(
    (item) =>
    (swiperWrapper[0].innerHTML += `

       <div class="swiper-slide">
  <article class="product-card">
    <button class="product-card__wish" aria-label="Seçilmişlər">
      <i class="fa-regular fa-heart"></i>
    </button>

    <div class="product-card__media">
      <img class="product-card__img"
           src="${item.img_url_original}"
           alt="Product" />
    </div>

    <div class="product-card__body">
      <div class="product-card__prices">
        <div class="product-card__discount">${Math.floor(item.discount)} %</div>

        <div class="product-card__price-row">
          <div class="product-card__price">${item.retail_price} ₼</div>
          <div class="product-card__old">${item.old_price} ₼</div>
        </div>
      </div>

      <div class="product-card__timer">
        Aksiya: <span class="product-card__timer-value"></span>
      </div>

      <div class="product-card__installment">
        <span class="pill">2.17 ₼ x 18 ay</span>
      </div>

      <h3 class="product-card__title">${item.name}</h3>

      <div class="product-card__rating">
        <div class="stars">
          <span class="star star--on"><i class="fa-solid fa-star" style="color: #FF9700;"></i></span>
          <span class="star star--on"><i class="fa-solid fa-star" style="color: #FF9700;"></i></span>
          <span class="star star--on"><i class="fa-solid fa-star" style="color: #FF9700;"></i></span>
          <span class="star star--on"><i class="fa-solid fa-star" style="color: #FF9700;"></i></span>
          <span class="star star--half"><i class="fa-regular fa-star" style="color: #FF9700;"></i></span>
        </div>
        <span class="product-card__rating-count">44 reyting</span>
      </div>

      <button class="product-card__btn" type="button">
        <span class="product-card__btn-ico"><i class="fa-solid fa-cart-shopping"></i></span>
        Səbətə at
      </button>
    </div>
  </article>
</div>
`),
  );

  let timerEl = document.querySelectorAll(".product-card__timer-value");

  function sonDate() {
    let date2 = new Date(2026, 1, 30, 7, 0, 0);
    return setInterval(() => {
      let date1 = new Date();
      let newDate = date2 - date1;
      let gun = Math.floor(newDate / 1000 / 60 / 60 / 24) % 30;
      let saat = Math.floor(newDate / 1000 / 60 / 60) % 24;
      let deq = Math.floor(newDate / 1000 / 60) % 60;
      let san = Math.floor(newDate / 1000) % 60;

      timerEl.forEach((element) => {
        if (san > 0) {
          element.textContent = `${saat}:${deq}:${san}`;
        } else {
          element.textContent = "Endirim bitdi.";
        }
      });
    }, 1000);
  }
  sonDate();
}

function initializeSwiper() {
  new Swiper(".mySwiper", {
    cssMode: true,
    navigation: {
      nextEl: ".swiper-button-next",
      prevEl: ".swiper-button-prev",
    },
    pagination: {
      el: ".swiper-pagination",
    },
    slidesPerView: 5,
    slidesSpaceBetween: 30,
    slidesPerGroup: 5,
    mousewheel: true,
  });
}
