// Tabs for the publication lists ("Selected" / "All"), following the WAI-ARIA tabs pattern.
document.addEventListener("DOMContentLoaded", function () {
  document.querySelectorAll(".pub-tabs").forEach(function (container) {
    var tabs = Array.prototype.slice.call(container.querySelectorAll('[role="tab"]'));

    function activate(tab, moveFocus) {
      tabs.forEach(function (other) {
        var isActive = other === tab;
        other.setAttribute("aria-selected", isActive ? "true" : "false");
        other.tabIndex = isActive ? 0 : -1;
        document.getElementById(other.getAttribute("aria-controls")).hidden = !isActive;
      });
      if (moveFocus) tab.focus();
    }

    tabs.forEach(function (tab, index) {
      tab.addEventListener("click", function () {
        activate(tab, false);
      });
      tab.addEventListener("keydown", function (event) {
        var step = { ArrowRight: 1, ArrowLeft: -1 }[event.key];
        if (!step) return;
        event.preventDefault();
        activate(tabs[(index + step + tabs.length) % tabs.length], true);
      });
    });
  });
});
