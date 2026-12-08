(function () {
  var count = 0;

  function labelFor(select) {
    if (select.getAttribute("aria-label")) return select.getAttribute("aria-label");
    var label = select.id && document.querySelector("label[for='" + select.id + "']");
    if (!label) label = select.closest("label");
    if (!label) return "";
    var text = "";
    label.childNodes.forEach(function (node) {
      if (node.nodeType === 3) text += node.textContent;
    });
    return text.trim();
  }

  function enhance(select) {
    if (select.dataset.pick) return;
    select.dataset.pick = "on";
    count += 1;
    var wrap = document.createElement("span");
    wrap.className = "pick";
    if (select.getAttribute("style")) wrap.setAttribute("style", select.getAttribute("style"));
    var button = document.createElement("button");
    button.type = "button";
    button.className = "pick-btn";
    button.id = (select.id || "pick-" + count) + "-pick";
    button.setAttribute("aria-haspopup", "listbox");
    button.setAttribute("aria-expanded", "false");
    var value = document.createElement("span");
    value.className = "pick-value";
    button.appendChild(value);
    var list = document.createElement("ul");
    list.className = "pick-menu";
    list.id = button.id + "-list";
    list.setAttribute("role", "listbox");
    list.hidden = true;
    button.setAttribute("aria-controls", list.id);
    var name = labelFor(select);
    if (name) list.setAttribute("aria-label", name);
    if (select.id) {
      var outer = document.querySelector("label[for='" + select.id + "']");
      if (outer) outer.htmlFor = button.id;
    }

    select.parentNode.insertBefore(wrap, select);
    wrap.appendChild(button);
    wrap.appendChild(list);
    wrap.appendChild(select);
    select.hidden = true;
    select.tabIndex = -1;

    function options() {
      return Array.prototype.slice.call(list.querySelectorAll("[role='option']"));
    }
    function sync() {
      var current = select.options[select.selectedIndex];
      value.textContent = current ? current.text : "";
      button.setAttribute("aria-label", (name ? name + ": " : "") + value.textContent);
      options().forEach(function (item) {
        item.setAttribute("aria-selected", item.dataset.value === select.value ? "true" : "false");
      });
    }
    function build() {
      list.innerHTML = "";
      Array.prototype.forEach.call(select.options, function (option) {
        var item = document.createElement("li");
        item.setAttribute("role", "option");
        item.tabIndex = -1;
        item.dataset.value = option.value;
        item.textContent = option.text;
        list.appendChild(item);
      });
      sync();
    }
    function open() {
      build();
      list.hidden = false;
      button.setAttribute("aria-expanded", "true");
      var chosen = list.querySelector("[aria-selected='true']") || options()[0];
      if (chosen) chosen.focus();
    }
    function close(refocus) {
      if (list.hidden) return;
      list.hidden = true;
      button.setAttribute("aria-expanded", "false");
      if (refocus) button.focus();
    }
    function choose(item) {
      if (select.value !== item.dataset.value) {
        select.value = item.dataset.value;
        select.dispatchEvent(new Event("change", { bubbles: true }));
      }
      sync();
      close(true);
    }

    button.addEventListener("click", function () {
      if (list.hidden) open();
      else close(false);
    });
    button.addEventListener("keydown", function (event) {
      if (event.key === "ArrowDown" || event.key === "ArrowUp") {
        event.preventDefault();
        open();
      }
    });
    list.addEventListener("click", function (event) {
      var item = event.target.closest("[role='option']");
      if (item) choose(item);
    });
    list.addEventListener("keydown", function (event) {
      var items = options();
      var index = items.indexOf(document.activeElement);
      if (event.key === "ArrowDown") index = Math.min(items.length - 1, index + 1);
      else if (event.key === "ArrowUp") index = Math.max(0, index - 1);
      else if (event.key === "Home") index = 0;
      else if (event.key === "End") index = items.length - 1;
      else if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        if (items[index]) choose(items[index]);
        return;
      } else if (event.key === "Escape") {
        event.preventDefault();
        event.stopPropagation();
        close(true);
        return;
      } else if (event.key === "Tab") {
        close(false);
        return;
      } else {
        return;
      }
      event.preventDefault();
      if (items[index]) items[index].focus();
    });
    document.addEventListener("click", function (event) {
      if (!wrap.contains(event.target)) close(false);
    });
    select.addEventListener("change", sync);
    build();
  }

  function scan(root) {
    if (root.matches && root.matches("select")) enhance(root);
    if (root.querySelectorAll) root.querySelectorAll("select").forEach(enhance);
  }

  scan(document.body);
  new MutationObserver(function (records) {
    records.forEach(function (record) {
      record.addedNodes.forEach(function (node) {
        if (node.nodeType === 1) scan(node);
      });
    });
  }).observe(document.body, { childList: true, subtree: true });
})();
