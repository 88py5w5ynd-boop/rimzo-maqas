(function () {
  var WA = "201228457310";

  // كل زر «اطلب» يفتح واتساب برسالة فيها اسم الحاجة وسعرها.
  document.querySelectorAll(".order").forEach(function (btn) {
    var name = btn.getAttribute("data-name");
    var price = btn.getAttribute("data-price");
    var sizes = btn.getAttribute("data-sizes") || "";
    var msg =
      "أهلاً مقاس، عايز أطلب: " + name + " — " + price + " ج.م.\n" +
      (sizes ? "المقاسات المتاحة: " + sizes.replace(/,/g, " / ") + "\n" : "") +
      "المقاس اللي عايزه: \nالعنوان: ";
    btn.setAttribute("href", "https://wa.me/" + WA + "?text=" + encodeURIComponent(msg));
    btn.addEventListener("click", function () {
      window.location.href = btn.getAttribute("href");
    });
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
