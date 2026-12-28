/* AR SERVICES — Blueprint upgrade helpers (28 Dec 2026). Light, no libraries. */
(function () {
  "use strict";
  document.addEventListener("DOMContentLoaded", function () {
    /* Scroll reveal */
    var els = document.querySelectorAll("section, .bp-card");
    if ("IntersectionObserver" in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          if (e.isIntersecting) { e.target.classList.add("bp-in"); io.unobserve(e.target); }
        });
      }, { threshold: 0.08 });
      els.forEach(function (el) { el.classList.add("bp-reveal"); io.observe(el); });
    }

    /* Product pages: Before-you-pay summary + access types explained */
    var page = document.getElementById("productPage");
    if (page) {
      var slug = page.getAttribute("data-slug") || "";
      var box = document.createElement("div");
      box.className = "container";
      box.innerHTML =
        '<div class="bp-before-pay" id="bpBeforePay">' +
        "<h3>Before you pay — please confirm on WhatsApp</h3>" +
        "<p>Terms are confirmed on WhatsApp before payment. Please confirm these in writing:</p>" +
        "<ul><li>Software and selected plan / duration</li>" +
        "<li>Access type (personal email, ready-made account, or shared account — only where available for this tool)</li>" +
        "<li>Final price and payment method (JazzCash / EasyPaisa)</li>" +
        "<li>Warranty / replacement status for this exact plan, and any limitation</li>" +
        "<li>Delivery expectation — usually 20–25 minutes after payment verification; busy periods or provider delays can take longer</li></ul>" +
        '<div class="bp-access">' +
        "<div><strong>Personal email</strong><p>Access is added to your own email/account, where this tool supports it.</p></div>" +
        "<div><strong>Ready-made account</strong><p>A prepared account is provided for your use, where available.</p></div>" +
        "<div><strong>Shared account</strong><p>Access is shared under the stated limits. Do not change passwords or exceed device limits.</p></div>" +
        "</div>" +
        "<p>Warranty is not the same for every tool. The current status for your selected plan is confirmed on WhatsApp before you pay — no blanket guarantee is made on this page.</p>" +
        "</div>";
      var main = document.querySelector("main") || page.parentNode;
      main.appendChild(box);
      if (slug === "gemini") {
        var note = document.createElement("div");
        note.className = "container";
        note.innerHTML = '<div class="bp-before-pay"><h3>Currently restocking</h3><p>Gemini is currently unavailable at AR SERVICES. Please ask on WhatsApp for current availability or a suitable alternative.</p></div>';
        main.insertBefore(note, box);
      }
    }

    /* Gemini currently restocking: hide from catalog/bundle cards (page stays alive) */
    document.querySelectorAll('a[href*="product-gemini.html"]').forEach(function (a) {
      var card = a.closest(".product-card,.tool-card,.dg-card,.card,article,li");
      if (card && !document.getElementById("productPage")) card.style.display = "none";
    });

    /* Tools search: clear empty state */
    var search = document.getElementById("toolSearch");
    var empty = document.getElementById("emptyState");
    if (search && empty && !empty.textContent.trim()) {
      empty.textContent = "No tool matches your search. Try another name, or ask on WhatsApp — we will confirm availability.";
    }
  });
})();
