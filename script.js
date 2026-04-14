let list = document.getElementById("list");
let addBtn = document.getElementById("addBtn");
let input = document.getElementById("input");


// ➕ Add new item (dynamic)
addBtn.addEventListener("click", function() {
  let li = document.createElement("li");
  li.innerHTML = `
    ${input.value} 
    <button class="delete">Delete</button>
  `;
  list.appendChild(li);
});


// ❌ Delete using delegation
list.addEventListener("click", function(e) {
  if (e.target.classList.contains("delete")) {
    e.target.parentElement.remove();
  }
});