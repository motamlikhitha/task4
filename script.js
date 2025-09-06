document.addEventListener("DOMContentLoaded", loadTasks);
function addTask() {
  let input = document.getElementById("taskInput");
  let task = input.value.trim();
  if (task === "") return;

  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  tasks.push(task);
  localStorage.setItem("tasks", JSON.stringify(tasks));

  input.value = "";
  loadTasks();
}

function loadTasks() {
  let list = document.getElementById("taskList");
  list.innerHTML = "";

  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  tasks.forEach((task, index) => {
    let li = document.createElement("li");
    li.textContent = task;

    let btn = document.createElement("button");
    btn.textContent = "Delete";
    btn.onclick = () => deleteTask(index);

    li.appendChild(btn);
    list.appendChild(li);
  });
}

function deleteTask(index) {
  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  tasks.splice(index, 1);
  localStorage.setItem("tasks", JSON.stringify(tasks));
  loadTasks();
}

const products = [
  { name: "Smartphone", price: 300, rating: 4.5, category: "electronics" },
  { name: "Laptop", price: 800, rating: 4.8, category: "electronics" },
  { name: "T-Shirt", price: 20, rating: 4.0, category: "clothing" },
  { name: "Jeans", price: 40, rating: 4.3, category: "clothing" },
  { name: "Novel", price: 15, rating: 4.6, category: "books" },
];

function displayProducts(list) {
  const container = document.getElementById("productList");
  container.innerHTML = "";
  list.forEach(p => {
    let div = document.createElement("div");
    div.className = "product";
    div.innerHTML = '<h3 $ {p.name}</h3><p>Price: $${p.price}</p> <p>Rating: ${p.rating}</p>';
    container.appendChild(div);
  });
}
function filterProducts() {
  const category = document.getElementById("categoryFilter").value;
  let filtered = category === "all" ? products : products.filter(p => p.category === category);
  displayProducts(filtered);
}

function sortProducts() {
  const option = document.getElementById("sortOption").value;
  let sorted = [...products];

  if (option === "priceLow") sorted.sort((a, b) => a.price - b.price);
  if (option === "priceHigh") sorted.sort((a, b) => b.price - a.price);
  if (option === "rating") sorted.sort((a, b) => b.rating - a.rating);

  displayProducts(sorted);
}
// Initial load
displayProducts(products);