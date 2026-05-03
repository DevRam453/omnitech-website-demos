const dishes = [
  {
    id: "fig-burrata",
    name: "Fig Burrata",
    course: "starter",
    price: 15,
    tags: ["vegetarian", "gluten-free"],
    description: "Charred figs, basil oil, aged balsamic, cracked pistachio.",
    image: "https://images.unsplash.com/photo-1546039907-7fa05f864c02?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "mezze-board",
    name: "Garden Mezze",
    course: "starter",
    price: 18,
    tags: ["vegan", "vegetarian"],
    description: "Hummus, smoky eggplant, olives, pickles, and warm flatbread.",
    image: "https://images.unsplash.com/photo-1543353071-10c8ba85a904?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "sea-bass",
    name: "Wood-Fired Sea Bass",
    course: "main",
    price: 32,
    tags: ["gluten-free", "high-protein"],
    description: "Saffron rice, citrus herb oil, fennel, and blistered tomatoes.",
    image: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "lamb",
    name: "Rosemary Lamb",
    course: "main",
    price: 34,
    tags: ["gluten-free", "high-protein"],
    description: "Slow-roasted lamb, olive jus, lemon potatoes, charred greens.",
    image: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "mushroom-ragu",
    name: "Mushroom Ragu",
    course: "main",
    price: 24,
    tags: ["vegetarian"],
    description: "Hand-cut pasta, wild mushrooms, pecorino, thyme, black pepper.",
    image: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "grain-bowl",
    name: "Crisp Grain Bowl",
    course: "main",
    price: 21,
    tags: ["vegan", "vegetarian", "gluten-free"],
    description: "Quinoa, roasted squash, herbs, chickpeas, tahini lemon dressing.",
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "citrus-tart",
    name: "Citrus Olive Tart",
    course: "dessert",
    price: 12,
    tags: ["vegetarian"],
    description: "Lemon curd, olive-oil crust, toasted meringue, rosemary sugar.",
    image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "date-cake",
    name: "Warm Date Cake",
    course: "dessert",
    price: 13,
    tags: ["vegetarian"],
    description: "Sticky date sponge, tahini caramel, vanilla cream.",
    image: "https://images.unsplash.com/photo-1606890737304-57a1ca8a5b62?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "orange-spritz",
    name: "Blood Orange Spritz",
    course: "drink",
    price: 11,
    tags: ["vegan", "vegetarian", "gluten-free"],
    description: "Blood orange, bitter aperitif, sparkling wine, rosemary.",
    image: "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "mint-cooler",
    name: "Mint Cucumber Cooler",
    course: "drink",
    price: 8,
    tags: ["vegan", "vegetarian", "gluten-free"],
    description: "Cucumber, mint, lime, soda, cracked sea salt.",
    image: "https://images.unsplash.com/photo-1544145945-f90425340c7e?auto=format&fit=crop&w=900&q=80",
  },
];

const menuGrid = document.querySelector("#menuGrid");
const searchInput = document.querySelector("#searchInput");
const courseButtons = [...document.querySelectorAll("[data-course]")];
const dietInputs = [...document.querySelectorAll(".toggle-list input")];
const orderList = document.querySelector("#orderList");
const orderTotal = document.querySelector("#orderTotal");
const resultCount = document.querySelector("#resultCount");
const clearOrder = document.querySelector("#clearOrder");
const bookingForm = document.querySelector("#bookingForm");
const bookingMessage = document.querySelector("#bookingMessage");
const bookingDate = document.querySelector("#bookingDate");

let selectedCourse = "all";
let selectedDishes = new Set();

function currency(value) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(value);
}

function getActiveDiets() {
  return dietInputs.filter((input) => input.checked).map((input) => input.value);
}

function dishMatches(dish) {
  const search = searchInput.value.trim().toLowerCase();
  const activeDiets = getActiveDiets();
  const searchable = `${dish.name} ${dish.course} ${dish.description} ${dish.tags.join(" ")}`.toLowerCase();
  const matchesCourse = selectedCourse === "all" || dish.course === selectedCourse;
  const matchesSearch = !search || searchable.includes(search);
  const matchesDiet = activeDiets.every((diet) => dish.tags.includes(diet));
  return matchesCourse && matchesSearch && matchesDiet;
}

function renderMenu() {
  const visibleDishes = dishes.filter(dishMatches);
  resultCount.textContent = `${visibleDishes.length} ${visibleDishes.length === 1 ? "dish" : "dishes"}`;

  menuGrid.innerHTML = visibleDishes
    .map(
      (dish) => `
        <article class="dish-card ${selectedDishes.has(dish.id) ? "selected" : ""}" data-id="${dish.id}" tabindex="0">
          <div class="dish-image" style="background-image: url('${dish.image}')"></div>
          <div class="dish-body">
            <div class="dish-top">
              <h3>${dish.name}</h3>
              <span class="price">${currency(dish.price)}</span>
            </div>
            <p>${dish.description}</p>
            <div class="tag-row">
              ${dish.tags.map((tag) => `<span class="tag">${tag}</span>`).join("")}
            </div>
          </div>
        </article>
      `,
    )
    .join("");

  if (!visibleDishes.length) {
    menuGrid.innerHTML = `<p class="empty-state">No dishes match those filters yet. Try clearing one filter.</p>`;
  }

  document.querySelectorAll(".dish-card").forEach((card) => {
    card.addEventListener("click", () => toggleDish(card.dataset.id));
    card.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        toggleDish(card.dataset.id);
      }
    });
  });
}

function renderOrder() {
  const selected = dishes.filter((dish) => selectedDishes.has(dish.id));
  orderList.innerHTML = selected.length
    ? selected.map((dish) => `<li>${dish.name} <strong>${currency(dish.price)}</strong></li>`).join("")
    : "<li>No favorites yet</li>";
  orderTotal.textContent = currency(selected.reduce((sum, dish) => sum + dish.price, 0));
}

function toggleDish(id) {
  if (selectedDishes.has(id)) selectedDishes.delete(id);
  else selectedDishes.add(id);
  renderMenu();
  renderOrder();
}

courseButtons.forEach((button) => {
  button.addEventListener("click", () => {
    selectedCourse = button.dataset.course;
    courseButtons.forEach((item) => item.classList.toggle("active", item === button));
    renderMenu();
  });
});

dietInputs.forEach((input) => input.addEventListener("change", renderMenu));
searchInput.addEventListener("input", renderMenu);
clearOrder.addEventListener("click", () => {
  selectedDishes.clear();
  renderMenu();
  renderOrder();
});

bookingForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const name = document.querySelector("#guestName").value.trim();
  const date = bookingDate.value;
  const time = document.querySelector("#bookingTime").value;
  const guests = document.querySelector("#guestCount").value;
  const occasion = document.querySelector("#occasion").value;
  bookingMessage.textContent = `${name}, your ${occasion.toLowerCase()} request for ${guests} at ${time} on ${date} is ready to connect to a booking system.`;
  bookingForm.reset();
  setDefaultDate();
});

function setDefaultDate() {
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  bookingDate.value = tomorrow.toISOString().slice(0, 10);
}

setDefaultDate();
renderMenu();
renderOrder();
