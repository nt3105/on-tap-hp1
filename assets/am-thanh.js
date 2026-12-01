"use strict";
const reactionAudio = (() => {
  const key = "on-tap:am-thanh";
  const button = document.getElementById("sound-toggle");
  const sounds = [document.getElementById("wrong-answer-sound"), document.getElementById("correct-answer-sound")];
  let enabled = true;

  function setEnabled(value) {
    enabled = value;
    button.setAttribute("aria-pressed", String(value));
    button.textContent = value ? "Âm thanh: Bật" : "Âm thanh: Tắt";
    if (!value) sounds.forEach(sound => sound.pause());
  }

  function restore() {
    try { setEnabled(localStorage.getItem(key) !== "off"); }
    catch { setEnabled(enabled); }
  }

  button.addEventListener("click", () => {
    setEnabled(!enabled);
    try { localStorage.setItem(key, enabled ? "on" : "off"); } catch { /* Use the current tab's setting. */ }
  });
  window.addEventListener("storage", event => {
    if (event.key === key || event.key === null) restore();
  });
  window.addEventListener("pageshow", restore);
  restore();

  return {
    play(correct) {
      if (!enabled) return;
      const sound = sounds[Number(correct)];
      sounds[Number(!correct)].pause();
      sound.currentTime = 0;
      sound.play().catch(() => {});
    }
  };
})();
