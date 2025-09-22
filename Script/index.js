const loadCategories = () => {
  fetch("https://taxi-kitchen-api.vercel.app/api/v1/categories")
    .then((rs) => rs.json())
    .then((x) => displayCategories(x.categories));
};

let card = [];
let total = 0;

const activeClass = (id) => {
  //  Give them active
  const buttons = document.querySelectorAll(".btn-category");
  buttons.forEach((button) => button.classList.remove("active"));

  // which is clicked give him active
  const currentButton = document.getElementById(`food-btn-${id}`);
  currentButton.classList.add("active"); // if error use (?) optional chaining
};

const loadFoods = (id) => {
  activeClass(id);

  const url = id
    ? `https://taxi-kitchen-api.vercel.app/api/v1/categories/${id}`
    : `https://taxi-kitchen-api.vercel.app/api/v1/foods/random`;

  fetch(url)
    .then((rs) => rs.json())
    .then((y) => displayFoods(y.foods));
};

const loadFoodDetails = (id) => {
  fetch(`https://taxi-kitchen-api.vercel.app/api/v1/foods/${id}`)
    .then((rs) => rs.json())
    .then((b) => displayFoodsDetails(b.details));
};

const loadRandomFoods = () => {
  fetch(`https://taxi-kitchen-api.vercel.app/api/v1/foods/random`)
    .then((rs) => rs.json())
    .then((a) => displayFoods(a.foods));
};

loadRandomFoods();
loadCategories();

const displayCategories = (categories) => {
  const parent = document.getElementById("category-container");
  parent.innerHTML = ``;
  for (const category of categories) {
    const child = document.createElement("div");
    //     if id is number onclick="loadFoods(${category.id})" if string onclick="loadFoods('${category.id}')"
    child.innerHTML = `
          <button id="food-btn-${category.id}" onclick="loadFoods(${category.id})" class="btn btn-block shadow btn-category">
            <img
              src="${category.categoryImg}"
              alt=""
              class="w-10"
            />${category.categoryName}
          </button>`;
    parent.appendChild(child);
  }
};

const displayFoods = (foods) => {
  const parent = document.getElementById("food-container");
  parent.innerHTML = ``;
  for (let index = 0; index < foods.length; index++) {
    const food = foods[index];
    const child = document.createElement("div");
    child.innerHTML = ` 
          <div onclick="loadFoodDetails(${food.id})?.showModal()" class="p-5 bg-white flex gap-3 shadow rounded-xl">
            <div class="img flex-1">
              <img src="${food.foodImg}" 
              alt="" class="w-[160px] rounded-xl h-[160px] object-cover btn-img"
              />
            </div>
            <div class="flex-2">
              <h1 class="text-xl font-bold btn-title">${food.title}</h1>
              <div class="badge badge-warning">${food.category}</div>
              <div class="divider divider-end">
                <h2 class="text-yellow-600 font-semibold">
                $ <span class="btn-price">${food.price}</span> BDT</h2>
              </div>
              <button id="button-${food.id}" onclick="addToCart(this)" class="btn btn-warning">
                <i class="fa-solid fa-square-plus"></i>Add This Item</button>
            </div>
          </div>`;
    parent.append(child);
    document
      .getElementById(`button-${food.id}`)
      .addEventListener("click", (event) => {
        event.stopImmediatePropagation();
      });
  }
};

const addToCart = (button) => {
  const cart = button.parentNode.parentNode;
  const buttonImg = cart.querySelector(".btn-img").src;
  const buttonTitle = cart.querySelector(".btn-title").innerText;
  const buttonPrice = cart.querySelector(".btn-price").innerText;
  const priceNumber = Number(buttonPrice);

  const isExist = card.find((item) => item.title === buttonTitle);

  if (isExist) {
    for (let i = 0; i < card.length; i++) {
      if (card[i].title == buttonTitle) {
        card[i].quantity++;
        return;
      }
    }
  } else {
    let selectedItem = {
      id: card.length + 1,
      quantity: 1,
      img: buttonImg,
      title: buttonTitle,
      price: priceNumber,
    };
    card.push(selectedItem);
  }

  total = total + priceNumber;
  displayCart(card);
  displayCartTotal(total);
};

const removeCart = (cart) => {
  total = 0;
  const items = cart.parentNode;
  const id = Number(items.querySelector(".cart_id").innerText);

  // const cartTitle = items.querySelector(".cart-title").innerText;
  const price = Number(items.querySelector(".cart-price").innerText);
  card = card.filter((item) => item.id !== id);
  card.forEach((items) => (total += items.price)); // Now remove one by one so only calculation can happen
  displayCart(card);
  displayCartTotal(total);
};

const displayCartTotal = (val) => {
  const balance = (document.getElementById("cart-total").innerHTML = val);
};

const displayCart = (card) => {
  const parent = document.getElementById("cart-container");
  parent.innerHTML = ``;

  card.forEach((cart) => {
    const child = document.createElement("div");
    child.innerHTML = `
            <div class="p-1 bg-white flex gap-3 shadow rounded-xl relative">
          <div class="img">
          <span class="hidden cart_id">${cart.id}</span>
            <img src="${cart.img}" alt=""
              class="w-[50px] rounded-xl h-[50px] object-cover" />
          </div>
          <div class="flex-1">
            <h1 class="text-xs font-bold cart-title">
              ${cart.title}
            </h1>
            <div class="">
              <h2 class="text-yellow-600 font-semibold">
                $ <span class="cart-price">${cart.price}</span> BDT
              </h2>
            </div>
          </div>
          <div onclick="removeCart(this)"
            class="w-6 h-6 flex justify-center items-center bg-red-600 rounded-full absolute -top-1 -right-1 text-white cursor-pointer">
            <i class="fa-solid fa-xmark"></i>
          </div>
        </div>`;
    parent.appendChild(child);
  });
};

const displayFoodsDetails = (food) => {
  const embedId = food.video.split("=")[1];

  const parent = document.getElementById("details-container");
  parent.innerHTML = `
          <div class="p-5 bg-white shadow rounded-xl">
          <div class="flex justify-between items-center">
            <h1 class="text-xl font-bold">${food.title}</h1>
            <form method="dialog"><button class="btn btn-xs">X</button></form>
           </div>
            
           <iframe class="my-2.5" width="420" height="315" src="https://www.youtube.com/embed/${embedId}?si=18Ab2oXB6d-0vO-4" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>

            <div class="flex justify-between items-center">
              <div class="badge badge-secondary">${food.category}</div>
              <a href="${food.video}" target="_blank" class="btn btn-info">Watch</a>
            </div>
          </div>`;
  // parent.innerHTML = `
  //         <div class="p-5 bg-white shadow rounded-xl">
  //         <div class="flex justify-between items-center">
  //           <h1 class="text-xl font-bold">${food.title}</h1>
  //           <form method="dialog"><button class="btn btn-xs">X</button></form>
  //          </div>
  //           <img src="${food.foodImg}" alt="" class="my-2.5 w-full h-80 rounded-xl object-cover"/>
  //           <div class="flex justify-between items-center">
  //             <div class="badge badge-secondary">${food.category}</div>
  //             <a href="${food.video}" target="_blank" class="btn btn-info">Watch</a>
  //           </div>
  //         </div>`;
  document.getElementById("my_modal").showModal();
};
