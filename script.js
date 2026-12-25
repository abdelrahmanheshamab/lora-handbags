// سلة المشتريات: كل شنطة بنضيفها بتبقى عنصر جوه المصفوفة دي
var cart = [];

// رقم الواتساب اللي الطلب بيتبعت عليه (رقم تجريبي، غيّره لرقم البراند)
var WHATSAPP_NUMBER = "201000000000";

var list = document.getElementById("cart-list");
var totalBox = document.getElementById("total");
var countBox = document.getElementById("count");
var emptyNote = document.getElementById("empty");

// كل كارت: نختار اللون، ولما نضغط "أضف للسلة" نضيفه
var cards = document.querySelectorAll(".card");

for (var i = 0; i < cards.length; i++) {
  setupCard(cards[i]);
}

function setupCard(card) {
  var colors = card.querySelectorAll(".color");

  // أول لون هو اللي شغال في الأول
  card.dataset.color = colors[0].dataset.color;
  card.style.setProperty("--c", colors[0].dataset.hex);

  for (var j = 0; j < colors.length; j++) {
    // كل دايرة بتاخد لونها من data-hex
    colors[j].style.background = colors[j].dataset.hex;

    colors[j].addEventListener("click", function () {
      for (var k = 0; k < colors.length; k++) {
        colors[k].classList.remove("is-on");
      }
      this.classList.add("is-on");
      card.dataset.color = this.dataset.color;
      // بنغيّر لون الشنطة نفسها في الرسمة
      card.style.setProperty("--c", this.dataset.hex);
    });
  }

  card.querySelector(".add").addEventListener("click", function () {
    addToCart(card);
  });
}

function addToCart(card) {
  var id = card.dataset.id;
  var color = card.dataset.color;
  var same = null;

  for (var i = 0; i < cart.length; i++) {
    if (cart[i].id === id && cart[i].color === color) {
      same = cart[i];
    }
  }

  if (same) {
    same.qty = same.qty + 1;
  } else {
    cart.push({
      id: id,
      name: card.dataset.name,
      price: Number(card.dataset.price),
      color: color,
      qty: 1
    });
  }

  render();
}

function removeFromCart(index) {
  cart.splice(index, 1);
  render();
}

function render() {
  list.innerHTML = "";
  var total = 0;
  var pieces = 0;

  for (var i = 0; i < cart.length; i++) {
    var item = cart[i];
    total = total + item.price * item.qty;
    pieces = pieces + item.qty;

    var li = document.createElement("li");
    li.innerHTML =
      "<span>" + item.name + " - " + item.color + " × " + item.qty + "</span>" +
      "<span>" + item.price * item.qty + " جنيه</span>";

    var del = document.createElement("button");
    del.className = "del";
    del.textContent = "امسح";
    del.addEventListener("click", makeRemove(indexOfItem(item)));
    li.appendChild(del);

    list.appendChild(li);
  }

  totalBox.textContent = total;
  countBox.textContent = pieces;
  emptyNote.style.display = cart.length === 0 ? "block" : "none";
}

function indexOfItem(item) {
  return cart.indexOf(item);
}

function makeRemove(index) {
  return function () {
    removeFromCart(index);
  };
}

// فورم الطلب: بنجمع كل حاجة في رسالة واتساب واحدة
document.getElementById("order-form").addEventListener("submit", function (event) {
  event.preventDefault();

  if (cart.length === 0) {
    alert("السلة فاضية");
    return;
  }

  var name = document.getElementById("name").value.trim();
  var phone = document.getElementById("phone").value.trim();
  var address = document.getElementById("address").value.trim();

  if (name === "" || phone === "" || address === "") {
    alert("اكتب الاسم والموبايل والعنوان");
    return;
  }

  var message = "طلب جديد من موقع لورا:" + "\n";
  var total = 0;

  for (var i = 0; i < cart.length; i++) {
    var item = cart[i];
    total = total + item.price * item.qty;
    message = message + (i + 1) + ") " + item.name + " - " + item.color +
      " - الكمية " + item.qty + " - " + item.price * item.qty + " جنيه" + "\n";
  }

  message = message + "\n";
  message = message + "الإجمالي: " + total + " جنيه" + "\n";
  message = message + "الاسم: " + name + "\n";
  message = message + "الموبايل: " + phone + "\n";
  message = message + "العنوان: " + address;

  var link = "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(message);
  window.open(link, "_blank");
});

render();
