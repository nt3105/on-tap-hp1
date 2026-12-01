"use strict";
function playReactionSound(correct) {
  const right = document.getElementById("correct-answer-sound");
  const wrong = document.getElementById("wrong-answer-sound");
  const sound = correct ? right : wrong;
  const other = correct ? wrong : right;
  other.pause();
  sound.currentTime = 0;
  sound.play().catch(() => {});
}
