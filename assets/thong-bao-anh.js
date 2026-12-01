(() => {
  const key = "hp-reload-notice-20261201-photos";
  const url = new URL(location.href);
  function acknowledged() {
    try { return localStorage.getItem(key) === "1"; } catch { return false; }
  }
  function remember() {
    try { localStorage.setItem(key, "1"); } catch { /* The URL also prevents a reload loop. */ }
  }
  if (url.searchParams.has(key)) {
    remember();
    return;
  }
  if (acknowledged()) return;
  const dialog = document.getElementById("reload-notice");
  function reloadOnce() {
    remember();
    url.searchParams.set(key,"1");
    location.replace(url.href);
  }
  if (document.hidden) {
    reloadOnce();
    return;
  }
  dialog.showModal();
  remember();
  dialog.querySelector("button").addEventListener("click", reloadOnce);
  document.addEventListener("visibilitychange", () => {
    if (document.hidden && dialog.open) reloadOnce();
  });
  window.addEventListener("storage", event => {
    if (event.key === key && event.newValue === "1" && dialog.open) dialog.close();
  });
})();