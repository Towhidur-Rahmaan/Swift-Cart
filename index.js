let allProducts = [];

const loadProducts = () => {
  document.getElementById("products-section").classList.remove("hidden");

  fetch("https://fakestoreapi.com/products")
    .then((res) => res.json())
    .then((data) => {
      allProducts = data;
      displayProducts(allProducts);
    });
};

const loadTrendingProducts = () => {
  fetch("https://fakestoreapi.com/products")
    .then((res) => res.json())
    .then((data) => {
      const shuffled = data.sort(() => 0.5 - Math.random());

      const trending = shuffled.slice(0, 3);

      displayTrending(trending);
    });
};

const displayTrending = (products) => {
  const container = document.getElementById("trending-container");
  container.innerHTML = "";

  products.forEach((product) => {
    const card = document.createElement("div");

    card.innerHTML = `
      <div class="bg-white rounded-xl shadow-sm hover:shadow-lg transition p-4 flex flex-col">

        <img src="${product.image}" 
             class="h-50 w-full object-contain mb-4 bg-slate-200" />

        <div class="flex justify-between">
        <h4 class="rounded-full font-semibold bg-blue-200 px-4">${product.category}</h4>
        <span class=" text-sm flex justify-between">
            ⭐ ${product.rating.rate}
            <p>  (${product.rating.count})</p>
          </span>
        </div>
        <h3 class="font-bold mb-2 text-sm">
          ${product.title.slice(0, 25)}...
        </h3>

        
        <div class="mt-auto flex justify-between items-center">
           <span class="font-bold">
            $${product.price}
           </span>

        </div>
        <div class="flex justify-between mt-4">
            <btn class="btn btn-outline px-6"><i class="fa-regular fa-eye"></i> Details</btn>
            <btn class ="btn btn-primary px-6"> <i class="fa-solid fa-cart-shopping"></i> Add</btn>
        </div>

      </div>
        `;

    container.appendChild(card);
  });
};

const filterProducts = (category) => {
  document
    .querySelectorAll(".category-btn")
    .forEach((btn) => btn.classList.remove("btn-primary"));
  event.target.classList.add("btn-primary");

  if (category === "all") {
    displayProducts(allProducts);
  } else {
    const filtered = allProducts.filter(
      (product) => product.category === category,
    );
    displayProducts(filtered);
  }
};

const displayProducts = (products) => {
  const container = document.getElementById("products-container");
  container.innerHTML = "";

  products.forEach((product) => {
    const card = document.createElement("div");

    card.innerHTML = `
      <div class="bg-white rounded-xl shadow-sm hover:shadow-lg transition p-4 flex flex-col">

        <img src="${product.image}" 
             class="h-50 w-full object-contain mb-4 bg-slate-200" />

        <div class="flex justify-between">
        <h4 class="rounded-full font-semibold bg-blue-200 px-4">${product.category}</h4>
        <span class=" text-sm flex justify-between">
            ⭐ ${product.rating.rate}
            <p>  (${product.rating.count})</p>
          </span>
        </div>
        <h3 class="font-bold mb-2 text-sm">
          ${product.title.slice(0, 25)}...
        </h3>

        
        <div class="mt-auto flex justify-between items-center">
           <span class="font-bold">
            $${product.price}
           </span>

        </div>
        <div class="flex justify-between mt-4">
            <btn class="btn btn-outline px-6"><i class="fa-regular fa-eye"></i> Details</btn>
            <btn class ="btn btn-primary px-6"> <i class="fa-solid fa-cart-shopping"></i> Add</btn>
        </div>

      </div>
    `;

    container.appendChild(card);
  });
};
loadTrendingProducts();
