(function () {
  var box = null;
  var timer = 0;

  window.showToast = function (message) {
    if (!box) {
      box = document.createElement("div");
      box.className = "toast";
      box.setAttribute("role", "status");
      box.setAttribute("aria-live", "polite");
      if (box.showPopover) box.setAttribute("popover", "manual");
      document.body.appendChild(box);
    }
    clearTimeout(timer);
    box.textContent = message;
    box.classList.remove("is-on");
    if (box.showPopover) {
      if (box.matches(":popover-open")) box.hidePopover();
      box.showPopover();
    }
    void box.offsetWidth;
    box.classList.add("is-on");
    timer = setTimeout(function () {
      box.classList.remove("is-on");
      timer = setTimeout(function () {
        if (box.showPopover && box.matches(":popover-open")) box.hidePopover();
      }, 200);
    }, 3200);
  };
})();
