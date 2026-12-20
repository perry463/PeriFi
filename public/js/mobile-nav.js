/* =========================================================
   PERIFI — MOBILE NAVIGATION DRAWER
   Opens and closes the drawer at 850px and below.
   Does not touch notifications, theme, or any other script.
========================================================= */

(function () {
  "use strict";

  if (window.__periMobileNav) return;
  window.__periMobileNav = true;

  var header = document.querySelector("header.topbar");
  var toggle = document.getElementById("navToggle");
  var nav = document.getElementById("topbarNav");

  if (!header || !toggle || !nav) return;

  var root = document.documentElement;
  var query = window.matchMedia("(max-width: 850px)");

  var backdrop = document.createElement("div");
  backdrop.className = "nav-backdrop";
  backdrop.setAttribute("aria-hidden", "true");
  document.body.appendChild(backdrop);

  function isOpen() {
    return header.classList.contains("nav-open");
  }

  function setOpen(open, returnFocus) {
    if (open === isOpen()) return;

    header.classList.toggle("nav-open", open);
    backdrop.classList.toggle("is-visible", open);
    root.classList.toggle("nav-locked", open);

    toggle.setAttribute("aria-expanded", open ? "true" : "false");
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");

    if (open) {
      // Close the notification dropdown if it is showing
      var dropdown = document.getElementById("notificationDropdown");
      if (dropdown) dropdown.classList.add("hidden");

      var firstLink = nav.querySelector("a[href]");
      if (firstLink) {
        firstLink.focus({ preventScroll: true });
        // If a stylesheet delays the drawer becoming visible, try once more
        if (document.activeElement !== firstLink) {
          setTimeout(function () {
            if (isOpen()) firstLink.focus({ preventScroll: true });
          }, 60);
        }
      }
    } else if (returnFocus) {
      toggle.focus({ preventScroll: true });
    }
  }

  toggle.addEventListener("click", function () {
    setOpen(!isOpen(), true);
  });

  backdrop.addEventListener("click", function () {
    setOpen(false, true);
  });

  nav.addEventListener("click", function (event) {
    if (event.target.closest("a")) setOpen(false, false);
  });

  document.addEventListener("keydown", function (event) {
    if (!isOpen()) return;

    if (event.key === "Escape") {
      setOpen(false, true);
      return;
    }

    if (event.key !== "Tab") return;

    // Keep keyboard focus inside the open drawer: menu button, then links
    var items = [toggle].concat([].slice.call(nav.querySelectorAll("a[href]")));
    var index = items.indexOf(document.activeElement);
    var next;

    if (event.shiftKey) {
      next = index <= 0 ? items.length - 1 : index - 1;
    } else {
      next = index === -1 || index === items.length - 1 ? 0 : index + 1;
    }

    event.preventDefault();
    items[next].focus();
  });

  function onBreakpointChange(event) {
    if (!event.matches) setOpen(false, false);
  }

  if (query.addEventListener) {
    query.addEventListener("change", onBreakpointChange);
  } else if (query.addListener) {
    query.addListener(onBreakpointChange);
  }

  // Coming back via the browser's back button should never show an open drawer
  window.addEventListener("pageshow", function () {
    setOpen(false, false);
  });
})();