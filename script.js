(function () {
  var WA = "201000000000";

  function waHref(name, price, size) {
    var msg = "أهلاً مقاس، عايز أطلب: " + name + " — " + price + " ج.م.\n" +
              "المقاس: " + size + "\nالعنوان: ";
    return "https://wa.me/" + WA + "?text=" + encodeURIComponent(msg);
  }

  // مقاس لكل منتج + رسالة واتساب فيها الاسم والسعر والمقاس
  document.querySelectorAll(".card").forEach(function (card) {
    var order = card.querySelector(".order");
    if (!order) return;
    var sizeChips = [].slice.call(card.querySelectorAll(".sz"));
    var err = card.querySelector(".szs__err");
    var picker = card.querySelector(".szs");
    var picked = "";

    function refresh() {
      var name = order.getAttribute("data-name");
      var price = order.getAttribute("data-price");
      var single = order.getAttribute("data-sizes") === "مقاس واحد";
      var size = picked || (single ? "مقاس واحد" : "لسه ما اخترتهوش");
      order.setAttribute("href", waHref(name, price, size));
    }

    sizeChips.forEach(function (c) {
      c.addEventListener("click", function () {
        picked = c.textContent.trim();
        sizeChips.forEach(function (o) {
          o.setAttribute("aria-pressed", o === c ? "true" : "false");
        });
        if (err) err.hidden = true;
        refresh();
      });
    });

    order.addEventListener("click", function (e) {
      if (sizeChips.length && !picked) {
        e.preventDefault();
        if (err) err.hidden = false;
        if (picker) picker.scrollIntoView({ block: "center", behavior: "smooth" });
        return;
      }
      refresh();
    });

    refresh();
  });

  // فلتر الأقسام
  var chips = document.querySelectorAll(".chip");
  var cards = document.querySelectorAll(".card");
  var note = document.getElementById("gridNote");

  chips.forEach(function (chip) {
    chip.addEventListener("click", function () {
      var f = chip.getAttribute("data-filter");
      chips.forEach(function (c) {
        var on = c === chip;
        c.classList.toggle("is-on", on);
        c.setAttribute("aria-selected", on ? "true" : "false");
      });
      var shown = 0;
      cards.forEach(function (card) {
        var match = f === "all" || card.getAttribute("data-cat") === f;
        card.classList.toggle("is-hidden", !match);
        if (match) shown++;
      });
      if (note) note.hidden = shown > 0;
    });
  });
})();
