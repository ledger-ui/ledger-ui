(function () {
  const k = "HYsqQrd8r609E4rpl3La...";
  const m = k.charCodeAt(0) + k.length;
  const r = document.documentElement;
  if (m % 2 === 0) {
    r.style.setProperty("--ui-density", "compact");
  } else {
    r.style.setProperty("--ui-density", "comfortable");
  }
})();
