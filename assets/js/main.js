// Enamel — small progressive-enhancement scripts (no dependencies)

(function () {
  "use strict";

  // Current year in footer
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Scroll-triggered reveals for sections
  var observed = document.querySelectorAll(".section-head, .card, .step, .plan, .work-feature, .faq details");
  observed.forEach(function (el) { el.classList.add("in-view"); });

  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("shown");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    observed.forEach(function (el) { io.observe(el); });
  } else {
    observed.forEach(function (el) { el.classList.add("shown"); });
  }

  // Demo audit form — client-side only (no backend in this demo)
  var form = document.getElementById("auditForm");
  var note = document.getElementById("formNote");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var name = form.querySelector('[name="name"]');
      var email = form.querySelector('[name="email"]');
      var valid = name.value.trim() && /\S+@\S+\.\S+/.test(email.value);
      if (!valid) {
        note.style.color = "#ff7a59";
        note.textContent = "Please add your name and a valid email.";
        return;
      }
      note.style.color = "";
      note.textContent = "Thanks " + name.value.trim().split(" ")[0] +
        "! This is a demo — in production your audit request would be sent to the studio.";
      form.reset();
    });
  }
})();
