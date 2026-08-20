(function () {
  "use strict";

  // Mobile nav
  var toggle = document.querySelector(".nav-toggle");
  var menu = document.querySelector(".nav__menu");
  if (toggle && menu) {
    toggle.addEventListener("click", function () {
      var open = menu.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
    });
  }

  // Services dropdown
  document.querySelectorAll(".has-drop").forEach(function (item) {
    var btn = item.querySelector(".drop-toggle");
    if (!btn) return;
    btn.addEventListener("click", function (e) {
      e.stopPropagation();
      var open = !item.classList.contains("open");
      document.querySelectorAll(".has-drop").forEach(function (i) { i.classList.remove("open"); });
      item.classList.toggle("open", open);
      btn.setAttribute("aria-expanded", String(open));
    });
  });
  document.addEventListener("click", function () {
    document.querySelectorAll(".has-drop").forEach(function (i) { i.classList.remove("open"); });
  });

  // Active nav link
  var path = location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".nav__list a[href]").forEach(function (a) {
    if (a.getAttribute("href") === path) a.classList.add("is-active");
  });

  // Current year
  document.querySelectorAll("[data-year]").forEach(function (el) {
    el.textContent = String(new Date().getFullYear());
  });

  // Scroll reveal
  var reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && reveals.length) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) { entry.target.classList.add("in"); io.unobserve(entry.target); }
      });
    }, { threshold: 0.12 });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add("in"); });
  }

  // Contact form validation
  var form = document.getElementById("contact-form");
  if (form) {
    var status = document.getElementById("form-status");
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var valid = true;
      form.querySelectorAll("[data-required]").forEach(function (input) {
        var field = input.closest(".field");
        var value = input.value.trim();
        var ok = value.length > 0;
        if (ok && input.type === "email") ok = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value);
        field.classList.toggle("invalid", !ok);
        if (!ok) valid = false;
      });
      if (!valid) return;
      status.textContent = "Thank you — your message has been received. Our team will get back to you at the email you provided.";
      status.classList.add("show");
      form.reset();
    });
  }

  // Careers listings
  var list = document.getElementById("job-list");
  if (list) {
    var jobs = [
      { title: "Senior Recruitment Consultant", department: "Recruitment", location: "Chennai", type: "Full-time", summary: "Own end-to-end hiring mandates for IT and non-IT clients." },
      { title: "Talent Acquisition Specialist", department: "Recruitment", location: "Remote", type: "Full-time", summary: "Source, screen and coordinate interviews for volume hiring drives." },
      { title: "XML / Typesetting Executive", department: "Publishing", location: "Chennai", type: "Full-time", summary: "Structure journal and book content into XML, HTML and MathML." },
      { title: "eBook QA Analyst", department: "Publishing", location: "Coimbatore", type: "Full-time", summary: "Validate EPUB and Mobi outputs against accessibility and format standards." },
      { title: "Data Digitization Associate", department: "Digitization", location: "Coimbatore", type: "Contract", summary: "Scan, index and process legacy documents into searchable digital assets." },
      { title: "HR Operations Executive", department: "HR Support", location: "Chennai", type: "Full-time", summary: "Support onboarding, compliance and workforce planning for client accounts." }
    ];

    var search = document.getElementById("job-search");
    var dept = document.getElementById("job-department");
    var loc = document.getElementById("job-location");

    function fill(select, values) {
      values.forEach(function (v) {
        var o = document.createElement("option");
        o.value = v; o.textContent = v;
        select.appendChild(o);
      });
    }
    fill(dept, jobs.map(function (j) { return j.department; }).filter(function (v, i, a) { return a.indexOf(v) === i; }).sort());
    fill(loc, jobs.map(function (j) { return j.location; }).filter(function (v, i, a) { return a.indexOf(v) === i; }).sort());

    function render() {
      var q = search.value.trim().toLowerCase();
      var results = jobs.filter(function (j) {
        var matchQ = !q || (j.title + " " + j.summary + " " + j.department).toLowerCase().indexOf(q) > -1;
        return matchQ && (!dept.value || j.department === dept.value) && (!loc.value || j.location === loc.value);
      });
      if (!results.length) {
        list.innerHTML = '<div class="empty">No openings match your search right now. Live openings populate here as they are published — send your resume to <a href="mailto:crew@crosswindhr.com">crew@crosswindhr.com</a> and we will reach out.</div>';
        return;
      }
      list.innerHTML = results.map(function (j) {
        return '<article class="job"><div><h3>' + j.title + '</h3>' +
          '<p class="meta">' + j.department + " &middot; " + j.location + " &middot; " + j.type + '</p>' +
          '<p class="meta">' + j.summary + '</p></div>' +
          '<a class="btn btn--outline" href="mailto:crew@crosswindhr.com?subject=' +
          encodeURIComponent("Application: " + j.title) + '">Apply Now</a></article>';
      }).join("");
    }
    [search, dept, loc].forEach(function (el) { el.addEventListener("input", render); el.addEventListener("change", render); });
    render();
  }
})();
