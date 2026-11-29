const money = new Intl.NumberFormat("fa-IR");
const countEl = document.getElementById("cart-count");
let cart = [];
try {
  cart = JSON.parse(localStorage.getItem("cart")) || [];
} catch (e) {
  cart = [];
}

function updateCount() {
  countEl.textContent = money.format(cart.length);
}

function addToCart(name) {
  cart.push(name);
  localStorage.setItem("cart", JSON.stringify(cart));
  updateCount();
}

fetch("data/menu.json")
  .then(function (res) {
    if (!res.ok) throw new Error("menu " + res.status);
    return res.json();
  })
  .then(function (items) {
    const list = document.getElementById("menu-list");
    for (const it of items) {
      const card = document.createElement("article");
      card.className = "card";
      card.innerHTML = '<img alt=""><h3></h3><p></p><button type="button">افزودن به سبد</button>';
      card.querySelector("img").src = it.img;
      card.querySelector("h3").textContent = it.name;
      card.querySelector("p").textContent = money.format(it.price) + " تومان";
      card.querySelector("button").addEventListener("click", function () {
        addToCart(it.name);
      });
      list.appendChild(card);
    }
  })
  .catch(function () {
    document.getElementById("menu-list").textContent = "منو بارگذاری نشد.";
  });

document.getElementById("contact-form").addEventListener("submit", function (e) {
  e.preventDefault();
  const email = document.getElementById("email");
  const text = document.getElementById("text");
  const msg = document.getElementById("form-msg");
  email.classList.toggle("bad", !email.value.includes("@"));
  text.classList.toggle("bad", text.value.trim().length < 5);
  if (!email.value.includes("@")) { msg.textContent = "ایمیل معتبر نیست."; return; }
  if (text.value.trim().length < 5) { msg.textContent = "پیام را کامل‌تر بنویسید."; return; }
  msg.style.color = "#1f6a40";
  msg.textContent = "پیام شما ثبت شد.";
  e.target.reset();
});

updateCount();
